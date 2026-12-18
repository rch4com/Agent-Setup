import { defineRecipe } from '../recipe.mjs'
import { marketplacePlugin, uvToolApp, withApp } from '../recipe-helpers.mjs'

// earthtojake/text-to-cad(MIT, latest b8a885c·플러그인 0.11.24 — 2026-12-10 확인). 문장으로 3D 부품·조립품을
// build123d 파이썬 스크립트로 짜 STEP·STL·3MF·GLB·DXF로 내보내고 가공성 검사·응력 해석(CalculiX)·도면·
// 렌더(Blender)·KiCad 기판·3D 프린트 슬라이스(OrcaSlicer)·SendCutSend 검사·URDF/MJCF를 다루는 스킬 9종
// 플러그인이다. hooks.json 없음. 상류 docs/install.md의 CLI별 명령을 그대로 쓴다: Claude·Copilot은 마켓
// `earthtojake/text-to-cad#latest`, Codex는 `@latest`(상류 --sparse는 헬퍼가 넘기지 않는다 — latest 브랜치는
// 플러그인만 담아 약 1MB라 차이가 없다), Antigravity는 브랜치를 못 골라 main(약 49MB)을 받는다. Codex
// 플러그인은 cad MCP(codex.mcp.json: uvx --managed-python --python 3.14 cad@버전 mcp)도 등록한다.
// 스킬이 `cad` 명령을 부르므로 PATH에 없으면 상류 수동 설치대로 `uv tool install cad`(PyPI cad, 상류 소유)를
// 함께 돈다. 상류 원라이너(install.sh·install.ps1)는 PATH 수정·모든 앱 설치·자동 갱신을 켜서 쓰지 않는다.
// cad는 첫 빌드 때 CAD 커널(OCP·build123d, 약 620MB)을 받고, 기본으로 사용 통계·오류 보고를 보내며
// (DO_NOT_TRACK=1 또는 `cad telemetry off`), 서버가 뜰 때 스스로 갱신한다. Windows 11은 Smart App Control이
// 커널의 서명 없는 네이티브 모듈을 막는다(끄거나 WSL). OpenCode는 상류가 스킬 폴더 복사만 안내하고,
// VS Code Copilot은 상류가 미지원이라 밝힌다. 제거는 플러그인만 지운다(withApp). 모두 note가 알린다.
const MARKET = 'earthtojake/text-to-cad#latest'
const ID = 'text-to-cad@earthtojake'

export default defineRecipe({
  id: 'plugin.earthtojake-text-to-cad', category: 'plugin', label: 'text-to-cad', group: '__motion',
  note: 'item.plugin.earthtojake-text-to-cad.note',
  verified: '2026-12-10',
  ...withApp(marketplacePlugin({
    claude: { marketplace: MARKET, id: ID },
    codex: { marketplace: 'earthtojake/text-to-cad@latest', id: ID },
    antigravity: { source: 'https://github.com/earthtojake/text-to-cad', name: 'text-to-cad' },
    copilot: { marketplace: MARKET, id: ID },
  }), uvToolApp({ bin: 'cad', pkg: 'cad' })),
  reasons: {
    opencode: 'item.unsupported.textToCadCopy',
    vscode: 'item.unsupported.upstreamNone',
  },
})
