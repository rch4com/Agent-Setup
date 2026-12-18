import { defineRecipe } from '../recipe.mjs'
import { marketplacePlugin } from '../recipe-helpers.mjs'

// microsoft/TokenEconomizer(MIT, 7993da5, 플러그인 0.1.0 — 2026-12-15 확인). 코딩 에이전트 비용을 줄이는
// 훅 플러그인: 저장소별로 배운 짧은 사실(micro-skills)을 세션 시작에 넣고, 저장소 세션이 쓰지 않는 도구를
// 빼며(명령 하나로 되돌림), 실패 루프에 갇힌 턴을 돌려세운다. hooks.json이 SessionStart·UserPromptSubmit·
// PostToolUse·PostToolUseFailure·Stop·SessionEnd 여섯에 te-hook을 건다. 런타임은 Python 3.10+ 표준
// 라이브러리뿐(TE_PYTHON으로 지정)이고, 배운 내용은 ~/.tokeneconomizer에 쌓인다(제거해도 남음). 기본 설정에서
// 루프 감시의 판정·리다이렉트가 사용자의 에이전트 CLI(`claude -p`, 기본 haiku)로 모델을 부르며 그 비용은
// 사용자 구독·키에 청구된다(loopguard=off로 끔). 상류는 로컬 clone을 마켓으로 안내하지만, 플러그인 사본의
// lib 심볼릭 링크가 Windows에서 깨져도 te_bootstrap.py가 Claude 마켓 체크아웃
// (~/.claude/plugins/marketplaces/tokeneconomizer)에서 패키지를 찾는다 — GitHub 마켓으로 저장소 범위
// 설치 후 `status`가 동작함을 실측했다(2026-12-15, Windows). Codex·Copilot CLI는 상류가 로컬 clone만
// 안내하고 GitHub 마켓 경로를 실측하지 못했고, Antigravity는 build_plugin.py 번들, OpenCode는 심볼릭
// 링크가 필요해 배선하지 않는다. 모두 note가 알린다.
export default defineRecipe({
  id: 'plugin.microsoft-tokeneconomizer', category: 'plugin', label: 'TokenEconomizer', group: '__token',
  note: 'item.plugin.microsoft-tokeneconomizer.note',
  verified: '2026-12-15',
  ...marketplacePlugin({
    claude: { marketplace: 'microsoft/TokenEconomizer', id: 'tokeneconomizer@tokeneconomizer' },
  }),
  reasons: {
    codex: 'item.unsupported.unmeasuredUpstream',
    copilot: 'item.unsupported.unmeasuredUpstream',
    antigravity: 'item.unsupported.unmeasuredUpstream',
    opencode: 'item.unsupported.unmeasuredUpstream',
    vscode: 'item.unsupported.vscodePlugin',
  },
})
