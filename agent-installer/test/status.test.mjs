import { strict as assert } from 'node:assert'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { runBootstrap } from '../lib/bootstrap/flow.mjs'
import { RECORD_REL } from '../lib/bootstrap/record.mjs'
import { createT } from '../lib/i18n/index.mjs'
import { collectStatus, formatStatus } from '../lib/status.mjs'
import { width } from '../lib/tui/render.mjs'
import { KO, makeTempRepo, runInstaller } from './helpers.mjs'

const NO_ITEMS = []
// 기존 단언은 지역화 이전 한국어 출력을 가정하고 쓰였다 — t를 명시해 그 뜻을 지킨다.
const KO_T = createT('ko')

test('갓 배선한 저장소는 관리 파일이 전부 최신이다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  const report = await collectStatus(root, { items: NO_ITEMS })

  assert.equal(report.hasRecord, true)
  assert.equal(report.files.drift, 0)
  assert.equal(report.files.pending, 0)
  assert.equal(report.files.current, 14)
})

test('사용자가 고친 파일은 드리프트로 센다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  writeFileSync(join(root, '.agent-kit/README.md'), '고친 내용\n')
  const report = await collectStatus(root, { items: NO_ITEMS })

  assert.equal(report.files.drift, 1)
})

test('기록이 없으면 hasRecord가 false이고 안내가 나온다', async () => {
  const root = makeTempRepo()
  const report = await collectStatus(root, { items: NO_ITEMS })

  assert.equal(report.hasRecord, false)
  assert.match(formatStatus(report, KO_T), /--adopt/)
})

test('기록에만 있는 항목과 저장소에만 있는 항목을 갈라 센다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  // 기록에는 두 개, 실제로는 하나만 설치된 상황을 만든다.
  const record = JSON.parse(readFileSync(join(root, RECORD_REL), 'utf8'))
  record.items = ['mcp.notion', 'mcp.vercel']
  writeFileSync(join(root, RECORD_REL), `${JSON.stringify(record, null, 2)}\n`)

  const items = [
    { id: 'mcp.notion', label: 'Notion', detect: async () => ({ status: 'installed' }) },
    { id: 'mcp.vercel', label: 'Vercel', detect: async () => ({ status: 'absent' }) },
    { id: 'skill.opengsd-gsd', label: 'GSD', detect: async () => ({ status: 'installed' }) },
  ]
  const report = await collectStatus(root, { items })

  assert.deepEqual(report.items.installed, ['mcp.notion', 'skill.opengsd-gsd'])
  assert.deepEqual(report.items.recordOnly, ['mcp.vercel'])
  assert.deepEqual(report.items.repoOnly, ['skill.opengsd-gsd'])
})

test('감지가 던지면 미설치로 본다 — status가 죽지 않아야 한다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  const items = [{ id: 'x', label: 'X', detect: async () => { throw new Error('boom') } }]
  const report = await collectStatus(root, { items })

  assert.deepEqual(report.items.installed, [])
})

test('버전 차이를 보고한다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  const report = await collectStatus(root, { items: NO_ITEMS, latest: '9.9.9' })

  assert.equal(report.tool.latest, '9.9.9')
  assert.match(formatStatus(report, KO_T), /9\.9\.9/)
})

test('네트워크로 최신 버전을 못 받아도 나머지는 보고한다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  const report = await collectStatus(root, { items: NO_ITEMS, latest: null })

  assert.equal(report.tool.latest, null)
  assert.doesNotMatch(formatStatus(report, KO_T), /null/)
})

test('status는 아무것도 바꾸지 않는다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  const before = readFileSync(join(root, RECORD_REL), 'utf8')
  const readme = readFileSync(join(root, '.agent-kit/README.md'), 'utf8')

  await collectStatus(root, { items: NO_ITEMS })

  assert.equal(readFileSync(join(root, RECORD_REL), 'utf8'), before)
  assert.equal(readFileSync(join(root, '.agent-kit/README.md'), 'utf8'), readme)
})

test('--json 출력은 로케일과 무관하게 같다', () => {
  const root = makeTempRepo()
  runInstaller(root, ['bootstrap'], { env: KO })
  const en = runInstaller(root, ['status', '--json'], { env: { AGENT_SETUP_LANG: 'en' } })
  const ko = runInstaller(root, ['status', '--json'], { env: KO })
  // 기계가 읽는 출력에 언어가 새면 CI 판정이 사람 설정에 흔들린다.
  assert.deepEqual(JSON.parse(en.stdout), JSON.parse(ko.stdout))
})

