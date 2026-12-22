# PHYSICS RUN — 넛지로 달리는 물리학

2022 개정 교육과정 '물리학'(비상교육 교과서 목차 기준) 120문항을
하루 5분 분량으로 나눠 푸는 웹 학습 프로그램.
행동경제학의 넛지와 습관 형성 연구(Lally 2010 / Singh 2024 / Silva 2015)를 설계에 반영했다.

## 파일
- index.html            화면과 로직
- questions.js          문항 데이터 120개
- sw.js                 오프라인 캐시(서비스 워커)
- manifest.webmanifest  홈 화면 추가용 설정
- icon-192/512/180.png  앱 아이콘
- vercel.json           배포 설정

## 배포 (Vercel)
1. 이 폴더의 파일 전부를 GitHub 저장소 루트에 올린다.
2. Vercel - Add New - Project - 저장소 선택
3. Framework Preset: Other / Build Command 비움 / Output Directory 비움
4. Deploy

## 앱으로 쓰기
iPhone·iPad: Safari로 접속 - 공유 버튼 - '홈 화면에 추가'
Android: Chrome 메뉴 - '앱 설치'
설치 후에는 인터넷이 없어도 작동하고, 알림도 이때부터 온다.

## 저장
로그인과 학습 기록, 저장한 위치는 모두 기기 안(localStorage)에만 저장되며
외부로 전송되지 않는다. 기기를 바꾸면 기록은 이어지지 않는다.
