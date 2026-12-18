import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// nexu-io/opengame(Apache-2.0)의 경량 skills 브랜치(3b612ec — 2026-12-08 확인)에서 skills/opengame
// 하나(SKILL.md 5.5KB, 스크립트·훅 없음). 상류 설치 안내(docs/opengame-setup.md)가 권하는 진입 스킬이다.
// 스킬은 지시문뿐이다: 게임 제작을 하려면 에이전트가 main 브랜치를 얕게 clone해 npm ci·build:studio를
// 돌리고 mcp.ts(node --experimental-strip-types, Node 22.18+, CI는 26.11.1)를 stdio MCP로 등록해야 하는데,
// 이 도구는 그 앱·Git LFS·Chrome·FFmpeg를 설치하지 않는다. 앱은 생성 호출 때 24시간마다 origin/main을
// 받아 스스로 갱신하며 OPENMOTION_AUTO_UPDATE=0으로 끈다. 유료 미디어 생성은 BYOK나 OpenDesign 계정을 쓴다.
// 같은 브랜치의 opendesign·openmotion-game·openmotion-media 스킬은 설치하지 않는다(MCP 리소스로 대신 읽힌다).
export default defineRecipe({
  id: 'skill.nexu-io-opengame', category: 'skill', label: 'OpenGame', group: '__motion',
  note: 'item.skill.nexu-io-opengame.note',
  verified: '2026-12-08',
  ...skillsAdd({ source: 'https://github.com/nexu-io/opengame/tree/skills', skill: 'opengame' }),
})
