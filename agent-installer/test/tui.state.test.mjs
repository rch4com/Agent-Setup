import test from 'node:test'
import assert from 'node:assert/strict'
import {
  createState, filterRows, setQuery, setFocus, move, moveTab, setTab, toggle, toggleVisible,
  currentRow, displayList, scroll, replaceRows, tabsOf, tabCounts, activeTab,
} from '../lib/tui/state.mjs'

function item(id, section, label, hint = '', group = null) {
  return {
    kind: 'item', id, section, group, label, hint, status: 'absent',
    searchText: `${label} ${hint} ${section}`.toLowerCase(),
  }
}
function action(id, label) {
  return { kind: 'action', id, section: 'action', group: null, label, hint: '', searchText: `${label} action`.toLowerCase() }
}

const ROWS = [
  action('action.bootstrap', '부트스트랩 실행'),
  item('plugin.a', 'plugin', 'Superpowers', 'claude 전용'),
  item('mcp.b', 'mcp', 'Supabase', 'dark postgres'),
  item('design.stripe', 'design', 'Stripe', 'fintech dark', 'Fintech'),
  item('design.wise', 'design', 'Wise', 'fintech', 'Fintech'),
  item('design.linear', 'design', 'Linear', 'productivity', 'Productivity'),
]

// design 탭(인덱스 3)으로 옮긴 상태를 만든다.
const onDesign = (s) => setTab(s, 3)

test('빈 검색어는 전체 통과한다 — 초기 화면이 곧 빈 검색어다', () => {
  assert.equal(filterRows(ROWS, '').length, ROWS.length)
  assert.equal(filterRows(ROWS, undefined).length, ROWS.length)
  assert.equal(filterRows(ROWS, '   ').length, ROWS.length)
})

test('filterRows는 탭을 가로지르고 토큰을 AND로 묶는다 — 탭별 적중 수의 근거다', () => {
  assert.deepEqual(filterRows(ROWS, 'dark').map((r) => r.id), ['mcp.b', 'design.stripe'])
  assert.deepEqual(filterRows(ROWS, 'dark fintech').map((r) => r.id), ['design.stripe'])
  assert.deepEqual(filterRows(ROWS, 'zzz').map((r) => r.id), [])
})

// ── 탭 ────────────────────────────────────────────────────────────

test('탭은 행 등장 순서를 따르고, 처음에는 첫 탭이 활성이다', () => {
  assert.deepEqual(tabsOf(ROWS), ['action', 'plugin', 'mcp', 'design'])
  const s = createState(ROWS)
  assert.equal(activeTab(s), 'action')
  assert.deepEqual(s.filtered.map((r) => r.id), ['action.bootstrap'])
})

test('보이는 목록은 활성 탭으로 스코프된다 — 다른 탭 항목은 섞이지 않는다', () => {
  const s = onDesign(createState(ROWS))
  assert.deepEqual(s.filtered.map((r) => r.id), ['design.stripe', 'design.wise', 'design.linear'])
})

test('탭 이동은 순환한다 — 탭은 몇 개뿐이라 끝에서 막히면 오히려 불편하다', () => {
  const s = createState(ROWS)
  assert.equal(activeTab(moveTab(s, -1)), 'design')
  assert.equal(activeTab(moveTab(s, 1)), 'plugin')
  assert.equal(activeTab(moveTab(moveTab(s, 1), -1)), 'action')
})

test('탭을 옮겨도 검색어는 유지된다 — 같은 검색어로 탭을 훑는 것이 탭의 쓸모다', () => {
  let s = setQuery(createState(ROWS), 'dark')
  assert.deepEqual(s.filtered.map((r) => r.id), []) // 작업 탭에는 없다
  s = moveTab(s, 2) // MCP
  assert.equal(s.query, 'dark')
  assert.deepEqual(s.filtered.map((r) => r.id), ['mcp.b'])
})

test('tabCounts: 검색 중 어느 탭에 결과가 있는지 알려 준다', () => {
  const s = setQuery(createState(ROWS), 'fintech')
  assert.deepEqual(tabCounts(s), [
    { tab: 'action', shown: 0, total: 1 },
    { tab: 'plugin', shown: 0, total: 1 },
    { tab: 'mcp', shown: 0, total: 1 },
    { tab: 'design', shown: 2, total: 3 },
  ])
})

test('탭을 옮기면 커서는 첫 행으로 돌아간다', () => {
  let s = onDesign(createState(ROWS))
  s = move(s, 2)
  assert.equal(s.cursor, 2)
  assert.equal(moveTab(s, 1).cursor, 0)
})

// ── 포커스(검색칸/목록) ───────────────────────────────────────────

test('처음에는 목록에 포커스가 있다 — 곧바로 이동·선택·실행이 되게', () => {
  assert.equal(createState(ROWS).focus, 'list')
})

