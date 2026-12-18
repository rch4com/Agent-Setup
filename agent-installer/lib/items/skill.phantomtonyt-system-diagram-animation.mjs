import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// PHANTOMTONYT/motion-design-skills(MIT, 커밋 1aba2ac)의 스킬 다섯 중 system-diagram-animation 하나. SKILL.md뿐이라
// 스크립트·훅·API 키가 없다. 본문이 npx hyperframes(Node 22+)와 ffmpeg로 렌더하고 GSAP을 jsDelivr에서,
// 글꼴을 Google Fonts에서 받는다. 이 도구는 설치하지 않는다. 나머지 스킬과 examples/는 넣지 않는다
// (2026-11-29 확인).
export default defineRecipe({
  id: 'skill.phantomtonyt-system-diagram-animation', category: 'skill', label: 'System Diagram Animation', group: '__motion',
  note: 'item.skill.phantomtonyt-system-diagram-animation.note',
  verified: '2026-11-29',
  ...skillsAdd({ source: 'https://github.com/PHANTOMTONYT/motion-design-skills', skill: 'system-diagram-animation' }),
})
