import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// alisa0808/vox-director(MIT, 6a85a7c — 2026-12-11 확인). 주제 한 줄을 Vox식 종이 콜라주 해설·광고
// 영상(mp4)으로 만드는 스킬. 저장소 루트가 스킬 하나라(skills --list로 vox-director 하나 확인)
// 쇼케이스 mp4·썸네일을 포함해 약 31MB를 공유 스킬로 복사한다. 훅·플러그인 매니페스트 없음.
// scripts/의 파이썬은 Atlas Cloud API(api.atlascloud.ai, 유료, ATLASCLOUD_API_KEY)로 이미지·영상·
// 음성을 만들고 로컬 ffmpeg·ffprobe로 조립하며, 자막·워터마크에 Pillow, 로컬 키프레임 엔진과
// 립싱크 검사에 numpy를 쓴다 — 키와 Python 3·Pillow·numpy·ffmpeg는 깔지 않고 note가 알린다.
// vox-director.skill(같은 내용의 zip)과 SKILL.zh.md도 함께 복사된다.
export default defineRecipe({
  id: 'skill.alisa0808-vox-director', category: 'skill', label: 'Vox Director', group: '__motion',
  note: 'item.skill.alisa0808-vox-director.note',
  verified: '2026-12-11',
  ...skillsAdd({ source: 'https://github.com/alisa0808/vox-director', skill: 'vox-director' }),
})
