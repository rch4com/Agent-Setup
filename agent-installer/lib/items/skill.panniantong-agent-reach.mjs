import { defineRecipe } from '../recipe.mjs'
import { skillsAdd, uvToolApp, withApp } from '../recipe-helpers.mjs'
// Panniantong/Agent-Reach(MIT, 8d9ecc1·릴리스 v1.6.1 — 2026-12-08 확인). Twitter/X·Reddit·YouTube·GitHub·
// Bilibili·小红书 등을 읽기 전용으로 검색·열람하는 agent-reach CLI와 그 사용 스킬(agent_reach/skill, 훅 없음).
// 스킬 본문이 CLI를 부르므로 PATH에 없으면 상류 docs/install.md대로 릴리스 zip을 uv tool로 깐다.
// PyPI의 agent-reach는 남의 패키지라 상류가 쓰지 말라고 한다 — 그래서 PEP 508 URL 형식으로 준다
// (uv tool upgrade는 도구 이름 agent-reach로 기록된 URL을 다시 받는다. 새 릴리스로 올라가는지는 미실측,
// 상류 갱신 명령은 agent-reach update). 상류 `agent-reach setup`은 돌리지 않는다: 기본 채널(web·github·
// v2ex·youtube·bilibili) 도구를 깔고 스킬을 ~/.agents/skills와 각 AI 전역 폴더에 링크해 저장소 밖을
// 고치기 때문이다 — 채널 추가·로그인은 스킬이 필요할 때 안내한다. CLI는 GitHub 릴리스 API로 새 버전을
// 확인한다. 제거는 스킬만 지운다(withApp). 모두 note가 알린다.
export default defineRecipe({
  id: 'skill.panniantong-agent-reach', category: 'skill', label: 'Agent Reach', group: '__service',
  note: 'item.skill.panniantong-agent-reach.note',
  verified: '2026-12-08',
  ...withApp(
    skillsAdd({ source: 'https://github.com/Panniantong/Agent-Reach', skill: 'agent-reach' }),
    uvToolApp({ bin: 'agent-reach', pkg: 'agent-reach @ https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip' }),
  ),
})
