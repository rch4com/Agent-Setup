import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// generalizingai/claude-animated-documentary-skill(MIT, 70419b1 — 2026-12-06 확인). animated-documentary/
// 스킬 하나(약 500KB, 훅 없음) — 캐릭터·세트·카메라를 코드로 그려 Remotion으로 3~12분 만화 다큐멘터리를
// 렌더한다. 스킬 폴더의 starter/(Remotion 4.0.290 프로젝트)를 사용자 폴더에 복사해 npm install하므로
// Node 18+가 필요하고, 내레이션 starter/scripts/voice.py는 Python 3 표준 라이브러리로 ElevenLabs API를
// 부르며 ELEVENLABS_API_KEY(유료)가 필요하다. 효과음 믹스·QA에 ffmpeg. 이 도구는 Node 외 아무것도
// 설치하지 않는다. Remotion은 규모가 큰 회사면 회사 라이선스가 필요하다 — note가 알린다.
export default defineRecipe({
  id: 'skill.generalizingai-animated-documentary', category: 'skill', label: 'Animated Documentary', group: '__motion',
  note: 'item.skill.generalizingai-animated-documentary.note',
  verified: '2026-12-06',
  ...skillsAdd({ source: 'https://github.com/generalizingai/claude-animated-documentary-skill', skill: 'animated-documentary' }),
})