test('setFocus는 포커스만 바꾸고 커서·선택·검색어는 건드리지 않는다', () => {
  let s = setQuery(move(createState(ROWS, { selectedIds: ['plugin.a'] }), 0), '')
  s = setTab(s, 1)
  s = toggle(s) // plugin.a 해제
  const before = { cursor: s.cursor, query: s.query, tab: activeTab(s), sel: [...s.selected] }
  s = setFocus(s, 'search')
  assert.equal(s.focus, 'search')
  assert.equal(s.cursor, before.cursor)
  assert.equal(s.query, before.query)
  assert.equal(activeTab(s), before.tab)
  assert.deepEqual([...s.selected], before.sel)
})

test('setFocus는 같은 값이면 상태를 새로 만들지 않는다', () => {
  const s = createState(ROWS)
  assert.equal(setFocus(s, 'list'), s)
})

test('탭·검색을 바꿔도 포커스는 유지된다', () => {
  let s = setFocus(createState(ROWS), 'search')
  assert.equal(setQuery(s, 'a').focus, 'search')
  assert.equal(moveTab(s, 1).focus, 'search')
  assert.equal(setTab(s, 2).focus, 'search')
})

// ── 커서·선택 ─────────────────────────────────────────────────────

test('커서는 활성 탭의 양 끝에서 멈춘다 — 순환하면 76개 목록에서 길을 잃는다', () => {
  let s = onDesign(createState(ROWS))
  assert.equal(move(s, -1).cursor, 0)
  s = move(s, 99)
  assert.equal(s.cursor, 2)
  assert.equal(move(s, 1).cursor, 2)
})

test('필터·탭을 바꿔도 선택이 유지된다 — 화면 밖 설치본이 조용히 사라지면 안 된다', () => {
  let s = createState(ROWS, { selectedIds: ['plugin.a'] })
  s = setQuery(onDesign(s), 'stripe')
  s = toggle(s)
  assert.deepEqual([...s.selected].sort(), ['design.stripe', 'plugin.a'])

  s = setQuery(s, 'linear')
  assert.deepEqual([...s.selected].sort(), ['design.stripe', 'plugin.a'])

  s = moveTab(setQuery(s, ''), 1)
  assert.deepEqual([...s.selected].sort(), ['design.stripe', 'plugin.a'])
})

test('액션 행은 토글되지 않는다 — 제거 개념이 없는 작업이다', () => {
  const s = createState(ROWS)
  assert.equal(currentRow(s).kind, 'action')
  assert.equal(toggle(s).selected.size, 0)
})

// mcp.graphify-labs-graphify를 켜면 skill.graphify-labs-graphify도 켜진다. 끄는 건 따로 — 짝을 남기고 싶을 수 있다.
test('토글: 켤 때 짝 항목(bundles)을 함께 켜고, 끌 때는 짝을 두고 간다', () => {
  const rows = [{ ...item('mcp.g', 'mcp', 'G MCP'), bundles: ['skill.g', 'skill.missing'] }, item('skill.g', 'skill', 'G')]
  let s = createState(rows)
  s = toggle(s)
  assert.deepEqual([...s.selected].sort(), ['mcp.g', 'skill.g'], '목록에 없는 짝은 고르지 않는다')
  s = toggle(s)
  assert.deepEqual([...s.selected], ['skill.g'])
})

test('토글은 같은 행에서 켜고 끈다', () => {
  let s = setTab(createState(ROWS), 1)
  s = toggle(s)
  assert.deepEqual([...s.selected], ['plugin.a'])
  s = toggle(s)
  assert.deepEqual([...s.selected], [])
})

test('toggleVisible: 보이는 항목만 켜고 끈다 — 화면 밖은 건드리지 않는다', () => {
  let s = onDesign(createState(ROWS, { selectedIds: ['plugin.a'] }))
  s = setQuery(s, 'fintech')
  s = toggleVisible(s)
  assert.deepEqual([...s.selected].sort(), ['design.stripe', 'design.wise', 'plugin.a'])
  s = toggleVisible(s)
  assert.deepEqual([...s.selected], ['plugin.a']) // 화면 밖 plugin.a는 살아남는다
})

test('toggleVisible: 액션 행뿐인 탭에서는 아무 일도 하지 않는다', () => {
  const s = createState(ROWS)
  assert.equal(toggleVisible(s).selected.size, 0)
})

// ── 배타 선택 ─────────────────────────────────────────────────────
//
// .gitmessage.txt의 두 언어판처럼 한 파일을 두고 다투는 항목들이다.
// 둘이 함께 켜지면 화면의 체크 두 개가 디스크의 한 파일을 가리키는 거짓말이 된다.
const exclusiveItem = (id, label) => ({ ...item(id, 'config', label), exclusive: 'gitmessage' })
const X_ROWS = [
  action('action.bootstrap', '부트스트랩 실행'),
  exclusiveItem('config.gitmessage.en', 'Commit template (EN)'),
  exclusiveItem('config.gitmessage.ko', 'Commit template (KO)'),
  item('config.other', 'config', '다른 설정'),
]
const onConfig = (s) => setTab(s, 1)

