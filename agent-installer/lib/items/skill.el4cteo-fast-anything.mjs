import { defineRecipe } from '../recipe.mjs'
import { npmApp, skillsAdd, withApp } from '../recipe-helpers.mjs'
// EL4CTEO/fast-anything(MIT, 커밋 c3e3dc5, 0.9.1. npm은 0.9.0). 앱을 프로파일해 느린 함수만 Rust로 이식하고
// 기록한 실제 호출로 대조한다. 스킬은 skills/fast-anything 하나(SKILL.md뿐, skills --list로 확인, 2026-11-30)이고
// fast-anything CLI를 구동하므로 CLI가 전제다 — 상류 README대로 npm에서 받는다. npm 이름은 스코프가 붙은
// @el4cteo/fast-anything이고(스코프 없는 이름은 npm에 없다) provenance가 있으며, 설치 스크립트 없이 플랫폼별
// 바이너리를 선택 의존성으로 받는다(Windows에서 약 4MB). Windows ARM64는 바이너리가 없어 cargo install이 필요하다.
// scan은 앱 런타임만, 이식에는 Rust가 필요하며 깔지 않는다. 최소 버전은 doctor가 1.85를,
// CLI를 소스에서 빌드하는 Cargo.toml은 1.88을 요구한다. 기록은 앱을 실제로 실행하고 enable은 원본 모듈 끝에
// 블록을 덧붙인다(disable이 되돌린다). `go --agent`는 claude를 acceptEdits로, codex를 --full-auto로 띄운다.
// 텔레메트리·API 키·훅 없음. MCP(.mcp.json)는 같은 단계를 도구로 주는 선택지라(스킬이 CLI로 대신한다) 등록하지
// 않고, /fast 명령과 Claude·Codex 플러그인 판도 넣지 않는다. 제거는 스킬만 지운다(withApp).
export default defineRecipe({
  id: 'skill.el4cteo-fast-anything', category: 'skill', label: 'Fast Anything', group: '__flow',
  note: 'item.skill.el4cteo-fast-anything.note',
  verified: '2026-11-30',
  ...withApp(
    skillsAdd({ source: 'https://github.com/EL4CTEO/fast-anything', skill: 'fast-anything' }),
    npmApp({ bin: 'fast-anything', pkg: '@el4cteo/fast-anything' }),
  ),
})
