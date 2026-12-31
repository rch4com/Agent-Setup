import { rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { repoPathStrict } from '../context.mjs'
import { ensureGitignoreEntries, removeGitignoreEntries } from '../gitignore.mjs'
import { LocalizedError } from '../i18n/index.mjs'
import { SHARED, defineRecipe } from '../recipe.mjs'
import { claudeAdapterStep } from '../recipe-helpers.mjs'

// toyxyz/Anime-Character-AI-Guide(코드 MIT, 가이드·프리셋·메시 CC BY 4.0, 22ed72c — 2026-12-31 확인).
// 참고 그림에 3D 애니 얼굴·몸을 맞추는 도구 Face Lab과 모델링 가이드다. SKILL.md도 플러그인도 없고,
// 상류 안내는 "clone한 폴더를 에이전트로 열어 AGENTS.md를 읽혀라"뿐이라 skillsAdd로는 깔리지 않는다.
// 그래서 공유 스킬 폴더에 통째로 clone하고(작업 파일 171MB + .git 100MB) AGENTS.md를 가리키는
// SKILL.md만 더해 모든 CLI가 스킬로 보게 한다. 문서와 스크립트가 서로 상대 경로로 부르고 예제 메시를
// 쓰므로 일부만 받지 않는다. 크기 때문에 .gitignore에 넣는다. 스크립트는 Node.js 20+ 내장 모듈만 쓰고
// 훅·API 키·외부 네트워크 없음. 옷·머리·소품은 에이전트가 모델링 프로그램(Blender 등)으로 만들어야
// 하며, 그 프로그램은 설치하지 않는다. 결과물에 상류 메시가 들어가면 배포할 때 출처를 적어야 한다.
const DIR = '.agents/skills/anime-character-ai-guide'
const SKILL = `---
name: anime-character-ai-guide
description: "Model a 3D anime character, or fit an anime face and body mesh, from front, side and back reference drawings with toyxyz's modelling guide and the Face Lab toolkit. Use for anime character modelling, face fitting, topology, hair, clothing and accessories."
---

Read [AGENTS.md](AGENTS.md) in this folder and follow it. Its paths and commands start from this folder.

One change: write every result to a fresh folder in the user's project, outside this skill folder. The scripts accept an absolute output path. Updating or removing this skill needs the folder unchanged. Tell the user to keep private references and generated work out of version control.
`

const dirOf = (root) => repoPathStrict(root, DIR)
const guard = { describe: `check ${DIR} stays inside the repository`, fn: ({ root }) => { dirOf(root) } }
const writeSkill = {
  describe: `write ${DIR}/SKILL.md pointing to the upstream AGENTS.md`,
  fn: ({ root }) => writeFileSync(join(dirOf(root), 'SKILL.md'), SKILL),
}

export default defineRecipe({
  id: 'skill.toyxyz-anime-character-ai-guide', category: 'skill', label: 'Anime Character Guide', group: '__style',
  note: 'item.skill.toyxyz-anime-character-ai-guide.note',
  verified: '2026-12-31',
  recipes: {
    [SHARED]: {
      project: {
        install: [
          guard,
          ['git', 'clone', '--single-branch', '--depth', '1', 'https://github.com/toyxyz/Anime-Character-AI-Guide.git', DIR],
          writeSkill,
          { describe: `add ${DIR} to .gitignore`, fn: ({ root }) => ensureGitignoreEntries(root, [DIR]) },
          claudeAdapterStep,
        ],
        update: [guard, ['git', '-C', DIR, 'pull', '--ff-only'], writeSkill],
        uninstall: [{
          // 상류 지침은 결과를 clone 안(work/)에 쓰라고 한다 — 사용자의 작업물을 함께 지우지 않는다.
          describe: `remove ${DIR} and its .gitignore entry (stops if it holds files you added or changed)`,
          fn: async ({ root, exec }) => {
            const dir = dirOf(root)
            const r = await exec('git', ['-C', DIR, 'status', '--porcelain', '--ignored'], { cwd: root })
            const extra = String(r.output ?? '').split(/\r?\n/).filter((l) => l.trim() && l !== '?? SKILL.md')
            if (!r.ok || extra.length > 0) throw new LocalizedError('error.cloneHasWork', { path: DIR, list: extra.slice(0, 5).join(', ') })
            rmSync(dir, { recursive: true, force: true })
            removeGitignoreEntries(root, [DIR])
          },
        }],
      },
    },
  },
  detect: { [SHARED]: (p) => p.exists(`${DIR}/SKILL.md`) },
})
