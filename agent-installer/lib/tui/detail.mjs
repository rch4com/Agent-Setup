// 상세 패널 — 커서가 놓인 항목의 전문을 여러 줄로 편다.
// 순수 함수 모듈이다. 색도 커서도 터미널도 모른다 — render.mjs가 배치하고 칠한다.
//
// rows.mjs를 import 하지 않는 것이 규칙이다. render.mjs가 이 모듈을 쓰므로,
// 여기서 rows를 끌어오면 render → detail → rows 방향이 생겨 rows.mjs가 순수
// 렌더 층의 의존성이 된다. 그래서 사유 그룹핑이 rows가 아니라 여기 있고,
// rows.mjs가 반대로 여기서 가져다 쓴다.
import { toText, createT } from '../i18n/index.mjs'
import { categoryLabel } from '../design-md/flow.mjs'
import { cut, labelWidth, pad, width, wrap } from '../width.mjs'

// 미배선 사유를 **같은 사유끼리** 묶는다. 사유 하나가 CLI 아홉 개에 그대로
// 반복되면 줄만 길어지고 "무엇이 왜 빠졌는가"는 오히려 묻힌다.
// 사유가 둘 이상이면(ponytail처럼) 갈래가 그대로 보인다.
export function unsupportedGroups(item, t) {
  const entries = Object.entries(item?.unsupported ?? {})
  if (entries.length === 0) return []
  const byReason = new Map()
  for (const [cli, why] of entries) {
    const text = toText(t, why)
    if (!byReason.has(text)) byReason.set(text, [])
    byReason.get(text).push(cli)
  }
  return [...byReason].map(([why, clis]) => ({ clis, why }))
}

// 왼쪽 라벨 열('배선'·'미배선'·'출처'·'미리보기'·'대상 파일')의 폭. 로케일마다
// 길이가 달라 상수로 박으면 열이 어긋나므로 그 로케일의 실제 라벨에서 뽑는다.
//
// **이 열에 놓이는 라벨을 하나도 빠뜨리면 안 된다.** 예전에는 배선·미배선만
// 재서, 한국어의 '미리보기'(8칸)가 폭 7의 열에 들어가 '미리…'로 잘렸다 —
// pad는 넘치는 글을 cut으로 버리기 때문에 조용히 사라진다.
const LEAD_KEYS = ['detail.wired', 'detail.unwired', 'detail.provider', 'detail.preview', 'detail.target']

function leadWidth(t) {
  return labelWidth(t, LEAD_KEYS) + 1
}

function headLine(row, w, t) {
  const item = row.item
  // item.scope는 오늘 모든 항목 종류가 채운다 — 그래도 이 값 하나로 화면
  // 전체가 죽을 수는 없다. t()는 모르는 키에 던지고(i18n/index.mjs) 이
  // 함수는 render() 안에서 돈다 — 항목 하나의 결손이 패널 하나가 아니라
  // TUI 전체를 끌고 내려간다.
  const bits = [item.category, item.scope ? t(`detail.scope.${item.scope}`) : null, t(`status.${row.status}`)]
  return cut(`${item.label}   ${bits.filter(Boolean).join(' · ')}`, w)
}

// CLI 이름 나열(a·b·c)을 이름 경계에서만 접는다. width.wrap은 공백에서만
// 끊어, 공백 없는 나열은 낱말 중간(`ant` / `igravity`)에서 갈라졌다.
function wrapNames(names, limit) {
  const lines = []
  let cur = ''
  for (const name of names) {
    const next = cur ? `${cur}·${name}` : name
    if (cur && width(next) > limit) {
      lines.push(cur)
      cur = name
    } else {
      cur = next
    }
  }
  if (cur) lines.push(cur)
  return lines
}

function wiredLines(item, w, lead, t) {
  const supports = item.supports ?? []
  if (supports.length === 0) return []
  // 설치는 각 CLI의 명령이 맡아 이 설치기가 쓰는 설정 파일이 없다 — 이름만
  // ·로 이어 접는다(미배선과 같은 꼴).
  return wrapNames(supports, Math.max(1, w - lead - 2)).map((line, i) =>
    cut(`${i === 0 ? pad(t('detail.wired'), lead) : ' '.repeat(lead)}${i === 0 ? '✔ ' : '  '}${line}`, w))
}

