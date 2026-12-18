import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Heist-Dark-History-Studio.zip(스킬 이름 heist-dark-history-studio, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 실화 범죄·강도 다큐를 공공 기록 영상·사건 보드·설계도로 만든다. setup.sh/setup.ps1
// (Python 3.10+·skia-python·faster-whisper, 무료 목소리는 kokoro-onnx)은 스킬이 처음 쓸 때 돌린다. 약 11MB.
export default defineRecipe({
  id: 'skill.moneymasteryhub-heist-dark-history', category: 'skill', label: 'Heist & Dark History', group: '__motion',
  note: 'item.skill.moneymasteryhub-heist-dark-history.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Heist-Dark-History-Studio.zip', skill: 'heist-dark-history-studio' }),
})