test('status 표의 값이 두 로케일 모두에서 같은 열에서 시작한다', () => {
  for (const locale of ['en', 'ko']) {
    const t = createT(locale)
    const cols = [
      t('status.row.tool', { version: '|' }),
      t('status.row.files', { total: '', current: '', pending: '', drift: '' }),
      t('status.row.items', { list: '|' }),
    ].map((line) => width(line.slice(0, line.indexOf('|') === -1 ? undefined : line.indexOf('|'))))
    // tool과 items는 값 앞 여백이 같아야 한다. files는 자리 구조가 달라 제외한다.
    assert.equal(cols[0], cols[2], `${locale}: tool과 items의 값 시작 열이 다르다`)

    // 힌트 줄(→)은 자신이 가리키는 행의 값 열에서 화살표가 시작해야 한다 —
    // 행 여백만 고치고 힌트를 빠뜨리면 화살표가 값보다 한참 왼쪽에 남는다.
    for (const hintKey of ['status.hint.update', 'status.hint.pending', 'status.hint.drift']) {
      const line = t(hintKey)
      const arrowCol = width(line.slice(0, line.indexOf('→')))
      assert.equal(arrowCol, cols[0], `${locale}: ${hintKey}의 화살표가 값 시작 열과 다르다`)
    }
  }
})

// ── 실측 오래됨 ────────────────────────────────────────────────────────
import { STALE_DAYS } from '../lib/status.mjs'

// 미배선 사유는 실측한 날의 사실이다 — 날짜가 오래되면 status가 알린다.
test('verified가 STALE_DAYS를 넘긴 항목을 실측 오래됨으로 센다', async () => {
  const root = makeTempRepo()
  runInstaller(root, ['bootstrap'])
  const item = { id: 'skill.x', verified: '2026-01-01', detect: async () => ({ status: 'absent' }), install() {}, uninstall() {} }
  const fresh = await collectStatus(root, { items: [item], now: Date.parse('2026-01-10T00:00:00Z') })
  assert.deepEqual(fresh.items.stale, [])
  const later = await collectStatus(root, { items: [item], now: Date.parse('2026-01-01T00:00:00Z') + (STALE_DAYS + 1) * 86_400_000 })
  assert.deepEqual(later.items.stale, [{ id: 'skill.x', verified: '2026-01-01' }])
  const text = formatStatus(later, KO_T)
  assert.match(text, /실측 오래됨\s+skill\.x \(2026-01-01\)/)
  assert.match(text, new RegExp(`${STALE_DAYS}일`))
})

// ── 최신 버전 ──────────────────────────────────────────────────────────
import { fetchLatestVersion, runStatus } from '../lib/status.mjs'
import { makeCapture, makeFetch } from './helpers.mjs'

// latest는 collectStatus·문구까지 다 있었지만 runStatus가 값을 넘기지 않아
// "최신 X" 줄이 한 번도 화면에 나오지 않았다.
test('runStatus는 레지스트리의 최신 버전을 보고에 싣는다', async () => {
  const root = makeTempRepo()
  runBootstrap(root, { log() {} })
  const fetchImpl = makeFetch([{ match: 'registry.npmjs.org', body: '{"version":"9.9.9"}' }])

  const cap = makeCapture()
  const report = await runStatus(root, { fetchImpl, log: cap.log, t: KO_T })

  assert.equal(report.tool.latest, '9.9.9')
  assert.match(cap.text(), /최신 9\.9\.9/)
})

test('fetchLatestVersion은 네트워크 실패를 null로 떨어뜨린다', async () => {
  assert.equal(await fetchLatestVersion(async () => { throw new Error('offline') }), null)
  assert.equal(await fetchLatestVersion(makeFetch([])), null, '404도 null이어야 한다')
  assert.equal(await fetchLatestVersion(makeFetch([{ match: 'registry', body: '{}' }])), null, 'version 없는 응답')
})

// 레시피 항목의 detect는 probe(CLI 목록 캐시)를 읽는다 — status도 같은 경로로 감지해야
// 화면·--list와 같은 답을 낸다.
test('collectStatus는 항목 detect에 probe를 넘긴다', async () => {
  const root = makeTempRepo()
  const probe = { has: () => true, marker: 'probe' }
  const item = { id: 'plugin.x', detect: async (ctx) => ({ status: ctx.probe?.marker === 'probe' ? 'installed' : 'absent' }) }
  const report = await collectStatus(root, { items: [item], probe })
  assert.deepEqual(report.items.installed, ['plugin.x'])
})
