import { defineRecipe } from '../recipe.mjs'
import { marketplacePlugin } from '../recipe-helpers.mjs'

// alexgreensh/anidoodle(Apache-2.0, 4ae27d2, 플러그인 0.10.1 — 2026-12-07 확인). 코드로 그리는 스틸·
// 드로잉 타임랩스·영화·설명 영상·웹 인터랙션(32개 화풍, 코드로 작곡한 음악) 스킬 anidoodle 하나를 담은
// 플러그인이다. 상류 README가 Claude Code와 Codex에 마켓 명령을 안내한다(Grok Build도 있으나 이 설치기의
// CLI가 아니다). hooks.json·.mcp.json 없음. Claude 마켓은 source "./"라 저장소 전체(약 71MB)를,
// Codex 마켓은 plugins/anidoodle(약 7MB)를 받는다. 엔진은 Node 20+이고 작업 폴더에서 npm install
// (esbuild·three·playwright-core)과 Chromium 내려받기가 필요하며, 움직이는 출력은 ffmpeg를 쓴다 —
// 이 도구는 아무것도 설치하지 않는다. 선택 사항: 악기 음원 팩(GitHub 릴리스에서 내려받기, 스킬이 먼저
// 묻는다), 내레이션(kokoro-tts 로컬 또는 OPENAI_API_KEY·ELEVENLABS_API_KEY로 외부 전송), 자막(whisper.cpp).
// 다른 CLI는 상류가 스킬 폴더 복사만 안내한다.
const MARKET = 'alexgreensh/anidoodle'
const ID = 'anidoodle@alexgreensh-anidoodle'

export default defineRecipe({
  id: 'plugin.alexgreensh-anidoodle', category: 'plugin', label: 'anidoodle', group: '__motion',
  note: 'item.plugin.alexgreensh-anidoodle.note',
  verified: '2026-12-07',
  ...marketplacePlugin({
    claude: { marketplace: MARKET, id: ID },
    codex: { marketplace: MARKET, id: ID },
  }),
  reasons: {
    opencode: 'item.unsupported.anidoodleCopy',
    antigravity: 'item.unsupported.anidoodleCopy',
    copilot: 'item.unsupported.anidoodleCopy',
    vscode: 'item.unsupported.vscodePlugin',
  },
})
