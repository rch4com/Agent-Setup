import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Sleepy-Story-Studio.zip(스킬 이름 sleepy-story-studio, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 아이용 잠자리 동화 영상을 만든다. setup.sh(bash 전용 — Windows는 Git Bash)가 pip 패키지,
// ffmpeg·Node(brew/winget/apt), Kokoro 목소리 모델(약 330MB), playwright-core의 headless
// Chromium을 깔고, 배경음악용 MoneyMasteryHub/Music-Studio-for-Claude를
// ~/.sleepy-story-studio에 clone해 그 setup.sh(약 350MB)까지 돌린다.
export default defineRecipe({
  id: 'skill.moneymasteryhub-sleepy-story', category: 'skill', label: 'Sleepy Story Studio', group: '__motion',
  note: 'item.skill.moneymasteryhub-sleepy-story.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Sleepy-Story-Studio.zip', skill: 'sleepy-story-studio' }),
})
