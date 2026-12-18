import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// cth9191/animate(MIT, 커밋 7e5eb56). plugins/animate/skills/animate 하나(약 3.9MB) — canvas 한 파일로 절차적
// 단편 영상을 그리고 합성 음악을 붙여 MP4로 낸다(스타일 7종). tools/*.mjs는 Node 18+·전역 또는 로컬
// playwright(+Chromium)·ffmpeg가 필요하고, 음성 단어 시각은 Python+faster-whisper(영어로 고정, 모델은 첫 사용 때
// 받음), shotlog.py는 NumPy를 쓴다. 이 도구는 설치하지 않는다. API 키·훅 없음. 플러그인 매니페스트와
// 루트 docs/는 넣지 않는다(2026-11-29 확인).
export default defineRecipe({
  id: 'skill.cth9191-animate', category: 'skill', label: 'Animate', group: '__motion',
  note: 'item.skill.cth9191-animate.note',
  verified: '2026-11-29',
  ...skillsAdd({ source: 'https://github.com/cth9191/animate', skill: 'animate' }),
})
