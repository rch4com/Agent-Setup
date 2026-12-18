import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Footage-Editor.zip(스킬 이름 claude-footage-editor, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 직접 찍은 영상의 침묵·군말을 자르고 자막·줌·음악을 넣거나 쇼츠로 자른다.
// setup.sh/setup.ps1(Python 3.10+·opencv·faster-whisper·imageio-ffmpeg)은 스킬이 처음 쓸 때 돌린다.
export default defineRecipe({
  id: 'skill.moneymasteryhub-footage-editor', category: 'skill', label: 'Footage Editor', group: '__edit',
  note: 'item.skill.moneymasteryhub-footage-editor.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Footage-Editor.zip', skill: 'claude-footage-editor' }),
})
