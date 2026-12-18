import { defineRecipe } from '../recipe.mjs'
import { marketplacePlugin } from '../recipe-helpers.mjs'

// google-gemini/demolab(Apache-2.0, 482f4ef, 플러그인 1.2.0 — 2026-12-14 확인). Gemini 팀의 스킬 3종
// (deep-research·gemini-frontend-design·nano-banana-parallax)을 담은 플러그인이다. 상류 README의
// CLI별 명령을 그대로 쓴다: Claude Code는 마켓 google-gemini/demolab(.claude-plugin), Codex는 같은
// 저장소의 .agents/plugins/marketplace.json, Antigravity는 `agy plugin install <URL>`. 마켓 source가
// "./"라 저장소 전체(약 190KB)를 받는다. hooks.json·.mcp.json 없음. deep-research·gemini-frontend-design은
// 스크립트 없이 지침뿐이다. nano-banana-parallax의 scripts/는 Node 22+에서 npm install(@google/genai·
// playwright·sharp)과 `npx playwright install chromium`이 필요하고, 이미지 생성은 GEMINI_API_KEY(또는
// GOOGLE_API_KEY)로 Gemini API를 부른다 — 이 도구는 아무것도 설치하지 않고 note가 알린다. 다른 CLI는
// 상류가 플러그인이 아니라 skills CLI 복사만 안내한다.
const ID = 'demolab@demolab'

export default defineRecipe({
  id: 'plugin.google-gemini-demolab', category: 'plugin', label: 'Gemini DemoLab', group: '__style',
  note: 'item.plugin.google-gemini-demolab.note',
  verified: '2026-12-14',
  ...marketplacePlugin({
    claude: { marketplace: 'google-gemini/demolab', id: ID },
    codex: { marketplace: 'https://github.com/google-gemini/demolab', id: ID },
    antigravity: { source: 'https://github.com/google-gemini/demolab', name: 'demolab' },
  }),
  reasons: {
    opencode: 'item.unsupported.textToCadCopy',
    copilot: 'item.unsupported.textToCadCopy',
    vscode: 'item.unsupported.vscodePlugin',
  },
})