function unwiredLines(item, w, lead, t) {
  const out = []
  unsupportedGroups(item, t).forEach((group, i) => {
    const head = i === 0 ? pad(t('detail.unwired'), lead) : ' '.repeat(lead)
    // 미배선 CLI 이름도 같은 규칙으로 접는다 — 여럿을 한 줄에 두면 좁은 화면에서 뒤가 잘린다.
    wrapNames(group.clis, Math.max(1, w - lead - 2)).forEach((line, j) => {
      out.push(cut(`${j === 0 ? head : ' '.repeat(lead)}${j === 0 ? '✖ ' : '  '}${line}`, w))
    })
    // 사유는 한 칸 더 들여 이어 붙인다. 첫 줄만 └를 달아 어느 CLI 묶음의
    // 사유인지 눈으로 잇는다.
    wrap(group.why, Math.max(1, w - lead - 3)).forEach((line, j) => {
      out.push(cut(`${' '.repeat(lead + 1)}${j === 0 ? '└ ' : '  '}${line}`, w))
    })
  })
  return out
}

function agentLines(row, w, t, warn) {
  const item = row.item
  const lead = leadWidth(t)
  const out = [headLine(row, w, t)]
  // 대상 파일은 note보다 먼저 낸다 — MCP의 배선표가 "어느 파일에 쓰이나"를
  // 답하는 자리와 같은 몫이고, 산문보다 먼저 눈에 들어와야 한다.
  if (item.target) out.push(cut(`${pad(t('detail.target'), lead)}${item.target}`, w))
  // 주의 문구는 note보다 먼저 낸다 — 패널이 낮아 뒤가 잘려도 이 줄은 남아야 한다.
  const caution = `item.${item.id}.caution`
  if (t.has?.(caution)) out.push(...wrap(t(caution), w).map(warn))
  if (item.note) out.push(...wrap(t(item.note), w))
  if (row.statusDetail) out.push(...wrap(row.statusDetail, w))
  out.push(...wiredLines(item, w, lead, t))
  out.push(...unwiredLines(item, w, lead, t))
  // 사용 예시는 배선표 뒤에 둔다 — 좁은 패널에서 잘려도 배선 정보가 먼저 보인다.
  const usage = `item.${item.id}.usage`
  if (t.has?.(usage)) out.push(...wrap(t(usage), w))
  return out
}

function designLines(row, w, t) {
  const item = row.item
  const lead = leadWidth(t)
  const bits = [item.category, categoryLabel(t, item.designCategory), t(`status.${row.status}`)]
  const out = [cut(`${item.label}   ${bits.filter(Boolean).join(' · ')}`, w)]
  if (item.providerId) out.push(cut(`${pad(t('detail.provider'), lead)}${item.providerId}`, w))
  const target = row.previewTarget ?? item.webUrl ?? item.previewPath
  if (target) out.push(cut(`${pad(t('detail.preview'), lead)}${target}`, w))
  if (item.description) out.push(...wrap(item.description, w))
  return out
}

// 액션 행은 체크 대상이 아니라 실행 대상이다 — 배선표가 없다.
function actionLines(row, w) {
  return [cut(row.label, w), ...wrap(row.fullHint ?? row.hint ?? '', w)]
}

// 행 하나와 지면 크기를 받아 줄 배열을 돌려준다. 색도 커서도 모른다 — 주의 줄을
// 강조하는 법(warn)은 render가 넘긴다. 폭을 잰 뒤 줄마다 적용한다.
export function detailLines(row, { width: columns = 80, height = 8, t = createT('en'), warn = (line) => line } = {}) {
  if (!row || height <= 0) return []
  const w = Math.max(20, columns)
  const lines = row.kind === 'action'
    ? actionLines(row, w)
    : row.item?.category === 'design' ? designLines(row, w, t) : agentLines(row, w, t, warn)

  if (lines.length <= height) return lines
  // 넘치면 조용히 자르지 않는다 — 남은 줄 수와 펼치는 길을 함께 알린다.
  // 안내줄이 한 줄을 차지하므로 본문은 height - 1줄만 쓴다. height===1이면
  // 그 한 줄조차 없어 안내줄 하나가 전부를 대신하고, 그때는 "한 줄 빼고 남은
  // 수"가 아니라 "전부"를 세어야 거짓말이 되지 않는다.
  const room = height - 1
  const marker = cut(t('detail.more', { count: lines.length - Math.max(0, room) }), w)
  return room <= 0 ? [marker] : [...lines.slice(0, room), marker]
}
