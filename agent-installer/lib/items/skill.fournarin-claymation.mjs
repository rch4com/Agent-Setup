import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// fournarin/claymation(MIT, c3e875a·1.6.0 — 2026-12-29 확인). three.js로 클레이 스톱모션 장면·루프·
// 웹 페이지·작은 게임을 만드는 스킬. 상류가 권하는 npx skills add 그대로 skills/claymation 하나(약
// 765KB, 킷·예제 장면·렌더러)만 복사한다. 훅·API 키 없음. 네트워크는 예제 HTML이 three.js를
// jsDelivr에서 받는 것뿐이다. 창 없는 렌더러는 스킬 폴더에서 npm install(three 0.162.0·gl·pngjs,
// 약 40MB)과 Node 22+가 필요하고, npm 12는 gl 설치 스크립트를 건너뛰어 승인이 필요하다. 영상(MP4·
// WebP·GIF)은 ffmpeg를 쓴다 — 모두 깔지 않고 note가 알린다. 상류 .gitignore는 저장소 루트에 있어
// 따라오지 않으므로 node_modules 무시는 사용자 몫이다. Claude 플러그인 매니페스트도 있지만 담긴
// 것이 이 스킬뿐이라 모든 CLI가 보는 스킬로 넣는다. 브라우저 그리기 페이지(site/)와 갤러리는 뺀다.
export default defineRecipe({
  id: 'skill.fournarin-claymation', category: 'skill', label: 'Claymation', group: '__motion',
  note: 'item.skill.fournarin-claymation.note',
  verified: '2026-12-29',
  ...skillsAdd({ source: 'https://github.com/fournarin/claymation', skill: 'claymation' }),
})
