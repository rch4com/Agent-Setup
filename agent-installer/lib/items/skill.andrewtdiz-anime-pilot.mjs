import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// andrewtdiz/anime-pilot(MIT, acd77b1 — 2026-12-27 확인). 저장소 본체는 Clay Engine으로 만든 캐릭터
// 데모이고, 설치하는 것은 그 제작법을 담은 스킬 .claude/skills/anime-character-in-code 하나(약 43KB,
// SKILL.md·references 5개·scripts/compare.py)다. 훅·API 키·네트워크 호출 없음. compare.py는 Python과
// Pillow가 필요하고, 렌더링은 사용자가 고른 엔진(three.js면 Playwright·Chromium)을 쓴다 — 깔지 않고
// note가 알린다. 스킬이 예로 드는 캐릭터 코드(models/·src/·tests/)와 Clay 프로젝트는 들어오지 않아
// 필요하면 상류를 clone해야 한다. 상류 prompt/의 참고 그림은 MIT 대상이 아니며 역시 복사하지 않는다.
export default defineRecipe({
  id: 'skill.andrewtdiz-anime-pilot', category: 'skill', label: 'Anime Pilot', group: '__style',
  note: 'item.skill.andrewtdiz-anime-pilot.note',
  verified: '2026-12-27',
  ...skillsAdd({ source: 'https://github.com/andrewtdiz/anime-pilot', skill: 'anime-character-in-code' }),
})
