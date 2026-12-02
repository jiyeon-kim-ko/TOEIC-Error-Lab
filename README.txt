TOEIC Error Lab 1.0 — 설치 및 사용 안내

1. GitHub에서 새 저장소 toeic-error-lab 생성 (FocusFlight 저장소를 수정하지 않음).
2. index.html, app.js, cloud.js를 저장소 루트에 업로드하고 Commit.
3. Settings > Pages > Deploy from a branch > main / (root) > Save.
4. 기존 Firebase FocusFlight 프로젝트 > Firestore > 규칙에서 현재 규칙 백업 후,
   동봉 firestore.rules의 errorLab/{uid} match 블록만 기존 databases/{database}/documents 블록 안에 추가.
   기존 rules가 동봉본의 users 규칙과 완전히 같다면 동봉 전체 파일을 붙여넣어도 됨.
5. 기존 jiyeon-kim-ko.github.io 도메인을 쓰는 경우 기존 Authentication 승인 도메인 재사용.
   다른 호스트라면 승인 도메인을 추가. 사이트에서 Google 로그인 후 저장 완료 확인.

저장 구조: 로컬 errorlab:<uid>, Cloud Firestore errorLab/<uid> (FocusFlight users/<uid>와 분리).
로그인 전 기록은 로그인 후 병합 여부 선택 가능. 동일 기록 ID의 수정 충돌은 최신 수정 시각 우선.
서로 다른 기기에서 같은 단어를 동시에 새로 등록하면 중복 항목이 남을 수 있음.
동기화는 저장 및 로그인 시, 수동 동기화 버튼 사용 시 수행 (실시간 타 기기 구독 아님).

사진/PDF: IndexedDB에 원본 보관, 클라우드는 이름 등 메타데이터만 저장.
자동 OCR/AI 분석/문제 생성은 제공하지 않음. ChatGPT 등에서 분석한 텍스트를 붙여넣어 등록.
첨부 파일은 JSON 백업에 포함되지 않음. 원본 파일은 따로 보관. 게스트 첨부도 계정으로 자동 이전되지 않음.
문법 자동 분류: 키워드 기반 추천, 직접 태그를 수정할 수 있음.
변형 문제: 사용자가 문제/정답/해설을 등록하고 복습 시 직접 평가.
PDF: 시험 직전 화면의 인쇄 메뉴에서 PDF로 저장. Excel: Excel에서 열 수 있는 SpreadsheetML XML 형식.
JSON: 학습 기록과 점수 백업, 가져오기는 ID 기준 병합. 실제 첨부 원본 제외.

FocusFlight 연동: 양쪽 동일 Google 계정 사용. 먼저 FocusFlight의 기록 백업 및 클라우드 저장 완료 후
모든 기기에서 FocusFlight 탭을 닫고 Error Lab의 백업·연동 > 클라우드 단어장에 보내기.
기존 users/<uid> 문서의 custom 배열에 신규 단어만 추가. 기존 기록, 단어장, 설정 유지.
다시 FocusFlight를 열 때 충돌 메시지가 나타나면 클라우드 기록 사용(취소)을 선택.
동시 사용은 피하고 전송 직전 백업 권장. 역방향 연동 및 자동 양방향 동기화는 미지원.

무료 운영 우선: AI API나 Firebase Storage 사용 없음. Spark 사용량 및 문서 크기 제한은 적용.
실제 Google 로그인/클라우드 쓰기 테스트는 배포 후 필요.
