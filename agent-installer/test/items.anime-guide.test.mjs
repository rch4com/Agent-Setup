import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadItems, makeExec } from '../lib/catalog.mjs'
import { makeTempRepo } from './helpers.mjs'

const DIR = '.agents/skills/anime-character-ai-guide'
const present = { present: ['shared'], targets: ['shared'] }

// clone만 흉내 내고 나머지 git 명령은 실제로 돌린다.
async function installed() {
  const root = makeTempRepo()
  const item = (await loadItems()).find((i) => i.id === 'skill.toyxyz-anime-character-ai-guide')
  const real = makeExec(false)
  const exec = async (cmd, args, opts) => {
    if (args[0] !== 'clone') return real(cmd, args, opts)
    const dir = join(root, DIR)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'AGENTS.md'), 'guide\n')
    writeFileSync(join(dir, '.gitignore'), '/work/\n')
    const git = (...a) => execFileSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...a])
    git('init', '-q')
    git('add', '-A')
    git('commit', '-qm', 'x')
    return { ok: true, output: '' }
  }
  await item.install({ root, exec, state: { targets: ['shared'] } })
  return { root, item, exec, dir: join(root, DIR) }
}

test('anime-character-ai-guide: clone에 SKILL.md를 더하고 .gitignore에 넣으며, 제거하면 둘 다 없앤다', async () => {
  const { root, item, exec, dir } = await installed()
  assert.match(readFileSync(join(dir, 'SKILL.md'), 'utf8'), /^---\nname: anime-character-ai-guide\ndescription: "/)
  assert.ok(existsSync(join(root, '.claude/skills/anime-character-ai-guide/SKILL.md')), 'Claude도 본다')
  assert.ok(readFileSync(join(root, '.gitignore'), 'utf8').includes(DIR))
  await item.uninstall({ root, exec, state: present })
  assert.ok(!existsSync(dir))
  assert.ok(!readFileSync(join(root, '.gitignore'), 'utf8').includes(DIR))
})

test('anime-character-ai-guide: 폴더에 사용자 작업물이 있으면 지우지 않는다', async () => {
  // work/는 상류 .gitignore에 있어 --ignored 없이는 보이지 않는다.
  for (const [file, seen] of [['work/Fit.glb', /work\//], ['FaceFit.obj', /FaceFit\.obj/], ['AGENTS.md', /AGENTS\.md/]]) {
    const { root, item, exec, dir } = await installed()
    mkdirSync(join(dir, 'work'), { recursive: true })
    writeFileSync(join(dir, file), 'mine')
    await assert.rejects(item.uninstall({ root, exec, state: present }), seen)
    assert.equal(readFileSync(join(dir, file), 'utf8'), 'mine')
  }
})
