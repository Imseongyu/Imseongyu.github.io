Seongyun Kim — GitHub Pages 홈페이지
===================================

1. 먼저 확인하기
---------------
이 폴더의 index.html을 브라우저에서 열면 홈페이지를 볼 수 있습니다.
별도의 설치나 빌드 과정이 없는 HTML/CSS/JavaScript 홈페이지입니다.
원본 참고자료와 기존 website 폴더는 수정하지 않았습니다.

2. GitHub에 게시하기 (웹브라우저만 사용)
---------------------------------------
① GitHub에 로그인한 뒤 New repository를 선택합니다.
② 저장소 이름을 본인의 실제 GitHub 아이디.github.io로 지정합니다.
   예: GitHub 아이디가 myname이면 myname.github.io
   이 컴퓨터의 사용자 이름과 GitHub 아이디가 같다고 가정하면 안 됩니다.
   GitHub Free에서는 Public 저장소를 사용하세요.
   Add README를 켜고 Create repository를 선택합니다.
③ 저장소의 Code 화면에서 Add file → Upload files를 선택합니다.
④ 이 폴더 안의 모든 .html 파일, style.css, script.js, assets 폴더를 업로드합니다.
   .nojekyll 파일도 함께 업로드하면 됩니다.
   github-pages 폴더 전체나 ZIP 파일 자체를 올리는 것이 아닙니다.
   저장소 최상단에 index.html이 바로 보여야 합니다.
   assets 폴더에는 favicon.svg와 seongyun-kim.jpg가 들어 있어야 합니다.
⑤ Commit changes를 눌러 저장합니다.
⑥ Settings → Pages → Build and deployment로 이동합니다.
   Source: Deploy from a branch
   Branch: main
   Folder: / (root)
   Save를 선택합니다.
⑦ 배포가 끝나면 같은 Pages 화면의 Visit site로 접속합니다.
   주소는 https://실제깃허브아이디.github.io/ 입니다.
   GitHub 안내상 반영까지 최대 10분 정도 걸릴 수 있습니다.

일반 저장소 이름(예: homepage)을 쓸 수도 있습니다.
이 경우 접속 주소는 https://실제깃허브아이디.github.io/homepage/ 입니다.
이 홈페이지는 상대경로를 사용하여 두 경우 모두 사용할 수 있습니다.

3. 내용 수정하기
----------------
index.html: 프로필, 소개와 소속, 학력, 이메일 및 전화번호
publications.html: 논문과 인용문
about.html, education.html, contact.html: 기존 주소를 Home의 해당 항목으로 연결
style.css: 디자인과 반응형 레이아웃. 맨 위 :root에서 기본 색상 수정
script.js: 인용문 복사, 연도 표시, 예전 섹션 주소를 새 페이지로 연결
assets/seongyun-kim.jpg: 프로필 사진
assets/favicon.svg: 브라우저 탭 아이콘

논문을 추가할 때 publications.html의 article class="paper" 구조를 참고하세요.
현재 인용문 복사 버튼은 제공된 한 편의 논문에 연결되어 있습니다.
GitHub에서 파일을 수정한 뒤 Commit changes를 하면 다시 배포됩니다.
사진을 교체할 때는 같은 파일명을 유지하거나 HTML의 경로도 함께 바꾸세요.

4. 동작과 검증 범위
-------------------
외부 글꼴, 외부 이미지 서버, 별도 JavaScript 라이브러리를 사용하지 않습니다.
JavaScript 없이도 본문과 메뉴, 연락처, View citation은 사용할 수 있습니다.
Copy citation은 클립보드 접근이 가능한 환경에서 동작하며, 실패하면
View citation을 열어 수동으로 복사할 수 있도록 안내합니다.
이메일 및 전화 링크는 방문자의 메일/전화 앱으로 연결됩니다.
참고자료에 없는 DOI, 논문 PDF, CV 파일은 추가하지 않았습니다.
로컬 검증은 HTML 구조, 내부 링크, 파일 경로 및 자산 일치를 확인했습니다.
메뉴는 Home과 Publications 두 개입니다. 현재 메뉴는 aria-current="page"로 표시합니다.
Home에 About, Education, Contact가 포함됩니다. 예전 독립 페이지 주소도 해당 항목으로 연결됩니다.
예전 index.html#publications 주소는 JavaScript가 켜져 있으면 논문 페이지로 이동합니다.
연구실과 KNU G-LAMP 이름을 클릭하면 각 기관 웹사이트로 이동합니다.

5. 문제가 생기면
----------------
404: main 브랜치 최상단의 index.html과 Pages 설정을 확인하세요.
사진/CSS 없음: assets 폴더와 style.css가 index.html 옆에 있는지 확인하세요.
대소문자가 다른 파일명은 다른 경로로 취급됩니다.
변경 미반영: Actions 탭에서 배포 결과를 보고 브라우저 새로고침을 하세요.

공식 안내 (확인일: 2026-12-03)
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
