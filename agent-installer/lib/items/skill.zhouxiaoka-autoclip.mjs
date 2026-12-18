import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// zhouxiaoka/autoclip(MIT, 9649757 — 2026-12-08 확인)의 skills/autoclip 하나(SKILL.md+references, 훅 없음).
// 링크·로컬 장영상을 플랫폼별 숏폼·표지·게시 문안·ZIP 게시 묶음으로 만드는 순서를 가르친다. 실제 작업은
// AutoClip MCP(mcp.zhouxiaoka-autoclip)나 CLI가 하며 이 스킬만으로는 영상이 나오지 않는다. 같은 저장소의
// template-cloner(참고 영상을 템플릿으로 역설계)와 product-board(관리자용 커뮤니티 보드)는 넣지 않는다.
export default defineRecipe({
  id: 'skill.zhouxiaoka-autoclip', category: 'skill', label: 'AutoClip', group: '__motion',
  note: 'item.skill.zhouxiaoka-autoclip.note',
  verified: '2026-12-08',
  ...skillsAdd({ source: 'https://github.com/zhouxiaoka/autoclip', skill: 'autoclip' }),
})
