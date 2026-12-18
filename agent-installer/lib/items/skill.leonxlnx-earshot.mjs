import { defineRecipe } from '../recipe.mjs'
import { skillsAdd, uvToolApp, withApp } from '../recipe-helpers.mjs'
// Leonxlnx/earshot(MIT, 커밋 7a7f7c5). 말로 요청하면 효과음을 코드로 렌더하고(922종 카탈로그,
// 오디오 파일 미동봉) 소리를 듣고 묘사·채점하는 도구. 스킬 둘(earshot, real-sound — skills --list로
// 확인, 2026-11-28)이 earshot CLI를 구동하므로 CLI가 전제다. PyPI의 earshot은 다른 프로젝트라 상류
// README대로 git에서 깐다. 분류자가 3.10~3.12까지라 numba·torch 휠을 위해 3.12로 고정한다. 기본
// 설치는 모델을 받지 않는다(numpy·scipy·soundfile·soxr·numba, 약 350MB). 듣기 기능은 [listen]
// 추가 의존성(torch·transformers)과 첫 사용 때 받는 모델 둘(약 1.1GB)이 필요하고, ogg·mp3 쓰기와
// 영상 읽기는 ffmpeg가 필요하다 — 깔지 않고 note가 알린다. real-sound는 Freesound·Mixkit에서
// 녹음을 받고 scripts/의 파이썬(earshot이 import되는 인터프리터)을 돌린다. 상류 Claude 플러그인
// (earshot mcp 서버·명령 둘)과 [llm] Gemini 비평은 쓰지 않는다. 제거는 스킬만 지운다(withApp).
export default defineRecipe({
  id: 'skill.leonxlnx-earshot', category: 'skill', label: 'earshot', group: '__edit',
  note: 'item.skill.leonxlnx-earshot.note',
  verified: '2026-11-28',
  ...withApp(
    skillsAdd({ source: 'https://github.com/Leonxlnx/earshot', skill: '*', anchor: 'earshot' }),
    uvToolApp({ bin: 'earshot', pkg: 'earshot @ git+https://github.com/Leonxlnx/earshot', python: '3.12' }),
  ),
})
