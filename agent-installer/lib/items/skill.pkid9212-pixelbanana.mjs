import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// pkid9212/pixelbanana-skills(MIT, acab821 — 2026-12-11 확인). 스킬 둘(pixelbanana, pixelbanana-anim
// — skills --list로 확인)이 저장소 루트에 형제 폴더로 있고, anim은 ../pixelbanana/lab의 도구를
// 불러 쓰므로(PIXELBANANA_LAB로 바꿀 수 있음) 둘을 함께 넣는다(*, 약 300KB). 훅·매니페스트 없음.
// 생성은 API가 아니라 Claude in Chrome으로 사용자의 Gemini 웹(gemini.google.com, 로그인 필요)을
// 조작하고 다운로드 폴더에서 이미지를 가져오므로 Claude Code + 확장 연결이 전제다. 파이썬 도구는
// Python 3.11+와 numpy·pillow·scipy(lab/requirements.txt, 스킬이 물어보고 pip 설치)가 필요하다 —
// 모두 깔지 않고 note가 알린다. 실행 결과는 스킬 폴더의 lab/Test/에 쓰이는데(PIXELBANANA_WORK로
// 바꿈) 상류 .gitignore는 복사되지 않아 사용자 저장소에 추적 안 된 파일로 보인다 — note가 알린다.
export default defineRecipe({
  id: 'skill.pkid9212-pixelbanana', category: 'skill', label: 'pixelbanana', group: '__motion',
  note: 'item.skill.pkid9212-pixelbanana.note',
  verified: '2026-12-11',
  ...skillsAdd({ source: 'https://github.com/pkid9212/pixelbanana-skills', skill: '*', anchor: 'pixelbanana' }),
})