test('배타 항목을 켜면 형제가 꺼진다 — 한 파일에 두 판이 겹치지 않는다', () => {
  let s = onConfig(createState(X_ROWS, { selectedIds: ['config.gitmessage.en'] }))
  s = move(s, 1) // ko
  s = toggle(s)
  assert.deepEqual([...s.selected], ['config.gitmessage.ko'])
  // 되돌려도 형제가 저절로 켜지지는 않는다 — 아무것도 안 고른 상태가 있어야 제거가 된다.
  s = move(s, -1)
  s = toggle(s)
  assert.deepEqual([...s.selected], ['config.gitmessage.en'])
})

test('배타 형제는 화면 밖에 있어도 꺼진다', () => {
  let s = onConfig(createState(X_ROWS, { selectedIds: ['config.gitmessage.en'] }))
  s = setQuery(s, '(ko)') // en은 걸러져 화면 밖이다
  assert.deepEqual(s.filtered.map((r) => r.id), ['config.gitmessage.ko'])
  s = toggle(s)
  assert.deepEqual([...s.selected], ['config.gitmessage.ko'])
})

test('전체 선택은 배타 묶음에서 하나만 켠다', () => {
  let s = toggleVisible(onConfig(createState(X_ROWS)))
  assert.deepEqual([...s.selected].sort(), ['config.gitmessage.en', 'config.other'])
  // 배타 묶음은 "전부 켜짐"이 될 수 없다 — 그래도 두 번째 Ctrl+A는 꺼야 한다.
  s = toggleVisible(s)
  assert.deepEqual([...s.selected], [])
})

test('전체 선택은 이미 고른 언어판을 뒤집지 않는다', () => {
  const s = toggleVisible(onConfig(createState(X_ROWS, { selectedIds: ['config.gitmessage.ko'] })))
  assert.deepEqual([...s.selected].sort(), ['config.gitmessage.ko', 'config.other'])
})

test('검색어를 바꾸면 커서가 첫 행으로 돌아간다', () => {
  let s = move(onDesign(createState(ROWS)), 2)
  assert.equal(s.cursor, 2)
  s = setQuery(s, 'stripe')
  assert.equal(s.cursor, 0)
})

// ── 표시 ──────────────────────────────────────────────────────────

test('displayList: design 탭은 카테고리 헤더로 갈라지고 부분 개수를 보인다', () => {
  const s = setQuery(onDesign(createState(ROWS)), 'fintech')
  const list = displayList(s)
  const headers = list.filter((e) => e.type === 'header')
  assert.deepEqual(headers.map((h) => h.section), ['Fintech'])
  assert.deepEqual(headers.map((h) => [h.shown, h.total]), [[2, 2]])
})

test('displayList: group이 없는 탭은 헤더 없이 평평하다', () => {
  const list = displayList(setTab(createState(ROWS), 1))
  assert.equal(list.filter((e) => e.type === 'header').length, 0)
  assert.deepEqual(list.map((e) => e.row.id), ['plugin.a'])
})

test('scroll: 커서가 창 밖으로 나가면 offset이 따라가고, 안에 있으면 그대로 둔다', () => {
  let s = onDesign(createState(ROWS))
  assert.equal(scroll(s, 20).offset, 0)

  s = move(s, 2)
  const scrolled = scroll(s, 2)
  assert.ok(scrolled.offset > 0)
  const line = displayList(scrolled).findIndex((e) => e.type === 'row' && e.index === scrolled.cursor)
  assert.ok(line >= scrolled.offset && line < scrolled.offset + 2)
})

test('replaceRows: 검색어와 활성 탭은 유지하고 선택은 새 설치 상태로 재초기화한다', () => {
  let s = onDesign(createState(ROWS, { selectedIds: ['plugin.a'] }))
  s = setQuery(s, 'stripe')
  s = replaceRows(s, ROWS, ['design.stripe'])
  assert.equal(s.query, 'stripe')
  assert.equal(activeTab(s), 'design')
  assert.deepEqual([...s.selected], ['design.stripe'])
})

// ── CLI 필터 ──────────────────────────────────────────────────────

import { setCliFilter, cycleCliFilter, matchesCli } from '../lib/tui/state.mjs'

