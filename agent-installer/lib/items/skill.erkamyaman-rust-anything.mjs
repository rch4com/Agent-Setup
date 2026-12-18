import { defineRecipe } from '../recipe.mjs'
import { npmApp, skillsAdd, withApp } from '../recipe-helpers.mjs'
// erkamyaman/rust-anything(MIT OR Apache-2.0, 커밋 d7ce3b8, 5.0.2). 원본의 동작을 기록해 놓고 한 단위씩
// Rust로 이식하며 대조하는 도구. 스킬은 skills/rust-anything 하나(skills --list로 확인, 2026-11-29,
// 약 96KB)이고 rust-anything CLI를 구동하므로 CLI가 전제다 — 상류 README대로 npm에서 받는다. npm 패키지는
// provenance가 있고 설치 스크립트 없이 5개 플랫폼 바이너리를 모두 싣는다(약 150MB). Windows ARM64는
// 바이너리가 없어 cargo install이 필요하다. 이식에는 Rust 툴체인(cargo 1.97+)·C 컴파일러(Windows는 MSVC)와 원본 언어
// 런타임이 필요하며 깔지 않는다. 기록은 원본 코드를 실제로 실행하고 --sandbox는 Linux·macOS 전용이다.
// 텔레메트리·API 키·훅 없음. 상류 `rust-anything setup`은 여러 CLI의 전역 설정과 스킬 폴더를 고치므로
// 돌리지 않는다. MCP는 같은 단계를 도구로 주는 선택지라(스킬이 CLI로 대신한다) 등록하지 않고, 스킬과
// MCP를 묶은 Claude·Codex 플러그인 판도 넣지 않는다. 제거는 스킬만 지운다(withApp).
export default defineRecipe({
  id: 'skill.erkamyaman-rust-anything', category: 'skill', label: 'Rust Anything', group: '__flow',
  note: 'item.skill.erkamyaman-rust-anything.note',
  verified: '2026-11-29',
  ...withApp(
    skillsAdd({ source: 'https://github.com/erkamyaman/rust-anything', skill: 'rust-anything' }),
    npmApp({ bin: 'rust-anything', pkg: 'rust-anything' }),
  ),
})
