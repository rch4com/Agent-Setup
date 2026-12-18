import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Complete-History-Studio.zip(스킬 이름 complete-history-studio, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 명화·양피지 지도·수묵화풍 역사 다큐를 만든다. setup.sh/setup.ps1(Python 3.10+·skia-python·
// scipy·faster-whisper, 선택으로 rembg·onnxruntime, 무료 목소리는 kokoro-onnx)은 스킬이 처음
// 쓸 때 돌린다. 폰트·지도 데이터가 동봉돼 약 29MB다.
export default defineRecipe({
  id: 'skill.moneymasteryhub-complete-history', category: 'skill', label: 'Complete History', group: '__motion',
  note: 'item.skill.moneymasteryhub-complete-history.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Complete-History-Studio.zip', skill: 'complete-history-studio' }),
})
