# 사이트 관리 도구 (관리자용)

- `build.py` : HTML 페이지 생성. `python3 tools/build.py .` (저장소 루트에서 실행)
- `build_secure.py` : 회원 명단과 회원 전용 자료를 암호화해 `assets/secure.js`, `assets/vault/`를 만듦.
  `python3 tools/build_secure.py <members.csv> <content.json> .`
  - members.csv: `아이디,비밀번호` 두 칸 (아이디=휴대폰 숫자만, 비밀번호=생년월일 6자리). 공개 저장소에 올리지 말 것.
  - content.json: `content.template.json` 형식. massage/materials/sepa/jobs 항목에 video(유튜브 주소), src(교안 파일 경로, content.json 기준 상대경로), title, cat, date, body.
- 회원 명단 원본: 크리에이터링크 회원 엑셀(seniorhealth_creatorlink_net.xls)의 전화번호·생년월일에서 만듦.
