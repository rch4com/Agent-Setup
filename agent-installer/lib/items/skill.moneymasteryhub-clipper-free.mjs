import { defineRecipe } from '../recipe.mjs'
import { zipSkillAdd } from '../recipe-helpers.mjs'
// MoneyMasteryHub/free-claude-video-skills의 Clipper-Free.zip(스킬 이름 clipper, 2026-12-03 확인).
// 저장소에 LICENSE가 없고 README가 자기 영상 제작(수익화 포함)은 허용하되 스킬 재업로드·
// 판매는 금지한다 — 설치기는 상류 zip을 그때그때 받기만 하고 사본을 담지 않는다.
// 상류 SKILL.md는 description에 따옴표가 없어 skills CLI가 건너뛰므로 zipSkillAdd가 감싼다.
// 게임 방송 VOD를 세로 클립으로 자른다. setup.sh/setup.ps1(Python 3.10+·numpy·opencv·
// yt-dlp·onnxruntime·faster-whisper·imageio-ffmpeg)은 스킬이 처음 쓸 때 돌린다. 웃음·비명
// 감지용 YAMNet 모델(Apache-2.0)이 동봉돼 약 18MB다.
export default defineRecipe({
  id: 'skill.moneymasteryhub-clipper-free', category: 'skill', label: 'Clipper Free', group: '__edit',
  note: 'item.skill.moneymasteryhub-clipper-free.note',
  verified: '2026-12-03',
  ...zipSkillAdd({ url: 'https://github.com/MoneyMasteryHub/free-claude-video-skills/raw/main/downloads/Clipper-Free.zip', skill: 'clipper' }),
})
