import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// asleworks/innerview(6164da4 — 2026-12-15 확인). 작업 전에 사용자를 인터뷰해 목적·전제·취향과 완료
// 기준을 꺼내는 한국어 스킬 하나(skills/innerview/SKILL.md뿐, 약 12KB). 스크립트·훅·API 키·네트워크
// 없음. 상류에 LICENSE가 없지만, 설치기는 사본을 싣지 않고 설치 시점에 상류에서 받기만 하므로
// 재배포가 아니라는 사용자 판단(2026-12-03, free-claude-video-skills)을 따른다 — note가 알린다.
export default defineRecipe({
  id: 'skill.asleworks-innerview', category: 'skill', label: 'innerview', group: '__flow',
  note: 'item.skill.asleworks-innerview.note',
  verified: '2026-12-15',
  ...skillsAdd({ source: 'https://github.com/asleworks/innerview', skill: 'innerview' }),
})
