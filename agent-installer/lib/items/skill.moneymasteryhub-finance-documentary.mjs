import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Finance-Documentary-Studio.zip(스킬 이름 finance-documentary-studio, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 기업 흥망·사기·폭락을 다루는 금융 다큐와 세로 쇼츠를 만든다. setup.sh는 ~/.finance-studio/venv
// (Python 3.10~3.13)에, setup.ps1은 시스템 Python에 패키지를 깐다. scripts/footage.py는
// PEXELS_API_KEY가 있을 때만 Pexels를 쓴다. 약 17MB.
export default defineRecipe({
  id: 'skill.moneymasteryhub-finance-documentary', category: 'skill', label: 'Finance Documentary', group: '__motion',
  note: 'item.skill.moneymasteryhub-finance-documentary.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Finance-Documentary-Studio.zip', skill: 'finance-documentary-studio' }),
})
