import './queue.css'
import { GATE, claimSlot, isPeak, markEntered } from './gate.js'

const params = new URLSearchParams(location.search)
const target = params.get('to') || 'hall.html'
const forced = params.get('queue') === '1'

const $ = (sel) => document.querySelector(sel)

const statusEl = $('#status')
const aheadEl = $('#ahead')
const waitEl = $('#wait')
const progressEl = $('#progress')
const hintEl = $('#hint')
const skipEl = $('#skip')
const intervalEl = $('#interval')

intervalEl.textContent = (GATE.interval / 1000).toFixed(1)
skipEl.href = target

/** 直通：非高峰且没被强制排队，0.6 秒后自动进站 */
function passThrough(message) {
  statusEl.textContent = message
  statusEl.classList.add('is-free')
  aheadEl.textContent = '0'
  waitEl.textContent = '无需等待'
  progressEl.style.width = '100%'
  markEntered()
  setTimeout(() => {
    location.replace(target)
  }, 600)
}

function formatWait(ms) {
  if (ms < 1000) return '即将放行'
  return `${Math.ceil(ms / 1000)} 秒`
}

function runQueue(slot) {
  const total = Math.max(slot.waitMs, 1200)
  const startedAt = performance.now()

  statusEl.textContent = '排队中 · 请保持本页打开'
  aheadEl.textContent = String(slot.ahead)
  waitEl.textContent = formatWait(slot.waitMs)

  // 兜底：8 秒还没跳走，说明脚本或跳转被拦了，给一个手点入口
  setTimeout(() => {
    skipEl.hidden = false
  }, 8000)

  function tick() {
    const elapsed = performance.now() - startedAt
    const ratio = Math.min(1, elapsed / total)
    progressEl.style.width = `${Math.round(ratio * 100)}%`

    const left = Math.max(0, slot.waitMs - elapsed)
    waitEl.textContent = formatWait(left)
    aheadEl.textContent = String(Math.max(0, Math.ceil(left / GATE.interval)))
    hintEl.textContent =
      ratio > 0.65
        ? '快到了，场景与音频正在预取，进站后应能直接开始漫游。'
        : '排队期间不占用带宽，可以让前面的人先加载 3D 场景与讲解音频。'

    if (ratio >= 1) {
      statusEl.textContent = '轮到你了 · 正在进入展厅'
      markEntered()
      setTimeout(() => {
        location.replace(target)
      }, 450)
      return
    }
    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

if (isPeak() || forced) {
  let slot = claimSlot()
  // 强制演示（?queue=1）时至少走 8 秒，否则一个空队列会瞬间放行，看不到排队过程
  if (forced && slot.waitMs < 8000) {
    slot = { waitMs: 8000, ahead: 3, at: Date.now() + 8000 }
  }
  runQueue(slot)
} else {
  passThrough('当前非高峰时段 · 通道畅通')
}
