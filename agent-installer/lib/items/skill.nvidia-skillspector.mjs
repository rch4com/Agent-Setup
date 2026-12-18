import { defineRecipe } from '../recipe.mjs'
import { skillsAdd, uvToolApp, withApp } from '../recipe-helpers.mjs'
// NVIDIA/SkillSpector(Apache-2.0, 커밋 293a049, 2.13.7). 에이전트 스킬의 악성·취약 패턴을 찾는 파이썬
// 스캐너. 스킬은 skills/skill-inspector 하나(skills --list로 확인, 2026-11-29)이고 SKILL.md뿐이며,
// skillspector CLI의 정적 스캔에 소스 검토를 더해 판정한다. CLI가 없으면 스킬이 수동 검토로 내려가므로
// 함께 깐다. PyPI 판은 provenance가 없어 상류 README의 빠른 설치대로 git에서 받고, requires-python은
// >=3.12,<3.16이지만 yara-python 휠이 3.12·3.13뿐이라 3.13으로 고정한다(설치 약 220MB, Windows에서 설치·
// 스캔 실측). 스킬은 --no-llm을 쓰지만 SC4는 그때도 패키지 이름·버전을 OSV.dev로 보낸다. CLI 기본값은
// LLM 분석이라 파일 내용이 공급자로 나간다. Windows에서는 --output이 막혀 있고 WDAC가 네이티브 모듈을
// 막을 수 있다. 훅·Claude 플러그인 매니페스트 없음. [mcp] 추가 의존성, Docker 이미지, .opencode/와
// extensions/(Pi) 확장, contrib/batch_scan은 넣지 않는다. 제거는 스킬만 지운다(withApp).
export default defineRecipe({
  id: 'skill.nvidia-skillspector', category: 'skill', label: 'SkillSpector', group: '__service',
  note: 'item.skill.nvidia-skillspector.note',
  verified: '2026-11-29',
  ...withApp(
    skillsAdd({ source: 'https://github.com/NVIDIA/SkillSpector', skill: 'skill-inspector' }),
    uvToolApp({ bin: 'skillspector', pkg: 'skillspector @ git+https://github.com/NVIDIA/SkillSpector', python: '3.13' }),
  ),
})
