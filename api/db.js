const c=require("crypto");
const env=(...ends)=>{for(const e of ends){const k=Object.keys(process.env).find(k=>k.endsWith(e)&&!k.includes("READ_ONLY"));if(k)return process.env[k]}};
const U=env("KV_REST_API_URL","REDIS_REST_URL"),T=env("KV_REST_API_TOKEN","REDIS_REST_TOKEN");
const r=async(...a)=>(await(await fetch(U,{method:"POST",headers:{Authorization:"Bearer "+T},body:JSON.stringify(a)})).json()).result;
const h=s=>c.createHash("sha256").update("pr:"+s).digest("hex");
module.exports=async(req,res)=>{
  if(!U)return res.status(503).json({err:"nodb"});
  const b=req.body||{},id=String(b.id||"").slice(0,30);
  if(b.a==="log"){if(!/^(home|done):(loss|gain):(show|click)$/.test(b.k))return res.status(400).json({});await r("HINCRBY","nudge",b.k,1);return res.json({ok:1})}
  if(["admin","grant","reset","setadmin","wipe"].includes(b.a)){
    const me=JSON.parse(await r("GET","admin")||"null")||{id:"admin",h:h(process.env.ADMIN_PW||"physrun-admin")};
    if(id.toLowerCase()!==me.id.toLowerCase()||h(b.pw)!==me.h)return res.status(401).json({err:"pw"});
    if(b.a==="setadmin"){const nid=String(b.nid||"").trim().slice(0,30),np=String(b.npw||"");
      if(!nid||np.length<8)return res.status(400).json({err:"short"});
      await r("SET","admin",JSON.stringify({id:nid,h:h(np)}));return res.json({ok:1})}
    if(b.a==="admin"){const users=[];for(const n of await r("SMEMBERS","users")){const d=JSON.parse(await r("GET","u:"+n)||"{}").data||{};
        users.push({n,coin:d.coin,xp:d.xp,days:Object.keys(d.log||{}).length})}
      const l=await r("HGETALL","nudge")||[],nudge={};for(let i=0;i<l.length;i+=2)nudge[l[i]]=+l[i+1];return res.json({users,nudge})}
    if(b.a==="wipe"){let cur="0";do{const[n,keys]=await r("SCAN",cur,"COUNT",200);cur=n;
        for(const k of keys)if(/^(u|gift|code|d):|^(users|nudge)$/.test(k))await r("DEL",k)}while(cur!=="0");
      await r("SET","wipe",String(Date.now()));return res.json({ok:1})}
    const to=String(b.to||"");if(!(await r("SISMEMBER","users",to)))return res.status(400).json({err:"user"});
    if(b.a==="grant"){const n=Math.floor(+b.coin);if(!n)return res.status(400).json({});await r("INCRBY","gift:"+to,n)}
    else{if(String(b.npw||"").length<4)return res.status(400).json({err:"short"});
      const u=JSON.parse(await r("GET","u:"+to));u.h=h(b.npw);await r("SET","u:"+to,JSON.stringify(u))}
    return res.json({ok:1})}
  const wipe=await r("GET","wipe");
  if(wipe&&["save","load","gift"].includes(b.a)&&b.w!==wipe)return res.status(409).json({wipe});
  if(b.a==="rank"){const out=[];for(const n of await r("SMEMBERS","users")){const l=(JSON.parse(await r("GET","u:"+n)||"{}").data||{}).log||{};
      out.push((b.sets||[]).slice(0,3).map(ks=>ks.slice(0,31).reduce((s,k)=>s+(l[k]||0),0)))}return res.json({out})}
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
