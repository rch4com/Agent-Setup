import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Orbit-Space-Video-Skill.zip(스킬 이름 orbit-space-videos, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// "What Would Kill You First On ___" 우주 해설 영상을 NASA 이미지로 만든다. setup.sh/setup.ps1이
// Node 18+ 위에 playwright 1.48.2와 Chromium, Python 3.10+ 패키지(faster-whisper 등)를 깐다.
export default defineRecipe({
  id: 'skill.moneymasteryhub-orbit-space', category: 'skill', label: 'Orbit (Space)', group: '__motion',
  note: 'item.skill.moneymasteryhub-orbit-space.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Orbit-Space-Video-Skill.zip', skill: 'orbit-space-videos' }),
})
