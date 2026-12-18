import { defineRecipe } from '../recipe.mjs'
import { marketplacePlugin } from '../recipe-helpers.mjs'

// phuryn/pm-skills(MIT, 커밋 9af7bfd, 마켓 2.3.0). 기획·전략·실행·시장 조사·GTM·성장·데이터 분석·도구 등 PM 스킬
// 69개와 명령 37개를 플러그인 8개로 나눈 마켓이다. 상류 README가 Claude Code와 Codex에 같은 마켓 명령으로
// 플러그인을 하나씩 깔라고 안내해 그 8개를 모두 깐다(Codex에는 명령이 노출되지 않는다). 마켓의 9번째
// pm-ai-shipping은 phuryn/product-engineering으로 옮겨 가 "어디로 갔는지"만 남은 껍데기라 넣지 않는다.
// scripts·hooks.json·API 키·외부 네트워크 없음(2026-12-02 확인). 다른 CLI는 상류가 스킬 폴더를 손으로
// 복사하라고만 안내하는데, 공유 .agents/skills에 펼치면 code-review 같은 이름이 다른 항목의 스킬과 부딪혀
// 배선하지 않는다.
const MARKET = 'phuryn/pm-skills'
const PLUGINS = ['pm-product-discovery', 'pm-product-strategy', 'pm-execution', 'pm-market-research',
  'pm-data-analytics', 'pm-go-to-market', 'pm-marketing-growth', 'pm-toolkit']
const ids = PLUGINS.map((name) => `${name}@pm-skills`)
const parts = ids.map((id) => marketplacePlugin({ claude: { marketplace: MARKET, id }, codex: { marketplace: MARKET, id } }))

// 플러그인마다 되풀이되는 마켓 add·update 단계는 처음 한 번만 남긴다.
const merge = (pick) => {
  const seen = new Set()
  return parts.flatMap(pick).filter((step) => {
    const key = JSON.stringify(step.argv ?? step)
    return !seen.has(key) && seen.add(key)
  })
}
const actions = (cli, scope) => Object.fromEntries(['install', 'update', 'uninstall']
  .map((action) => [action, merge((p) => p.recipes[cli][scope][action])]))
const WHY = 'item.unsupported.pmSkillsCopy'

export default defineRecipe({
  id: 'plugin.phuryn-pm-skills', category: 'plugin', label: 'PM Skills', group: '__flow',
  note: 'item.plugin.phuryn-pm-skills.note',
  verified: '2026-12-02',
  recipes: {
    claude: { project: actions('claude', 'project'), user: actions('claude', 'user') },
    codex: { user: actions('codex', 'user') },
  },
  // 8개가 모두 깔려야 설치됨이다 — 일부만 있으면 다시 고를 때 빠진 것을 채운다.
  detect: {
    claude: async (p) => (await Promise.all(ids.map((id) => p.claudePlugin([id])))).every(Boolean),
    codex: async (p) => (await Promise.all(ids.map((id) => p.codexPlugin(id)))).every(Boolean),
  },
  reasons: { opencode: WHY, antigravity: WHY, copilot: WHY, vscode: 'item.unsupported.vscodePlugin' },
})
