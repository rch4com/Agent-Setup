import { defineRecipe } from '../recipe.mjs'
import { mcpServer } from '../recipe-helpers.mjs'
// zhouxiaoka/autoclip(MIT, 9649757 — 2026-12-08 확인)의 공식 MCP 서버. 상류 docs/MCP.ko.md의 등록 계약
// 그대로다: uvx autoclip-mcp (stdio, PyPI autoclip-mcp 1.7.0, Python 3.11+, 휠 약 28MB에 의존성 29개).
// PATH에 uv와 ffmpeg가 필요하고 이 도구는 둘 다 설치하지 않는다. 첫 uvx 기동은 수십 초 걸린다(상류
// .mcp.json은 startup_timeout_sec 120을 준다) — Codex 기본 시작 제한에 걸리면 다시 띄우면 된다.
// 모델 키는 데스크톱 앱 저장값이나 AUTOCLIP_API_KEY를 쓰고(분할 워크플로는 키 없이), Ollama·LM Studio와
// 로컬 Whisper로 오프라인도 된다. 텔레메트리(PostHog)·Sentry는 AUTOCLIP_POSTHOG_KEY·SENTRY_DSN이 있을 때만
// 보내는데 PyPI 휠에는 키가 없다(데스크톱 앱 런처가 주입). 상류 Claude·Codex 플러그인은 쓰지 않는다 —
// 스킬은 skill.zhouxiaoka-autoclip이 따로 넣는다. 모두 note가 알린다.
export default defineRecipe({
  id: 'mcp.zhouxiaoka-autoclip', category: 'mcp', label: 'AutoClip MCP', group: '__motion',
  note: 'item.mcp.zhouxiaoka-autoclip.note',
  verified: '2026-12-08',
  ...mcpServer({ name: 'autoclip', server: { kind: 'stdio', command: 'uvx', args: ['autoclip-mcp'] } }),
})