const CLI_ROWS = [
  { kind: 'action', id: 'action.bootstrap', section: 'action', group: null, label: '부트스트랩', hint: '', status: 'absent', searchText: '부트스트랩' },
  { kind: 'item', id: 'mcp.a', section: 'mcp', group: null, label: 'Alpha', hint: '', status: 'absent', searchText: 'alpha', item: { supports: ['claude'] } },
  { kind: 'item', id: 'mcp.b', section: 'mcp', group: null, label: 'Bravo', hint: '', status: 'absent', searchText: 'bravo', item: { supports: ['claude', 'codex'] } },
  { kind: 'item', id: 'design.x', section: 'design', group: 'Web', label: 'Xray', hint: '', status: 'absent', searchText: 'xray', item: { category: 'design' } },
]

const OPTIONS = [null, 'claude', 'codex']

test('필터가 없으면 전부 보인다', () => {
  const s = createState(CLI_ROWS)
  assert.equal(s.cliFilter, null)
  assert.equal(s.filtered.length, 1) // action 탭
})

test('필터는 그 CLI가 지원하는 항목만 남긴다', () => {
  const s = setTab(setCliFilter(createState(CLI_ROWS), 'codex'), 1)
  assert.deepEqual(s.filtered.map((r) => r.id), ['mcp.b'])
})

// 액션 행은 CLI 개념이 없고, design.md는 모든 CLI가 함께 읽는 문서다.
// 둘 다 필터에서 사라지면 화면에서 길이 끊긴다.
test('액션 행과 design 항목은 항상 통과한다', () => {
  assert.equal(matchesCli(CLI_ROWS[0], 'codex'), true)
  assert.equal(matchesCli(CLI_ROWS[3], 'codex'), true)
  assert.equal(matchesCli(CLI_ROWS[1], 'codex'), false)
})

test('탭 개수도 필터를 반영한다', () => {
  const s = setCliFilter(createState(CLI_ROWS), 'codex')
  const mcp = tabCounts(s).find((c) => c.tab === 'mcp')
  assert.equal(mcp.shown, 1)
  assert.equal(mcp.total, 2)
})

test('필터는 앞뒤로 순환한다', () => {
  let s = createState(CLI_ROWS)
  s = cycleCliFilter(s, 1, OPTIONS)
  assert.equal(s.cliFilter, 'claude')
  s = cycleCliFilter(s, 1, OPTIONS)
  assert.equal(s.cliFilter, 'codex')
  s = cycleCliFilter(s, 1, OPTIONS)
  assert.equal(s.cliFilter, null)
  s = cycleCliFilter(s, -1, OPTIONS)
  assert.equal(s.cliFilter, 'codex')
})

// setQuery와 같은 안전 규칙이다. 필터로 숨긴 설치본이 조용히 사라지면 안 된다.
test('필터를 걸어도 선택은 그대로다', () => {
  const s = createState(CLI_ROWS, { selectedIds: ['mcp.a', 'mcp.b'] })
  const filtered = setCliFilter(s, 'codex')
  assert.deepEqual([...filtered.selected].sort(), ['mcp.a', 'mcp.b'])
})

test('필터 중 전체 토글은 보이는 항목만 건드린다', () => {
  const s = setTab(setCliFilter(createState(CLI_ROWS, { selectedIds: ['mcp.a', 'mcp.b'] }), 'codex'), 1)
  const off = toggleVisible(s, false)
  assert.deepEqual([...off.selected], ['mcp.a'])
})

test('행을 갈아끼워도 필터가 유지된다', () => {
  const s = setCliFilter(createState(CLI_ROWS), 'codex')
  assert.equal(replaceRows(s, CLI_ROWS, []).cliFilter, 'codex')
})

// ── 탭 건수는 항목만 센다 ──────────────────────────────────────────────

// DESIGN.MD 탭 맨 위의 작업 행 셋까지 세면 항목 76개인 탭이 79로 찍혀
// 머리글의 "전체"와 어긋난다. 작업만 있는 탭은 작업을 센다.
test('tabCounts: 항목이 있는 탭은 항목만, 작업만 있는 탭은 작업을 센다', () => {
  const rows = [
    { kind: 'action', id: 'a1', section: 'action', group: null, label: 'A', hint: '', status: 'absent', searchText: 'a' },
    { kind: 'action', id: 'a2', section: 'design', group: null, label: 'S', hint: '', status: 'absent', searchText: 's' },
    { kind: 'item', id: 'd1', section: 'design', group: 'Web', label: 'X', hint: '', status: 'absent', searchText: 'x', item: {} },
    { kind: 'item', id: 'd2', section: 'design', group: 'Web', label: 'Y', hint: '', status: 'absent', searchText: 'y', item: {} },
  ]
  const counts = Object.fromEntries(tabCounts(createState(rows)).map((c) => [c.tab, c]))
  assert.deepEqual(counts.action, { tab: 'action', shown: 1, total: 1 })
  assert.deepEqual(counts.design, { tab: 'design', shown: 2, total: 2 })
})
