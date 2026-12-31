import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadItems } from '../lib/catalog.mjs'
import { assertExclusive } from '../lib/engine.mjs'
import { createT, toText } from '../lib/i18n/index.mjs'
import { GROUP_ORDER } from '../lib/tui/rows.mjs'
import { LABEL_WIDTH, width } from '../lib/tui/render.mjs'
import { categoryLabel } from '../lib/design-md/flow.mjs'
import EN from '../lib/i18n/catalog/en.mjs'
import { makeTempRepo } from './helpers.mjs'

const both = async () => [...await loadItems(), ...await loadItems({ scope: 'user' })]

test('loadItems: project 71개, user 55개를 id순으로', async () => {
  const project = await loadItems()
  assert.equal(project.length, 121)
  const ids = project.map((i) => i.id)
  assert.deepEqual(ids, [...ids].sort())
  for (const id of [
    'config.gitmessage.en', 'config.gitmessage.ko', 'mcp.nanonets-graft', 'mcp.graphify-labs-graphify', 'mcp.headroomlabs-ai-headroom',
    'mcp.notion', 'mcp.supabase', 'mcp.vercel', 'plugin.akitaonrails-ai-memory', 'plugin.alexgreensh-anidoodle', 'plugin.coreyhaines31-marketingskills', 'plugin.hkuds-cli-anything', 'plugin.affaan-m-ecc', 'plugin.heygen-com-hyperframes',
    'plugin.pbakaus-impeccable', 'plugin.mattpocock-skills', 'plugin.dietrichgebert-ponytail', 'plugin.obra-superpowers', 'plugin.egonex-ai-understand-anything',
    'skill.vercel-labs-agent-browser', 'skill.vercel-labs-agent-desktop', 'skill.mromidev-animated-shorts', 'skill.iart-ai-iart-motion', 'skill.jakeschincariol-instagram-agent', 'skill.jdhruv14-line-art-animation', 'skill.lottiefiles-motion-design', 'skill.jakeschincariol-youtube-agent', 'skill.rch4com-agent-handoff-manager', 'skill.tt-a1i-archify', 'skill.juliusbrussee-caveman', 'skill.cathrynlavery-diagram-design', 'skill.citrolabs-ego-lite', 'skill.anthropics-eli5', 'skill.vercel-labs-find-skills',
    'skill.graphify-labs-graphify', 'skill.opengsd-gsd', 'skill.garrytan-gstack', 'skill.nutlope-hallmark', 'skill.anthropics-html-plan', 'skill.ayghri-i-have-adhd', 'skill.epoko77-ai-im-not-ai', 'skill.pbakaus-impeccable', 'skill.multica-ai-karpathy',
    'skill.mattpocock-skills', 'skill.anthropics-mcp-builder', 'skill.iofficeai-officecli', 'skill.nidhinjs-prompt-master', 'skill.remotion-dev-remotion', 'skill.kstost-script-to-motion', 'skill.usestrix-strix', 'skill.kurbaitaev-ghost-editor', 'skill.kajisho5-ffmpeg-skill', 'skill.agricidaniel-claude-shorts', 'plugin.anthropics-claude-code-setup', 'skill.googlechrome-modern-web-guidance',
    'skill.obra-superpowers', 'skill.leonxlnx-taste', 'skill.ibelick-extract-taste', 'skill.nexu-io-opengame', 'skill.panniantong-agent-reach', 'skill.heydamir-unslop', 'skill.xikhar-pixelcore', 'skill.generalizingai-animated-documentary', 'skill.backnotprop-pstack', 'skill.meta-astryx', 'skill.robonuggets-be-ambitious', 'skill.google-labs-code-stitch-skills', 'skill.browser-use-video-use', 'skill.leeandev-stop-slop-ko', 'skill.nvidia-skillevaluator', 'skill.nvidia-skillspector', 'skill.erkamyaman-rust-anything', 'skill.adithya-s-k-manim', 'mcp.ahujasid-blender', 'mcp.wrong-nebula-sculta', 'mcp.zhouxiaoka-autoclip', 'skill.zhouxiaoka-autoclip', 'skill.jakeschincariol-linkedin-agent', 'skill.kylezantos-design-motion-principles', 'skill.juneyaooo-rea-video', 'skill.hypit-ai-hypit', 'skill.jmanico-grim-prompter', 'mcp.had0yun-cozyclay', 'skill.xikhar-papercraft', 'skill.nyxera0x-blueprint', 'skill.alibaba-open-code-review', 'skill.moh4696-inkworks', 'plugin.msitarzewski-agency-agents', 'skill.danielwh2-sprite-stacking', 'skill.motionsites-ai-motionsites', 'skill.cloudflare-security-audit', 'skill.leonxlnx-earshot', 'skill.mromidev-blender-skills', 'skill.cth9191-animate', 'skill.buildwithhanif-claude-animation', 'skill.phantomtonyt-data-story-charts', 'skill.phantomtonyt-system-diagram-animation', 'skill.el4cteo-fast-anything', 'skill.moneymasteryhub-clipper-free', 'skill.moneymasteryhub-complete-history', 'skill.moneymasteryhub-engineering-failures', 'skill.moneymasteryhub-entire-history', 'skill.moneymasteryhub-finance-documentary', 'skill.moneymasteryhub-footage-editor', 'skill.moneymasteryhub-heist-dark-history', 'skill.moneymasteryhub-orbit-space', 'skill.moneymasteryhub-sleepy-story', 'skill.haydenschmitty-floorplan', 'plugin.phuryn-pm-skills', 'plugin.earthtojake-text-to-cad', 'skill.wheresryan22-anatomy', 'skill.elvarofficial-teardown', 'skill.andrewtdiz-anime-pilot', 'skill.toyxyz-anime-character-ai-guide', 'skill.fournarin-claymation', 'skill.alisa0808-vox-director', 'skill.pkid9212-pixelbanana', 'plugin.google-gemini-demolab', 'skill.asleworks-innerview', 'plugin.microsoft-tokeneconomizer', 'skill.aldegad-sprite-gen',
  ]) assert.ok(ids.includes(id), id)
  // 전역 판은 같은 항목의 다른 범위로 합쳐졌다.
  for (const id of ['global.ponytail', 'global.superpowers', 'mcp.ai-memory']) assert.ok(!ids.includes(id), id)
  assert.ok(project.every((i) => i.scope === 'project'))

  const user = await loadItems({ scope: 'user' })
  assert.equal(user.length, 99)
  const uids = user.map((i) => i.id)
  // 파일을 직접 쓰는 항목·저장소 전용 설치기·전역 제거를 추적 못 하는 스킬 묶음은 전역에 없다.
  for (const id of ['skill.opengsd-gsd', 'skill.garrytan-gstack', 'skill.obra-superpowers', 'skill.backnotprop-pstack', 'skill.google-labs-code-stitch-skills', 'skill.mattpocock-skills', 'skill.usestrix-strix', 'skill.epoko77-ai-im-not-ai', 'skill.leeandev-stop-slop-ko', 'skill.adithya-s-k-manim', 'skill.jakeschincariol-linkedin-agent', 'skill.jmanico-grim-prompter', 'skill.leonxlnx-earshot', 'skill.mromidev-blender-skills', 'skill.pkid9212-pixelbanana', 'skill.toyxyz-anime-character-ai-guide', 'config.gitmessage.ko', 'config.gitmessage.en']) {
    assert.ok(!uids.includes(id), `${id}는 전역에 없다`)
  }
  assert.ok(user.every((i) => i.scope === 'user'))
  // 전역 전용 항목(상류 설치기가 머신 전역만 고친다)은 저장소 목록에 없다.
  for (const id of ['plugin.ranxianglei-billion-context', 'plugin.thedotmack-claude-mem']) {
    assert.ok(uids.includes(id) && !ids.includes(id), `${id}는 전역에만 있다`)
  }
})

