import { defineRecipe } from '../recipe.mjs'
import { mcpServer } from '../recipe-helpers.mjs'
// wrong-nebula/sculta(옛 이름 wrong-nebula/forma, GPL-3.0-or-later, npm sculta-3d 0.4.6 — 2026-12-08 확인).
// 상류 README의 MCP 등록 계약 그대로다: npx -y -p sculta-3d sculta-mcp (stdio, Node 18+).
// 순수 Rust를 WASM으로 묶은 헤드리스 3D 모델링 엔진이라 런타임 의존성·네트워크 호출이 없다.
// 도구는 eval·inspect·tx·export 넷. 파일 읽기·쓰기는 기본으로 제한이 없고, --root DIR이나
// SCULTA_MCP_ROOT로 폴더를 묶는다. .blend 내보내기만 Blender(BLENDER_BIN)를 띄운다.
// 저장소의 SKILL.md·AGENTS.md는 설치하지 않는다. 모두 note가 알린다.
export default defineRecipe({
  id: 'mcp.wrong-nebula-sculta', category: 'mcp', label: 'Sculta MCP', group: '__motion',
  note: 'item.mcp.wrong-nebula-sculta.note',
  verified: '2026-12-08',
  ...mcpServer({ name: 'sculta', server: { kind: 'stdio', command: 'npx', args: ['-y', '-p', 'sculta-3d', 'sculta-mcp'] } }),
})
