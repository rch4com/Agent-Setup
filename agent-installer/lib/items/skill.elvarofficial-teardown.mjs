import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// elvarofficial/teardown(MIT, a91262a — 2026-12-27 확인). 저장소 루트가 스킬 하나라(skills --list로
// teardown 하나 확인) 예제 기계 3종·효과음(CC0)·docs GIF를 포함해 약 16MB를 공유 스킬로 복사한다.
// 훅·플러그인 매니페스트·API 키·네트워크 호출 없음. 첫 사용 전에 스킬 폴더에서 npm install(three·
// esbuild·playwright·글꼴)과 `npx playwright install chromium`이 필요하고, 영상은 ffmpeg·ffprobe,
// 소리는 Python 3(표준 라이브러리만)을 쓴다 — 모두 깔지 않고 note가 알린다. 상류 .gitignore가 같이
// 복사돼 스킬 폴더의 node_modules는 커밋되지 않지만, skills add를 다시 돌리면 폴더째 바뀌어 지워진다(실측).
// 결과는 실행한 폴더의 teardown-out/에 쓴다.
export default defineRecipe({
  id: 'skill.elvarofficial-teardown', category: 'skill', label: 'Teardown', group: '__style',
  note: 'item.skill.elvarofficial-teardown.note',
  verified: '2026-12-27',
  ...skillsAdd({ source: 'https://github.com/elvarofficial/teardown', skill: 'teardown' }),
})