// 이름 규칙: 파일명 = id = <category>.<owner>-<name>. owner는 상류 GitHub 소유자(소문자)라
// 이름이 같은 다른 제작자의 항목이 와도 id가 겹치지 않는다. 이 저장소 자체 항목(config.*)은 예외.
test('항목 파일명은 id와 같고, 상류 GitHub 소유자로 시작한다', async () => {
  const dir = new URL('../lib/items/', import.meta.url)
  for (const item of await both()) {
    const file = `${item.id}.mjs`
    assert.ok(existsSync(new URL(file, dir)), `${item.id}: 파일명이 id와 다르다`)
    if (item.category === 'config') continue
    const name = item.id.slice(item.category.length + 1)
    const owners = [...readFileSync(new URL(file, dir), 'utf8').matchAll(/github\.com\/([A-Za-z0-9_.-]+)\//g)].map((m) => m[1].toLowerCase())
    if (owners.length) assert.ok(owners.some((o) => name.startsWith(o)), `${item.id}: 소유자(${[...new Set(owners)].join(', ')})로 시작하지 않는다`)
  }
})

// 같은 상류를 플러그인과 공유 스킬 양쪽으로 넣으면 같은 스킬이 두 경로에서
// 잡혀 중복 등록된다. 배타 키가 풀리면 TUI가 형제를 자동으로 끄지 않고
// --set도 둘을 함께 받아 조용히 그 상태를 만든다.
test('같은 상류의 플러그인 판과 스킬 판은 배타다', async () => {
  const items = await loadItems()
  const pick = (id) => items.find((i) => i.id === id)
  for (const [pluginId, skillId, key] of [
    ['plugin.obra-superpowers', 'skill.obra-superpowers', 'superpowers'],
    ['plugin.mattpocock-skills', 'skill.mattpocock-skills', 'mattpocock'],
    ['plugin.pbakaus-impeccable', 'skill.pbakaus-impeccable', 'impeccable'],
    // 플러그인 판은 아니지만 같은 .agents/skills/unslop 이름을 두고 다툰다.
    ['skill.backnotprop-pstack', 'skill.heydamir-unslop', 'unslop'],
  ]) {
    assert.equal(pick(pluginId).exclusive, key, `${pluginId}: 배타 키가 없다`)
    assert.equal(pick(skillId).exclusive, key, `${skillId}: 배타 키가 없다`)
    assert.throws(
      () => assertExclusive(items, new Set([pluginId, skillId])),
      /exclusiveItems|한 자리|same slot/,
      `${key}: 둘을 함께 골라도 거절하지 않는다`,
    )
  }
})

// 그룹은 화면의 소분류 헤더로 나가므로, 오타 하나가 헤더를 raw id(`__tokne`)로
// 찍는다. 표시 순서를 정하는 GROUP_ORDER와 실제 값이 갈리는 것도 여기서 잡는다.
test('모든 항목의 성격 그룹은 GROUP_ORDER에 있고 번역 키가 있다', async () => {
  const t = createT('en')
  for (const item of await both()) {
    assert.ok(item.group, `${item.id}: 성격 그룹이 없다`)
    assert.ok(GROUP_ORDER.includes(item.group), `${item.id}: 알 수 없는 그룹 '${item.group}'`)
    assert.notEqual(categoryLabel(t, item.group), item.group, `${item.id}: 그룹 라벨이 번역되지 않는다`)
  }
})

test('모든 항목은 카테고리와 스코프가 유효하다', async () => {
  for (const item of await both()) {
    assert.ok(['plugin', 'mcp', 'skill', 'config'].includes(item.category))
    assert.ok(['project', 'user'].includes(item.scope))
  }
})

// 라벨 자리는 LABEL_WIDTH칸이다 — 넘치면 목록에서 조용히 잘린다. 하필 잘리는
// 자리가 항목을 가르는 꼬리표일 수 있어(…(Englis…) 눈으로만 보면 놓친다.
test('모든 항목의 라벨이 LABEL_WIDTH 안에 든다', async () => {
  for (const item of await loadItems()) {
    assert.ok(width(item.label) <= LABEL_WIDTH, `${item.id}: 라벨 폭 ${width(item.label)} > ${LABEL_WIDTH} — "${item.label}"`)
  }
})

test('항목의 note·postInstall은 카탈로그에 있는 키다', async () => {
  // note를 문자열로 두면 어느 로케일에서도 그 언어로만 나온다.
  const t = createT('en')
  for (const item of await both()) {
    for (const key of [item.note, item.postInstall].filter(Boolean)) {
      assert.ok(Object.hasOwn(EN, key), `${item.id}: 키 '${key}'가 카탈로그에 없다`)
      assert.doesNotThrow(() => t(key))
    }
  }
})

// 상류 지원 현황을 1차 자료로 검증해 사유에 반영했다. 일괄 사유로 되돌아가면
// 상류가 실제로 지원하는 CLI에 거짓 정보가 나간다 — 검증된 판정을 고정한다.
test('검증된 항목은 CLI별로 정확한 미배선 사유를 갖는다', async () => {
  const project = await loadItems()
  const user = await loadItems({ scope: 'user' })
  const why = (items, id, cli) => items.find((i) => i.id === id).unsupported[cli]?.key
  // 범위만 다르면 "범위를 바꾸라"가 사유다.
  assert.equal(why(project, 'plugin.dietrichgebert-ponytail', 'codex'), 'item.unsupported.userOnly')
  assert.equal(why(project, 'plugin.dietrichgebert-ponytail', 'antigravity'), 'item.unsupported.userOnly')
  assert.equal(why(project, 'mcp.notion', 'codex'), 'item.unsupported.userOnly')
  // 상류가 지원하는 CLI는 공유 스킬 판(skill.pbakaus-impeccable)이 맡는다
  assert.equal(why(project, 'plugin.pbakaus-impeccable', 'codex'), 'item.unsupported.impeccableSkill')
  // gstack: 공유 Junction 도달과 재귀 스캔(2026-08-15 실측)
  assert.equal(why(project, 'skill.garrytan-gstack', 'codex'), 'item.unsupported.gstackShared')
  assert.equal(why(project, 'skill.garrytan-gstack', 'antigravity'), 'item.unsupported.upstreamNone')
  assert.equal(why(project, 'skill.opengsd-gsd', 'antigravity'), 'item.unsupported.unmeasuredUpstream')
  // ECC는 OpenCode·Antigravity를 install.sh로만 지원하고 skills/ 284개가 문제다
  assert.equal(why(user, 'plugin.affaan-m-ecc', 'opencode'), 'item.unsupported.eccScale')
  assert.equal(why(user, 'plugin.affaan-m-ecc', 'codex'), undefined, 'Codex는 네이티브 플러그인으로 배선한다')
  assert.equal(why(user, 'plugin.egonex-ai-understand-anything', 'codex'), 'item.unsupported.uaUser')
  assert.equal(why(user, 'plugin.mattpocock-skills', 'opencode'), 'item.unsupported.mattpocockRegistry')
  assert.equal(why(user, 'plugin.mattpocock-skills', 'codex'), undefined)
  // Copilot CLI: 상류가 명령을 안내하는 항목만 배선하고 나머지는 사유를 단다.
  for (const id of ['plugin.dietrichgebert-ponytail', 'plugin.obra-superpowers', 'plugin.mattpocock-skills', 'plugin.egonex-ai-understand-anything']) {
    assert.equal(why(user, id, 'copilot'), undefined, `${id}: Copilot CLI 배선`)
  }
  assert.equal(why(user, 'plugin.affaan-m-ecc', 'copilot'), 'item.unsupported.eccScale')
  assert.equal(why(user, 'plugin.pbakaus-impeccable', 'copilot'), 'item.unsupported.impeccableSkill')
  assert.equal(why(user, 'plugin.hkuds-cli-anything', 'copilot'), 'item.unsupported.cliAnythingCopilot')
  // Copilot CLI의 플러그인·MCP는 전역뿐이다 — 저장소 범위에서는 범위를 바꾸라는 사유가 붙는다.
  assert.equal(why(project, 'plugin.dietrichgebert-ponytail', 'copilot'), 'item.unsupported.userOnly')
  assert.equal(why(project, 'mcp.notion', 'copilot'), 'item.unsupported.userOnly')
  // VS Code에는 플러그인 설치 명령이 없다.
  for (const id of ['plugin.dietrichgebert-ponytail', 'plugin.obra-superpowers', 'plugin.mattpocock-skills', 'plugin.affaan-m-ecc', 'plugin.hkuds-cli-anything']) {
    assert.equal(why(user, id, 'vscode'), 'item.unsupported.vscodePlugin', `${id}: VS Code 사유`)
  }
  assert.equal(why(project, 'skill.opengsd-gsd', 'vscode'), 'item.unsupported.upstreamNone')
})

test('Copilot CLI·VS Code 배선: MCP와 ai-memory 브리지, 직접 설치 플러그인', async () => {
  const project = await loadItems()
  const user = await loadItems({ scope: 'user' })
  const pick = (items, id) => items.find((i) => i.id === id)
  const cmds = (item) => item.steps('install', { targets: item.supports }).filter((s) => s.argv).map((s) => s.argv.join(' '))
  // 모든 MCP 항목은 저장소 범위에서 VS Code, 전역에서 Copilot CLI·VS Code를 지원한다.
  for (const id of ['mcp.ahujasid-blender', 'mcp.had0yun-cozyclay', 'mcp.wrong-nebula-sculta', 'mcp.zhouxiaoka-autoclip', 'mcp.nanonets-graft', 'mcp.graphify-labs-graphify', 'mcp.headroomlabs-ai-headroom', 'mcp.notion', 'mcp.supabase', 'mcp.vercel']) {
    assert.ok(pick(project, id).supports.includes('vscode'), `${id}: 저장소 VS Code`)
    assert.ok(!pick(project, id).supports.includes('copilot'), `${id}: Copilot CLI는 저장소 범위가 없다`)
    for (const cli of ['copilot', 'vscode']) assert.ok(pick(user, id).supports.includes(cli), `${id}: 전역 ${cli}`)
  }
  assert.ok(cmds(pick(user, 'mcp.vercel')).includes('copilot mcp add --transport http vercel https://mcp.vercel.com'))
  // ai-memory: Copilot CLI·VS Code는 플러그인이 아니라 stdio 브리지를 MCP로 건다.
  assert.ok(cmds(pick(user, 'plugin.akitaonrails-ai-memory')).includes('copilot mcp add ai-memory -- ai-memory mcp-bridge --no-session-id'))
  assert.ok(pick(project, 'plugin.akitaonrails-ai-memory').supports.includes('vscode'))
  // Copilot CLI 플러그인: 마켓 등록 뒤 설치, UA는 마켓 없이 하위 경로를 직접 설치한다.
  assert.deepEqual(cmds(pick(user, 'plugin.obra-superpowers')).filter((c) => c.startsWith('copilot')), [
    'copilot plugin marketplace add obra/superpowers-marketplace', 'copilot plugin marketplace update superpowers-marketplace', 'copilot plugin install superpowers@superpowers-marketplace',
  ])
  assert.deepEqual(cmds(pick(user, 'plugin.egonex-ai-understand-anything')).filter((c) => c.startsWith('copilot')), [
    'copilot plugin install Egonex-AI/Understand-Anything:understand-anything-plugin',
  ])
})

test('Ponytail·ai-memory 전역 명령은 상류 안내와 같다', async () => {
  const user = await loadItems({ scope: 'user' })
  const pick = (id) => user.find((i) => i.id === id)
  const cmds = (item) => item.steps('install', { targets: item.supports }).filter((s) => s.argv).map((s) => s.argv.join(' '))
  assert.deepEqual(cmds(pick('plugin.dietrichgebert-ponytail')).filter((c) => c.startsWith('codex')), [
    'codex plugin marketplace add DietrichGebert/ponytail', 'codex plugin marketplace upgrade ponytail', 'codex plugin add ponytail@ponytail',
  ])
  assert.deepEqual(cmds(pick('plugin.akitaonrails-ai-memory')).filter((c) => c.startsWith('codex')), [
    'codex plugin marketplace add akitaonrails/ai-memory', 'codex plugin marketplace upgrade ai-memory', 'codex plugin add ai-memory@ai-memory',
  ])
  assert.ok(cmds(pick('plugin.akitaonrails-ai-memory')).includes('agy mcp add ai-memory -- ai-memory mcp-bridge --no-session-id'))
  assert.ok(pick('plugin.dietrichgebert-ponytail').hooks && pick('plugin.akitaonrails-ai-memory').hooks, 'Codex /hooks 신뢰 안내가 붙어야 한다')
})

test('text-to-cad는 상류 latest 브랜치 마켓에서 깔고 cad가 없을 때만 uv로 깐다', async () => {
  const user = await loadItems({ scope: 'user' })
  const item = user.find((i) => i.id === 'plugin.earthtojake-text-to-cad')
  const steps = item.steps('install', { targets: item.supports })
  const cmds = steps.filter((s) => s.argv).map((s) => s.argv.join(' '))
  assert.deepEqual(item.supports.sort(), ['antigravity', 'claude', 'codex', 'copilot'])
  assert.ok(cmds.includes('claude plugin marketplace add earthtojake/text-to-cad#latest --scope user'))
  assert.ok(cmds.includes('claude plugin install text-to-cad@earthtojake --scope user'))
  assert.ok(cmds.includes('codex plugin marketplace add earthtojake/text-to-cad@latest'))
  assert.ok(cmds.includes('codex plugin add text-to-cad@earthtojake'))
  assert.ok(cmds.includes('copilot plugin marketplace add earthtojake/text-to-cad#latest'))
  assert.ok(cmds.includes('agy plugin install https://github.com/earthtojake/text-to-cad'))
  assert.ok(steps.some((s) => /uv tool install cad \(only if cad is not on PATH\)/.test(s.describe ?? '')))
})

test('unsupported 사유는 구조화 메시지다', async () => {
  const t = createT('en')
  for (const item of await both()) {
    for (const [cli, why] of Object.entries(item.unsupported ?? {})) {
      assert.equal(typeof why, 'object', `${item.id}/${cli}: 사유가 구조체가 아니다`)
      // 화면과 같은 경로(toText)로 렌더한다 — 매개변수를 쓰는 사유도 거짓 실패하지 않는다.
      assert.doesNotThrow(() => toText(t, why), `${item.id}/${cli}: 렌더 실패 ${why.key}`)
    }
  }
})

// 접미사는 scopedLabel이 로케일에 맞춰 붙인다 — 정적 라벨에 수기 접미사가
// 남으면 화면에 'superpowers (plugin) (저장소)'처럼 이중으로 찍힌다.
test('plugin 항목 라벨에 수기 범위 접미사가 없다', async () => {
  const items = await loadItems()
  for (const item of items.filter((i) => i.category === 'plugin')) {
    assert.doesNotMatch(item.label, /\((plugin|global)\)/, `${item.id}: 라벨에 수기 접미사가 남았다`)
  }
})

// gstack 제거가 설치 때 넣은 .gitignore 두 줄을 도로 가져간다.
test('gstack 제거는 자기가 넣은 .gitignore 항목을 걷어낸다', async () => {
  const root = makeTempRepo()
  mkdirSync(join(root, '.claude', 'skills', 'gstack', 'bin'), { recursive: true })
  writeFileSync(join(root, '.gitignore'), '*.log\n.claude/skills/gstack\n.agents/skills/gstack\n')
  const item = (await loadItems()).find((i) => i.id === 'skill.garrytan-gstack')
  await item.uninstall({ root, dryRun: false, exec: async () => ({ ok: false, output: '' }), state: { present: ['claude'], targets: ['claude'] } })
  assert.equal(existsSync(join(root, '.claude', 'skills', 'gstack')), false)
  assert.equal(readFileSync(join(root, '.gitignore'), 'utf8'), '*.log\n')
})

// gstack setup이 실패하면 반쯤 깔린 클론을 지운다 — 남기면 다음 감지가 설치됨으로 읽는다.
test('gstack 설치: setup 실패는 클론을 지우고 실패로 보고한다', async () => {
  const root = makeTempRepo()
  const item = (await loadItems()).find((i) => i.id === 'skill.garrytan-gstack')
  const exec = async (cmd, args) => {
    if (cmd === 'git') { mkdirSync(join(root, '.claude', 'skills', 'gstack'), { recursive: true }); return { ok: true, output: '' } }
    return { ok: false, output: 'setup broke' }
  }
  await assert.rejects(() => item.install({ root, dryRun: false, exec, state: { present: [], targets: ['claude'] } }), /setup broke/)
  assert.equal(existsSync(join(root, '.claude', 'skills', 'gstack')), false)
})

// 잠금 파일의 스킬 이름은 상류 SKILL.md frontmatter에서 온다 — 신뢰 경계 밖이다.
// 정규식 메타문자가 든 이름이 RegExp 생성을 깨뜨리면 제거가 중간에 죽어,
// 이미 `npx skills remove`를 부른 뒤 나머지 스킬이 그대로 남는다.
test('레지스트리 스킬 제거는 정규식 메타문자가 든 잠금 이름에도 끝까지 돈다', async () => {
  const root = makeTempRepo()
  mkdirSync(join(root, '.agents', 'skills', 'good'), { recursive: true })
  writeFileSync(join(root, '.agents', 'skills', 'good', 'SKILL.md'), '---\nname: good\n---\n')
  writeFileSync(join(root, 'skills-lock.json'), JSON.stringify({
    skills: { 'evil(': { source: 'obra/superpowers' }, good: { source: 'obra/superpowers' } },
  }))
  const item = (await loadItems()).find((i) => i.id === 'skill.obra-superpowers')
  const removed = []
  await item.uninstall({ root, dryRun: false, exec: async (_cmd, args) => { removed.push(args[3]); return { ok: true, output: '' } }, state: { present: ['shared'], targets: ['shared'] } })
  assert.deepEqual(removed.sort(), ['evil(', 'good'])
  assert.equal(existsSync(join(root, '.agents', 'skills', 'good')), false)
  assert.equal(existsSync(join(root, 'skills-lock.json')), false)
})

// 경로 구분자·상위 이동·선행 대시가 든 이름은 CLI 인자도 경로도 될 수 없다 —
// `--flag`는 skills CLI의 플래그로 읽히고, `..`는 공유 디렉터리 밖을 가리킨다.
test('레지스트리 스킬 제거는 인자·경로로 쓸 수 없는 잠금 이름을 건너뛴다', async () => {
  const root = makeTempRepo()
  writeFileSync(join(root, 'skills-lock.json'), JSON.stringify({
    skills: { '--yes': { source: 'obra/superpowers' }, '../escape': { source: 'obra/superpowers' }, good: { source: 'obra/superpowers' } },
  }))
  const item = (await loadItems()).find((i) => i.id === 'skill.obra-superpowers')
  const removed = []
  await item.uninstall({ root, dryRun: false, exec: async (_cmd, args) => { removed.push(args[3]); return { ok: true, output: '' } }, state: { present: ['shared'], targets: ['shared'] } })
  assert.deepEqual(removed, ['good'])
  // 건너뛴 이름은 잠금 파일에도 남지 않는다 — 남기면 다음 제거가 같은 자리에서 또 멈춘다.
  assert.equal(existsSync(join(root, 'skills-lock.json')), false)
})

// Codex는 원격 MCP의 OAuth 로그인을 설치 때 끝내지 못한다 — 설치 후 할 일에 그 단계를 싣는다.
test('원격 MCP 항목은 OAuth 로그인 안내를 단다', async () => {
  const user = await loadItems({ scope: 'user' })
  for (const id of ['mcp.notion', 'mcp.supabase', 'mcp.vercel']) {
    assert.equal(user.find((i) => i.id === id).postInstall, 'item.mcp.oauth.post', id)
  }
  assert.match(createT('en')('item.mcp.oauth.post'), /codex mcp login/)
})

// 부트스트랩은 사용자가 관리하는 .claude/skills를 보존한다 — 그것이 홈을 가리키는
// 링크면 clone·setup이 저장소 밖에 쓴다. 명령을 돌리기 전에 막는다.
test('gstack은 .claude/skills가 저장소 밖을 가리키면 clone하지 않는다', async () => {
  const { symlinkSync, mkdtempSync } = await import('node:fs')
  const { tmpdir } = await import('node:os')
  const root = makeTempRepo()
  const outside = mkdtempSync(join(tmpdir(), 'outside-skills-'))
  mkdirSync(join(root, '.claude'), { recursive: true })
  symlinkSync(outside, join(root, '.claude', 'skills'), 'junction')
  const item = (await loadItems()).find((i) => i.id === 'skill.garrytan-gstack')
  const calls = []
  const exec = async (cmd, args) => { calls.push([cmd, ...args].join(' ')); return { ok: true, output: '' } }
  await assert.rejects(() => item.install({ root, dryRun: false, exec, state: { present: [], targets: ['claude'] } }), /escapes|이탈/)
  assert.deepEqual(calls, [], '저장소 밖으로 나가는 clone을 실행했다')
  await assert.rejects(() => item.uninstall({ root, dryRun: false, exec, state: { present: ['claude'], targets: ['claude'] } }), /escapes|이탈/)
  assert.deepEqual(calls, [], '저장소 밖에서 제거 스크립트를 실행했다')
})

// zip으로만 배포되는 스킬: 받아서 풀고, description을 감싸고, 그 폴더를 add한 뒤
// 저장소 범위에서는 임시 경로가 남은 잠금 항목을 지운다.
test('zipSkillAdd: zip을 풀어 description을 감싸고 로컬 폴더를 add한 뒤 잠금 항목을 지운다', async () => {
  const root = makeTempRepo()
  const item = (await loadItems()).find((i) => i.id === 'skill.moneymasteryhub-footage-editor')
  const realFetch = globalThis.fetch
  globalThis.fetch = async () => new Response(new Uint8Array([80, 75, 3, 4]))
  const calls = []
  let skillMd = null
  const exec = async (cmd, args) => {
    calls.push([cmd, ...args])
    const out = args[args.indexOf(process.platform === 'linux' ? '-d' : '-C') + 1]
    if (/tar|unzip/.test(cmd)) {
      mkdirSync(join(out, 'claude-footage-editor'), { recursive: true })
      writeFileSync(join(out, 'claude-footage-editor', 'SKILL.md'), '---\nname: claude-footage-editor\ndescription: edits footage: cuts\n---\n')
    }
    if (cmd === 'npx') {
      skillMd = readFileSync(join(args[3], 'claude-footage-editor', 'SKILL.md'), 'utf8')
      writeFileSync(join(root, 'skills-lock.json'), JSON.stringify({ version: 1, skills: { 'claude-footage-editor': { source: args[3] } } }))
    }
    return { ok: true, output: '' }
  }
  try {
    await item.install({ root, dryRun: false, exec, state: { present: [], targets: ['shared'] } })
  } finally {
    globalThis.fetch = realFetch
  }
  const add = calls.find((c) => c[0] === 'npx')
  assert.deepEqual(add.slice(1, 3), ['-y', 'skills@latest'])
  assert.equal(add[3], 'add')
  assert.deepEqual(add.slice(5), ['--skill', 'claude-footage-editor', '--agent', 'universal', '--yes', '--copy'])
  assert.match(skillMd, /^description: "edits footage: cuts"$/m)
  assert.ok(!existsSync(join(root, 'skills-lock.json')), '임시 경로가 든 잠금 항목이 남았다')
})

test('skill.kstost-script-to-motion: 따옴표 없는 description만 감싸고 이미 감쌌으면 그대로 둔다', async () => {
  const { quoteDescription } = await import('../lib/items/skill.kstost-script-to-motion.mjs')
  const bad = '---\nname: x\ndescription: a "b" browser: HTML\n---\nbody: keep\n'
  const fixed = quoteDescription(bad)
  assert.equal(fixed, '---\nname: x\ndescription: "a \\"b\\" browser: HTML"\n---\nbody: keep\n')
  assert.equal(quoteDescription(fixed), fixed)
  const single = "---\ndescription: 'ok: fine'\n---\n"
  assert.equal(quoteDescription(single), single)
  assert.equal(quoteDescription('no frontmatter'), 'no frontmatter')
})

// Claude Code에만 쓸모 있는 항목은 claudeOnly로 밝히고 목록 힌트가 "CLI 6/6" 대신 그것을 찍는다.
test('claudeOnly: 밝힌 항목만 표지가 붙고, 힌트가 Claude 전용이라 적는다', async () => {
  const { agentHint, coverageText } = await import('../lib/tui/rows.mjs')
  const { createT } = await import('../lib/i18n/index.mjs')
  const only = ['plugin.anthropics-claude-code-setup', 'skill.agricidaniel-claude-shorts', 'skill.kurbaitaev-ghost-editor']
  // agency-agents는 파일을 직접 쓰는 항목이라 저장소 범위에만 있다.
  for (const [scope, ids] of [['project', ['plugin.msitarzewski-agency-agents', ...only].sort()], ['user', only]]) {
    const items = await loadItems({ scope })
    assert.deepEqual(items.filter((i) => i.claudeOnly).map((i) => i.id).sort(), ids, scope)
  }
  const items = await loadItems()
  const state = { status: 'absent', excluded: [] }
  for (const id of only) {
    const item = items.find((i) => i.id === id)
    for (const [locale, word] of [['en', 'Claude only'], ['ko', 'Claude 전용']]) {
      const t = createT(locale)
      assert.equal(coverageText(item, state, t), word, `${id}/${locale}`)
      assert.ok(agentHint(item, state, t).includes(word), `${id}/${locale}`)
      assert.ok(!/CLI \d\/\d/.test(agentHint(item, state, t)), `${id}: CLI n/N은 안 찍는다`)
    }
  }
  // 표지 없는 항목은 그대로다.
  const other = items.find((i) => i.id === 'skill.kajisho5-ffmpeg-skill')
  assert.match(coverageText(other, state, createT('en')), /CLI 6\/6/)
})

test('스킬·플러그인 항목마다 소개 한 줄과 예시 셋이 두 로케일에 있고 상세 패널에 나온다', async () => {
  const { detailLines } = await import('../lib/tui/detail.mjs')
  const { createT } = await import('../lib/i18n/index.mjs')
  const { default: KO } = await import('../lib/i18n/catalog/usage.ko.mjs')
  const { default: EN } = await import('../lib/i18n/catalog/usage.en.mjs')
  const items = (await both()).filter((i) => i.category === 'skill' || i.category === 'plugin')
  const ids = [...new Set(items.map((i) => i.id))]
  for (const id of ids) {
    for (const cat of [KO, EN]) {
      const lines = cat[`item.${id}.usage`]
      assert.ok(Array.isArray(lines) && lines.length === 4, id)
      assert.ok(lines.slice(1).every((l) => l.startsWith('› ')), id)
    }
  }
  // 없어진 항목의 예시가 남지 않는다.
  assert.deepEqual(Object.keys(KO).sort(), ids.map((id) => `item.${id}.usage`).sort())
  assert.deepEqual(Object.keys(EN).sort(), Object.keys(KO).sort())
  const item = items.find((i) => i.id === 'skill.anthropics-eli5')
  const out = detailLines({ item, status: 'absent' }, { width: 200, height: 50, t: createT('ko') }).join('\n')
  assert.ok(out.includes('› /eli5 DNS'), out)
})
