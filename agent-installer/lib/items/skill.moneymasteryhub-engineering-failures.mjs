import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Engineering-Failures-Studio.zip(스킬 이름 engineering-failures-video, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 공식 조사 보고서 기반 약 10분짜리 공학 사고 다큐를 만든다. zip은 스튜디오 폴더(CLAUDE.md·
// SETUP.md·episodes/)째이고 스킬은 그 안 .claude/skills/engineering-failures-video다 — 스킬만
// 받고 스튜디오 폴더 파일은 남긴다. scripts/setup.py가 프로젝트마다 HyperFrames+GSAP을
// .toolchain에 npm으로 깔고, Python 3·Node·ffmpeg·faster-whisper는 scripts/check.py가 점검한다.
export default defineRecipe({
  id: 'skill.moneymasteryhub-engineering-failures', category: 'skill', label: 'Engineering Failures', group: '__motion',
  note: 'item.skill.moneymasteryhub-engineering-failures.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Engineering-Failures-Studio.zip', skill: 'engineering-failures-video' }),
})
