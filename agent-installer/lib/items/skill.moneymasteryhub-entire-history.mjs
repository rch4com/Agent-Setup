import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Entire-History-Studio.zip(스킬 이름 entire-history-studio, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 카툰풍 "The ENTIRE History of X" 다큐를 만든다. setup.sh(bash 전용 — Windows는 Git Bash)가
// pip 패키지(skia-python·faster-whisper·kokoro-onnx·opencv)를 깔고 Kokoro 목소리 모델과 NASA
// Blue Marble(약 60MB)을 ~/.entire-history-studio에 받는다. ffmpeg는 깔지 않는다. 약 22MB.
export default defineRecipe({
  id: 'skill.moneymasteryhub-entire-history', category: 'skill', label: 'Entire History', group: '__motion',
  note: 'item.skill.moneymasteryhub-entire-history.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Entire-History-Studio.zip', skill: 'entire-history-studio' }),
})
