const c=require("crypto");
const env=(...ends)=>{for(const e of ends){const k=Object.keys(process.env).find(k=>k.endsWith(e)&&!k.includes("READ_ONLY"));if(k)return process.env[k]}};
const U=env("KV_REST_API_URL","REDIS_REST_URL"),T=env("KV_REST_API_TOKEN","REDIS_REST_TOKEN");
const r=async(...a)=>(await(await fetch(U,{method:"POST",headers:{Authorization:"Bearer "+T},body:JSON.stringify(a)})).json()).result;
const h=s=>c.createHash("sha256").update("pr:"+s).digest("hex");
module.exports=async(req,res)=>{
  if(!U)return res.status(503).json({err:"nodb"});
  const b=req.body||{},id=String(b.id||"").slice(0,30);
  if(b.a==="admin"||b.a==="grant"){
    if(id!=="admin"||b.pw!==(process.env.ADMIN_PW||"physrun-admin"))return res.status(401).json({err:"pw"});
    if(b.a==="grant"){const n=Math.floor(+b.coin),to=String(b.to||"");
      if(!n||!(await r("SISMEMBER","users",to)))return res.status(400).json({err:"user"});
      await r("INCRBY","gift:"+to,n);return res.json({ok:1})}
    const out=[];for(const n of await r("SMEMBERS","users")){const d=JSON.parse(await r("GET","u:"+n)||"{}").data||{};
      out.push({n,coin:d.coin,xp:d.xp,days:Object.keys(d.log||{}).length})}
    return res.json({users:out})}
  if(b.a==="friend"){const n=await r("GET","code:"+String(b.code).slice(0,6));const d=n&&JSON.parse(await r("GET","u:"+n)||"{}").data;
    return res.json(d?{n,days:Object.values(d.log||{}).filter(v=>v>0).length,sv:Object.values(d.pos||{}).reduce((a,v)=>a+v,0),today:(d.log||{})[String(b.day)]||0}:{})}
  if(b.a==="load"||b.a==="save"||b.a==="gift"){
    const old=JSON.parse(await r("GET","u:"+id)||"null");
    if(!id||String(b.pw||"").length<4)return res.status(400).json({err:"short"});
    if(old&&old.h!==h(b.pw))return res.status(401).json({err:"pw"});
    if(b.a==="gift")return res.json({coin:old?+(await r("GETDEL","gift:"+id))||0:0});
    if(b.a==="load")return res.json({data:old&&old.data});
    await r("SET","u:"+id,JSON.stringify({h:h(b.pw),data:b.data}));await r("SADD","users",id);if(b.data&&b.data.code)await r("SET","code:"+b.data.code,id);return res.json({ok:1})}
  const k="d:"+String(b.room).slice(0,8);
  if(b.a==="set"){const ok=await r("HSETNX",k,String(b.f),JSON.stringify(b.v));await r("EXPIRE",k,604800);return res.json({ok})}
  const l=await r("HGETALL",k)||[],o={};for(let i=0;i<l.length;i+=2)o[l[i]]=JSON.parse(l[i+1]);res.json(o)};
