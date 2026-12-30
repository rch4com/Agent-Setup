import { defineRecipe } from '../recipe.mjs'
import { marketplacePlugin } from '../recipe-helpers.mjs'

// coreyhaines31/marketingskills(MIT, 47035bb·2.14.66 — 2026-12-30 확인). 카피·CRO·SEO·광고·가격·이메일·출시·
// 영업까지 마케팅 스킬 53종을 담은 플러그인 하나다. 상류 README의 마켓 명령을 그대로 쓴다: Claude Code와
// Codex가 같은 저장소·같은 ID다(두 CLI 모두 격리한 설정 폴더에 깔아 스킬 53개를 확인). 마켓 source가 "./"라
// 저장소 전체(tools/의 연동 안내·CLI 포함)를 받는다. hooks.json·.mcp.json 없음. 설명 53개가 늘 문맥에
// 올라간다(claude plugin details 기준 약 5,100토큰). 스크립트는 넷에 있고 npm·pip 의존성이 없다:
// ai-seo·cro·reverse-engineer-marketing은 Node 18+, conversion-tracking은 Python 3. ai-seo와
// reverse-engineer-marketing은 대상 사이트와 공개 자료(Wayback·crt.sh·SEC·GitHub 등)에 접속하고, 키는
// 광고 수집용 SCRAPECREATORS_API_KEY뿐이며 선택이다. tools/clis의 서비스별 CLI는 각 서비스 키를 쓴다. 일부
// 스킬은 후원사 도구를 ◆ Verified Partner로 표시해 언급한다. 다른 CLI에는 상류가 npx skills add를
// 안내하지만, 공유 .agents/skills에 펼치면 image·video·ads처럼 흔한 이름 53개가 다른 스킬과 부딪히기 쉬워
// 배선하지 않는다.
const MARKET = 'coreyhaines31/marketingskills'
const ID = 'marketing-skills@marketingskills'
const WHY = 'item.unsupported.marketingSkillsCopy'

export default defineRecipe({
  id: 'plugin.coreyhaines31-marketingskills', category: 'plugin', label: 'Marketing Skills', group: '__flow',
  note: 'item.plugin.coreyhaines31-marketingskills.note',
  verified: '2026-12-30',
  ...marketplacePlugin({
    claude: { marketplace: MARKET, id: ID },
    codex: { marketplace: MARKET, id: ID },
  }),
  reasons: { opencode: WHY, antigravity: WHY, copilot: WHY, vscode: 'item.unsupported.vscodePlugin' },
})
