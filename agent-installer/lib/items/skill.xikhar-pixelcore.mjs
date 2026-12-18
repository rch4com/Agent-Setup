import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// xikhar/pixelcore(MIT, 0f42933 — 2026-12-06 확인). skills/pixelcore 스킬 하나 — 의존성 없는
// WebGL2 엔진으로 빛·층·움직임이 있는 픽셀 아트 장면·게임·루프·포스터·UI·캐릭터를 만든다.
// 보기에는 WebGL2 브라우저만, scripts/는 Node 22+(내장 WebSocket)와 Chrome/Chromium이 필요하고
// 이 도구는 설치하지 않는다. ffmpeg는 MP4·GIF 출력에만 쓰며 없으면 PNG 프레임을 쓴다. npm 패키지·
// API 키·외부 네트워크(로컬 서버·헤드리스 Chrome만)·훅 없음. 스킬 폴더 약 16MB(갤러리 11MB 포함).
export default defineRecipe({
  id: 'skill.xikhar-pixelcore', category: 'skill', label: 'pixelcore', group: '__motion',
  note: 'item.skill.xikhar-pixelcore.note',
  verified: '2026-12-06',
  ...skillsAdd({ source: 'https://github.com/xikhar/pixelcore', skill: 'pixelcore' }),
})
