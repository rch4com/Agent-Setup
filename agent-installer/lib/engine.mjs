import { makeExec } from './catalog.mjs'
import { createT, LocalizedError, msg } from './i18n/index.mjs'
import { createProbe } from './probe.mjs'

// probe는 스캔 하나가 공유하는 감지 캐시다. 없으면 여기서 만든다 — design.md
// 항목처럼 probe를 안 쓰는 detect는 그냥 무시한다.
export async function scan(root, items, { probe = null, scope = 'project' } = {}) {
  const shared = probe ?? createProbe({ root, scope, exec: makeExec(false) })
  // 항목 감지를 함께 돌린다 — 감지는 읽기뿐이고 같은 CLI 질의는 probe가 한 번으로
  // 묶는다. 차례로 돌리면 서로 다른 목록 명령(codex 수십 초, npx skills 십여 초)의
  // 시간이 더해져 전역 스캔이 1분을 넘겼다. Promise.all은 순서를 지킨다.
  return Promise.all(items.map(async (item) => {
    try {
      const r = await item.detect({ root, probe: shared })
      // excluded는 "이 머신에 없는 CLI"를 알리는 자리다 — 행 힌트가 supports를
      // 나열할 때 그 CLI를 빼고 따로 표시한다. result는 감지 결과 전체로,
      // 레시피 항목의 steps()가 어느 CLI에 이미 있는지(present)를 읽는다.
      return { item, status: r.status, detail: r.detail, excluded: r.excluded ?? [], result: r }
    } catch (err) {
      return { item, status: 'absent', detail: msg('item.scanFailed', { message: err.message }) }
    }
  }))
}

// item.exclusive는 "이 항목들은 같은 파일 하나를 두고 다툰다"는 표시다.
// TUI는 고르는 순간에 배타를 지키지만(state.mjs), --set은 목록을 통째로 받는다 —
// 둘을 함께 주면 나중 항목이 앞선 항목을 덮어써 성공한 것처럼 끝난다.
// 조용히 하나를 고르는 대신 어느 쪽을 원했는지 되묻는다.
export function assertExclusive(items, selectedIds) {
  const groups = new Map()
  for (const item of items) {
    if (!item.exclusive || !selectedIds.has(item.id)) continue
    groups.set(item.exclusive, [...(groups.get(item.exclusive) ?? []), item.id])
  }
  for (const ids of groups.values()) {
    if (ids.length > 1) throw new LocalizedError('error.exclusiveItems', { ids: ids.join(', ') })
  }
}

export function planChanges(states, selectedIds) {
  const changes = []
  for (const { item, status, result } of states) {
    const selected = selectedIds.has(item.id)
    if (selected && status === 'absent') changes.push({ item, action: 'install', state: result })
    else if (selected && status === 'partial') changes.push({ item, action: 'complete', state: result })
    else if (selected && status === 'stale') changes.push({ item, action: 'update', state: result })
    else if (!selected && status !== 'absent') changes.push({ item, action: 'uninstall', state: result })
  }
  // 제거를 먼저 한다 — 배타 항목끼리 갈아탈 때(skill.heydamir-unslop → skill.backnotprop-pstack) 같은 이름의
  // 스킬을 새 쪽이 깐 뒤에 옛 쪽 제거가 지워 버리는 것을 막는다.
  return [...changes.filter((c) => c.action === 'uninstall'), ...changes.filter((c) => c.action !== 'uninstall')]
}

// 이미 깔린 항목을 최신으로 올린다 — 갱신 단계(update)가 있는 항목만 든다.
// 갱신 경로가 없는 항목(원격 MCP·실행 때 @latest를 받는 MCP, 갱신 명령을 못 잰 항목)은 뺀다.
export function planRefresh(states) {
  return states
    .filter(({ item, status }) => item.canRefresh && (status === 'installed' || status === 'stale'))
    .map(({ item, result }) => ({ item, action: 'update', state: { ...result, refresh: true } }))
}

export async function apply(root, changes, { dryRun = false, log = console.log, t = createT('en'), onProgress = null, shouldStop = null } = {}) {
  const baseExec = makeExec(dryRun, log, t)
  const results = []
  const total = changes.length

  // 알림은 참고용이지 설치를 좌우하지 않는다. onProgress는 훗날 실제 렌더러가
  // 될 자리라(Task 11) 그 안의 버그가 던지면, notify를 감싸지 않는 한 예외가
  // apply()를 통째로 빠져나가 이미 디스크에 쓴 항목의 결과를 아무도 못 받는다.
  // command 단계 알림은 install/uninstall의 try 안에서 불리므로, 여기서 삼키지
  // 않으면 렌더링 버그가 그 항목의 설치 실패로 잘못 보고된다.
  const notify = (event) => {
    if (!onProgress) return
    try {
      onProgress({ total, ...event })
    } catch {
      // 무시한다 — 알림 실패로 설치를 멈추거나 결과를 뒤틀면 안 된다.
    }
  }

  // shouldStop도 같은 이유로 감싼다. 여기서 다시 던지면 UI 술어의 버그 하나가
  // 설치 전체를 중단시킨다 — 알림을 못 받는 것보다 더 나쁘다. 던지면 "멈추지
  // 않음"으로 취급해 계속 진행한다.
  const isStopRequested = () => {
    if (!shouldStop) return false
    try {
      return Boolean(shouldStop())
    } catch {
      return false
    }
  }

  for (let index = 0; index < total; index++) {
    const { item, action, state } = changes[index]

    // 중단은 **항목 경계에서만** 본다. 외부 명령을 중간에 죽이면 반쯤 설치된
    // 상태가 남는다 — 그래서 AbortSignal이 아니라 술어(predicate)다.
    if (isStopRequested()) {
      // skipped: true는 "시도조차 하지 않았다"는 뜻이다. ok는 성공하지 못했으니
      // false지만 실패는 아니다 — 소비자는 실패로 보고하거나 exitCode를 세우기
      // 전에 반드시 skipped를 먼저 확인해야 한다(!r.ok && !r.skipped).
      results.push({ item, action, ok: false, skipped: true })
      continue
    }

    notify({ index, item, action, phase: 'start' })
    const startedAt = Date.now()

    // 화면이 "지금 무엇이 도는가"를 보여 줄 수 있는 유일한 경로다.
    const exec = async (cmd, args, opts) => {
      notify({ index, item, action, phase: 'command', command: [cmd, ...args].join(' ') })
      return baseExec(cmd, args, opts)
    }

    // log까지 넘긴다 — 파일을 직접 쓰는 항목(MCP·design.md)은 exec를 거치지
    // 않아 dry-run에서 아무것도 보고하지 못했다. 결과줄은 ✔ 설치라고 찍히는데
    // 무엇이 바뀔지는 알 수 없는 상태였다.
    const ctx = { root, dryRun, exec, log, t, state }
    let result
    try {
      const fn = action === 'uninstall' ? item.uninstall : item.install
      const r = await fn.call(item, ctx)
      result = { item, action, ok: true, message: r?.message }
    } catch (err) {
      // LocalizedError는 .key를 들고 있다 — 구조체로 옮겨 담아야 표시하는
      // 쪽에서 toText로 활성 로케일에 맞게 다시 렌더할 수 있다. 그냥
      // err.message만 쓰면 LocalizedError.message는 항상 영어라 로케일이 섞인다.
      result = { item, action, ok: false, message: err.key ? msg(err.key, err.params) : err.message }
    }
    results.push(result)
    notify({ index, item, action, phase: 'done', ok: result.ok, ms: Date.now() - startedAt, message: result.message })
  }
  return results
}
