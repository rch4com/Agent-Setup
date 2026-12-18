import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// buildwithhanif/claude-animation-skill(MIT, 커밋 4ddb8c8). plugins/claude-animation/skills/claude-animation
// 하나(약 250KB) — 붓·수채·해칭의 손그림 2D 영상을 Node canvas로 그린다. @napi-rs/canvas는 사용자가 스킬
// 폴더에서 npm install 해야 하고 ffmpeg·ffprobe가 PATH에 필요하다. 이 도구는 설치하지 않는다. sound.mjs는 음량
// 측정에 sh를 쓰며 없으면 측정 없이 진행한다. 네트워크·API 키·훅 없음. SKILL.md가 가리키는 루트 examples/와
// docs/, 플러그인 매니페스트는 넣지 않는다(2026-11-29 확인).
export default defineRecipe({
  id: 'skill.buildwithhanif-claude-animation', category: 'skill', label: 'Claude Animation', group: '__motion',
  note: 'item.skill.buildwithhanif-claude-animation.note',
  verified: '2026-11-29',
  ...skillsAdd({ source: 'https://github.com/buildwithhanif/claude-animation-skill', skill: 'claude-animation' }),
})
