# 코롱이 타임시트

시작~끝 시각만 적으면 6분(0.1시간) 단위로 올림 계산해 주는 업무 기록. https://dungsk.github.io/kolong-timesheet/

원래 [코롱이 노트](https://github.com/dungsk/kolong-diary)의 한 탭이었다가 분리됐다. 기록은 각자의 구글 드라이브
`코롱이 노트` 폴더의 `ts-YYYY-MM.json`에 저장된다(분리 전과 같은 파일이라 옛 기록이 그대로 이어진다). 서버도 DB도 없다.

## 실행

빌드 단계가 없다. 이 폴더가 그대로 사이트다.

```
cd C:/dev/korong-serve && py -m http.server 8773   # http://localhost:8773/kolong-timesheet/ (구글 로그인 허용 출처)
npm test                              # = node --test tests/*.test.mjs
```

`main`에 push하면 GitHub Pages가 배포한다. 배포 전에 `sw.js`의 `CACHE` 버전을 올린다.

## 구조

```
index.html        화면 뼈대
css/base.css      코롱이 앱 공통 디자인 (모든 앱에 같은 파일)
css/app.css       이 앱만의 디자인
js/config.js      클라이언트 ID, 드라이브 폴더, 컬렉션(무엇을 어느 파일에 저장하나)
js/core.js        순수 로직: 날짜, 6분 단위 계산, 병합 규칙, TSV/CSV, 통계 구간  <- tests/ 가 검사
js/store.js       기기 저장(IndexedDB)과 상태            (공통 파일)
js/drive.js       구글 로그인 + 드라이브 동기화          (공통 파일)
js/ui.js          DOM 도우미, 토스트, 복사, 파일 저장   (공통 파일)
js/timesheet.js   타임시트 화면
js/app.js         상태 줄, 로그인, 설정, 시작, 노트에서 한 번 옮겨 오기
```

공통 파일(`store.js`, `drive.js`, `ui.js`, `bones.js`, `css/base.css`)은 코롱이 앱마다 똑같은 사본이다.
고칠 때는 한 곳에서 고치고 나머지에 그대로 복사한다.

## 원칙 (Karpathy식)

1. 먼저 생각한다: 가정은 코드 주석이나 docs에 적는다.
2. 단순하게: 프레임워크·빌드·추상화 없음. 필요해질 때까지 만들지 않는다.
3. 수술하듯 고친다: 요청과 상관없는 줄은 건드리지 않는다.
4. 검증 가능하게: 계산은 전부 `core.js`에 두고 테스트로 확인한다.
