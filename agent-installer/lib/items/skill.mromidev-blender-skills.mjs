import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// mromidev/claude-blender-skills(MIT, 커밋 567116b). 유튜브 영상 세 편의 Blender 제작 과정을 담은 스킬
// 셋(blender-film·blender-forest·blender-car-film — skills --list로 확인, 2026-11-29, 합계 약 520KB).
// blender-forest가 blender-film의 tools/bridge.py·send.py를 쓰므로 나누지 않고 전부 깐다. Blender 4.4+
// (forest·car-film은 5.x)·GPU·Python 3(NumPy·SciPy·Pillow)·ffmpeg·Shakify 애드온이 필요하며 깔지 않는다.
// 장면 에셋은 상류에 없고 스크립트에는 원작 장면의 이름·경로가 박혀 있다(render_final.cmd는 Blender 5.2
// 경로). bridge.py는 127.0.0.1:9876으로 온 Python을 인증 없이 exec하며 사용자가 Blender에서 직접 켠다 —
// mcp.ahujasid-blender의 기본 포트와 같다. 네트워크는 dl_ph.py(Poly Haven)와 gen_sfx.py(ElevenLabs,
// ELEVENLABS_API_KEY가 있을 때만)뿐이다. 훅·플러그인 매니페스트 없음. 루트 docs/img는 넣지 않는다.
export default defineRecipe({
  id: 'skill.mromidev-blender-skills', category: 'skill', label: 'Blender Skills', group: '__motion',
  note: 'item.skill.mromidev-blender-skills.note',
  verified: '2026-11-29',
  ...skillsAdd({ source: 'https://github.com/mromidev/claude-blender-skills', skill: '*', anchor: 'blender-film' }),
})
