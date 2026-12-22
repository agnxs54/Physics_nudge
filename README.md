# PHYSICS RUN v5 — 넛지로 달리는 물리학

2022 개정 교육과정 '물리학'(비상교육 교과서 목차 기준) 170문항을
하루 5분 분량으로 나눠 푸는 웹 학습 프로그램.
행동경제학의 넛지와 습관 형성 연구(Lally 2010 / Singh 2024 / Silva 2015)를 설계에 반영했다.

## 파일 (전부 저장소 루트에 둘 것)
- index.html            화면과 로직
- questions.js          기본 문항 120개
- questions-plus.js     심화 문항 50개
- extras.js             레슨별 오개념, 튜터, AI 대결 상대, 경험치 사용처
- sw.js                 오프라인 캐시(서비스 워커)
- manifest.webmanifest  홈 화면 추가 설정
- icon-192/512/180.png  앱 아이콘
- vercel.json           배포 설정

## 배포 (Vercel)
1. 파일 전부를 GitHub 저장소 루트에 올린다 (index.html 이 루트에 있어야 한다).
2. Vercel - Add New - Project - 저장소 선택
3. Framework Preset: Other / Build Command 비움 / Output Directory 비움
4. Deploy

## 앱으로 쓰기
iPhone·iPad: Safari - 공유 - '홈 화면에 추가'
Android: Chrome 메뉴 - '앱 설치'
설치 후 오프라인에서도 작동하고, 알림도 이때부터 온다.

## 관리자
로그인 화면 아래 '관리자' 링크. 처음 입력한 값이 관리자 비밀번호가 된다.
사용자 목록과 친구 코드, 코인·경험치 지급, 알림 발송,
넛지 문구 A/B 편집과 결과 확인.

## 저장
로그인, 학습 기록, 코인·경험치, 친구 코드, 저장한 위치는 모두 기기 안(localStorage)에만
저장되며 외부로 전송되지 않는다. 기기를 바꾸면 기록은 이어지지 않는다.
친구 기능과 또래 비교는 같은 기기에 등록된 사용자끼리만 동작한다.

## v6 기기 간 동기화·코인 대결 켜기
1. Vercel 프로젝트 → Storage → Upstash Redis 생성 후 연결 (환경변수 자동 등록)
2. 다시 배포
3. 관리자 비밀번호 변경: 환경변수 ADMIN_PW

관리자 아이디·비밀번호는 관리자 페이지에서 바꿉니다.
