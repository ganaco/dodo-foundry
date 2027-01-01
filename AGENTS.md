# AGENTS.md — DODO Foundry

- 기준 저장소: ganaco/dodo-foundry. 승인된 DODO Foundry v2.0 (DODOLAB-004) 및 최신 GitHub 소스를 기준으로 작업한다.
- 회사 사이트는 정적 HTML/CSS/JS이며 별도 빌드 도구가 없다. README의 출시 이후 배포 방침을 유지한다.
- dev 기반 작업 브랜치 → PR → dev 순으로 개발한다. main 직접 변경·병합 및 배포는 별도 대표 승인 대상이다.
- 기존 디자인, 다국어, 접근성, 제품 링크, 회사 정보 및 사용자 변경사항을 보호한다.
- 변경 전 git status와 관련 파일을 확인한다. 요청 범위 밖 수정 및 임의 리팩토링 금지.
- 개발 검증: node --check script.js 및 index.html 인라인 스크립트 문법 검사(Development CI 참조). HTML/CSS/JS와 실제 화면은 변경 범위에 따라 별도로 확인한다.
- CI는 PR 검사 전용이다. 배포, 외부 API, Secrets, 외부 권한 변경, 유료 서비스 사용을 금지한다.
- 자체 테스트/CI 결과 및 미검증 사항을 사실대로 보고한다. 고위험 변경·출시 직전에 독립 검증을 집중한다.
