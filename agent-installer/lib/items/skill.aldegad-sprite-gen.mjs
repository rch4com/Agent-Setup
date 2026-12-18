import { defineRecipe } from '../recipe.mjs'
import { skillsAdd } from '../recipe-helpers.mjs'
// aldegad/sprite-gen(Apache-2.0, 42a5a49·4.4.0 — 2026-12-15 확인). 2D 게임 스프라이트·애니메이션 아틀라스,
// 일반 이미지·로고, 이미지→영상 클립, 크로마 제거·팔레트 스왑·엔진 내보내기를 하는 스킬. 저장소 루트가
// 스킬 하나라(skills --list로 sprite-gen 하나 확인) docs(약 48MB)·tests(약 18MB)까지 약 72MB를 공유 스킬로
// 복사한다. 훅·플러그인 매니페스트 없음. 엔진은 Python 3.11+ 패키지이고 SKILL.md가 스킬 폴더의 .venv만
// 쓰라고 하므로(없으면 만든다) 첫 사용 때 사용자 저장소의 .agents/skills/sprite-gen/.venv에 Pillow·NumPy가
// 깔린다 — 상류 .gitignore는 복사되지 않는다. 생성은 사용자 자격 증명을 쓴다: codex(ChatGPT 로그인),
// grok CLI 로그인 또는 XAI_API_KEY, higgsfield CLI, pixel-draw는 claude 로그인 또는 ANTHROPIC_API_KEY,
// openai 공급자는 OPENAI_API_KEY(호출당 과금, 고를 때만). ffmpeg·img2webp·node·rife-ncnn-vulkan(sprite-gen
// rife install이 약 830MB를 받음)은 기능별로 필요하다. 모두 깔지 않고 note가 알린다.
export default defineRecipe({
  id: 'skill.aldegad-sprite-gen', category: 'skill', label: 'sprite-gen', group: '__motion',
  note: 'item.skill.aldegad-sprite-gen.note',
  verified: '2026-12-15',
  ...skillsAdd({ source: 'https://github.com/aldegad/sprite-gen', skill: 'sprite-gen' }),
})
