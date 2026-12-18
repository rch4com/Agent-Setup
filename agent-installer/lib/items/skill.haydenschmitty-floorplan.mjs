import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// haydenschmitty/floorplan(MIT, 94f81b4 — 2026-12-03 확인). 상류는 Claude·Codex 플러그인으로
// 안내하지만 훅이 없고 플러그인 내용은 skills/floorplan 하나라 공유 스킬로 넣는다(약 3MB, 54개
// 파일). 스크립트는 Node 18+ 표준 라이브러리와 git만 쓴다. 본문의 ${CLAUDE_SKILL_DIR}는 다른
// 에이전트가 스킬 폴더 경로로 읽도록 SKILL.md가 직접 안내한다.
// 지도는 코드베이스의 floorplan/에 쓰이고(자체 .gitignore), CLAUDE.local.md 블록은 사용자가
// 원할 때만 더한다. 지도의 Ask 막대는 로컬 서버가 claude -p(읽기 전용 도구)나 codex exec
// (read-only 샌드박스)를 띄운다. 지도가 Floorplan Cloud 대기자 이메일을 한 번 묻는데 누를
// 때만 보내며 FLOORPLAN_NO_PROMPTS=1로 끈다 — note가 알린다.
export default defineRecipe({
  id: 'skill.haydenschmitty-floorplan', category: 'skill', label: 'Floorplan', group: '__context',
  note: 'item.skill.haydenschmitty-floorplan.note',
  verified: '2026-12-03',
  ...skillsAdd({ source: 'https://github.com/haydenschmitty/floorplan', skill: 'floorplan' }),
})
