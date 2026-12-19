import './home.css'
import { entryHref, gateState } from '../gate/gate.js'

const $ = (sel) => document.querySelector(sel)

async function hydrateStats() {
  try {
    const res = await fetch(new URL('data/meta.json', document.baseURI))
    if (!res.ok) throw new Error(String(res.status))
    const meta = await res.json()

    const gailun = meta.courses?.find((c) => c.id === 'gailun')
    const lishi = meta.courses?.find((c) => c.id === 'lishi')

    $('#stat-gailun').textContent = gailun ? `${gailun.lectures} 讲` : '—'
    $('#stat-lishi').textContent = lishi ? `${lishi.lectures} 讲` : '—'
    $('#stat-library').textContent = meta.library ? `${meta.library} 项` : '—'
    $('#stat-ear').textContent = meta.ear ? `${meta.ear} 段` : '—'
  } catch {
    for (const id of ['#stat-gailun', '#stat-lishi', '#stat-library', '#stat-ear']) {
      $(id).textContent = '—'
    }
  }
}

function hydrateGate() {
  const state = gateState()
  const href = entryHref('hall.html')

  $('#enter-hall').href = href
  $('#nav-hall').href = href

  const note = $('#gate-note')
  note.textContent = state.peak
    ? '现在是上课/集中时段：点进去会先进排队页，按间隔放行，避免整班同时加载 3D 场景。'
    : '当前不是高峰时段，可以直接进厅，无需排队。'
  note.dataset.tone = state.tone

  $('#foot-state').textContent = state.label
}

hydrateStats()
hydrateGate()
