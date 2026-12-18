import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// wheresryan22/anatomy(MIT, 1482e84 — 2026-12-10 확인). 저장소 루트가 스킬 하나라(skills --list로
// anatomy 하나 확인) 예제 8종·PDF·kit을 포함해 약 27MB를 공유 스킬로 복사한다. 훅·플러그인 매니페스트
// 없음(agents/openai.yaml은 Codex 표시용 메타데이터뿐). kit과 scripts/는 Node 20.10+ 표준 라이브러리만
// 쓰고, capture·drive·lines·print 검사는 Chrome·Chromium을 띄운다(CHROME_PATH) — 둘 다 깔지 않고
// note가 알린다. React 경로와 일부 테스트는 react·typescript·esbuild를 사용자 프로젝트에서 찾는다.
// scripts/publish.mjs는 사용자가 요청할 때만 커뮤니티 갤러리(wheresryan22/anatomy-community)로
// git push·gh pr create를 하며, --submit 없이는 명령만 출력한다.
export default defineRecipe({
  id: 'skill.wheresryan22-anatomy', category: 'skill', label: 'Anatomy', group: '__style',
  note: 'item.skill.wheresryan22-anatomy.note',
  verified: '2026-12-10',
  ...skillsAdd({ source: 'https://github.com/wheresryan22/anatomy', skill: 'anatomy' }),
})
