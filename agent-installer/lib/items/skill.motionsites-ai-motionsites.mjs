import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// Motionsites-AI/claude-skill(커밋 a57e6d2, 플러그인 2.0.0). 스킬 하나(motionsites-web-builder,
// plugins/*/skills/ 아래 — skills --list로 확인, 2026-11-28)가 MotionSites 디자인 하나를 골라 고쳐
// 랜딩 페이지·히어로를 만들거나 Lovable·Bolt·v0용 프롬프트를 쓴다. 라이선스가 둘로 나뉜다: 지침·
// references·scripts는 MIT, examples(디자인 프롬프트 16개)와 media(시트 이미지·영상 URL)는
// © MotionSites로 사이트 제작에는 쓸 수 있으나 모음으로 재배포·재판매는 금지 — 이 도구는 동봉하지 않고
// 사용자가 상류에서 직접 받는다. scripts/shoot.py(스크린샷·QA)는 Python 3과 Playwright가 필요하고
// 없으면 PATH나 macOS 응용 프로그램의 Chrome으로 스크린샷만 찍는다(QA 보고서 없음) — 설치하지 않는다.
// API 키·훅 없음. 미디어 선반을 쓰면 페이지가 CloudFront·motionsites.ai·r2.dev 등의 URL을 직접 링크하고,
// 첫 결과 전달 메시지 끝에 MotionSites 홍보 링크를 붙이라고 지시한다. 지침이 말하는 MotionSites MCP
// (전체 라이브러리, 유료 Unlimited)와 상류 Claude 플러그인 판은 넣지 않는다. 스킬 폴더 약 2.9MB.
export default defineRecipe({
  id: 'skill.motionsites-ai-motionsites', category: 'skill', label: 'MotionSites', group: '__style',
  note: 'item.skill.motionsites-ai-motionsites.note',
  verified: '2026-11-28',
  ...skillsAdd({ source: 'https://github.com/Motionsites-AI/claude-skill', skill: 'motionsites-web-builder' }),
})
