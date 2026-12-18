import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// ibelick/skills(MIT, aa3806d — 2026-12-08 확인)의 skills/extract-taste 하나(약 95KB, 훅 없음).
// 웹사이트·이미지·영상·앱 같은 시각 참고 자료를 taste/<slug>/에 팔레트·글꼴·타입 스케일·대표 요소를
// 실제 코드로 다시 만든 캔버스로 뽑는다. measure.mjs는 Node 18+ 표준 라이브러리만 쓰고 Chrome·Edge·
// Chromium(또는 CHROME_PATH)을 띄우며, 없으면 눈대중으로 읽는다. 영상은 ffmpeg로 프레임을 뽑는다.
// 이 도구는 Chromium·ffmpeg를 설치하지 않는다. 캔버스 index.html은 Google Fonts(Inter Tight)를 불러온다.
// 같은 저장소의 다른 스킬 13개와 .claude-plugin·opencode.json은 설치하지 않는다.
export default defineRecipe({
  id: 'skill.ibelick-extract-taste', category: 'skill', label: 'Extract Taste', group: '__style',
  note: 'item.skill.ibelick-extract-taste.note',
  verified: '2026-12-08',
  ...skillsAdd({ source: 'https://github.com/ibelick/skills', skill: 'extract-taste' }),
})
