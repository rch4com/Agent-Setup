import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// 상류 스킬은 archify/SKILL.md(Apache-2.0 — 2026-11 커밋 82c7e0f 뒤 MIT에서 바뀌었고, 그 전 기여는
// LICENSE-MIT로 MIT가 유지된다. 2026-11-27 LICENSE·NOTICE 확인)이고, 저장소에는 기여자용
// .agents/skills/archify-review도 있다. 레지스트리 경로가 늘 --skill archify를
// 넘기므로 루트를 source로 줘도 archify 하나만 들어온다 — 상류 README가
// 안내하는 `npx skills add tt-a1i/archify --skill archify`와 같은 호출이다.
//
// 스킬은 bin/archify.mjs(validate·deliver)를 Node로 돌린다. package.json의
// 의존성은 전부 devDependencies라 npm install 없이 Node 18+만 있으면 된다.
// 스킬 디렉터리는 렌더러·스키마·예제·test/까지 219개 파일, 8.6MB가 복사되며
// 복사본에서 validate가 그대로 통과한다(2026-09-27 스크래치 저장소 실측).
// 본문이 첫 산출물 뒤 scripts/check-update.mjs로 상류 매니페스트를 한 번
// GET한다 — ARCHIFY_UPDATE_CHECK_DISABLED=1로 끈다. note가 알린다.
export default defineRecipe({
  id: 'skill.tt-a1i-archify', category: 'skill', label: 'Archify', group: '__style',
  note: 'item.skill.tt-a1i-archify.note',
  verified: '2026-09-27',
  ...skillsAdd({ source: 'https://github.com/tt-a1i/archify', skill: 'archify' }),
})
