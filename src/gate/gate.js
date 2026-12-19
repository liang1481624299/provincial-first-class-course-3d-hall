/**
 * 入场闸门配置（高峰分流）。
 *
 * ⚠️ 现状说明：这里是纯前端实现 —— 靠浏览器本地时间 + localStorage 做一个「本地排队」，
 * 同一台机器/同一浏览器多开标签页时会真的按顺序放行，但它看不到别的用户。
 * 要让全班同时进来时真的限流，需要把 localStorage 换成服务端计数器
 * （一个 JSON 接口 + KV/Redis 即可，接口只要 GET/POST 一个 next-slot 时间戳）。
 * 页面上的文案也如实写了这一点，不假装成真实并发控制。
 */
export const GATE = {
  room: 'hall',
  /** 每 2.6 秒放行一位 */
  interval: 2600,
  /** 一次排队最多等多久，超过就直接放行，避免学生被卡在门口 */
  maxWait: 45000,
  /** 进入后这段时间内重复进入不再排队 */
  cooldown: 8 * 60 * 1000,
  /** 高峰时段：上课与集中自习时段（周一至周五） */
  peakWindows: [
    { days: [1, 2, 3, 4, 5], from: 8 * 60 + 20, to: 11 * 60 + 50 },
    { days: [1, 3, 5], from: 13 * 60 + 50, to: 17 * 60 + 20 },
  ],
}

const MINUTES = (d) => d.getHours() * 60 + d.getMinutes()

export function isPeak(date = new Date()) {
  const day = date.getDay()
  const now = MINUTES(date)
  return GATE.peakWindows.some((w) => w.days.includes(day) && now >= w.from && now < w.to)
}

/** 当前状态文案，首页与排队页共用 */
export function gateState(date = new Date()) {
  return isPeak(date)
    ? { peak: true, label: '高峰时段 · 需排队入场', tone: 'busy' }
    : { peak: false, label: '通道畅通 · 直接入场', tone: 'free' }
}

/**
 * 计算「我的入场时间」：读取本地队列游标，向后顺延一个间隔。
 * 返回 { waitMs, ahead, at }
 */
export function claimSlot(now = Date.now()) {
  const key = `gate:${GATE.room}`
  let cursor = now

  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const saved = JSON.parse(raw)
      if (typeof saved.nextSlot === 'number') cursor = Math.max(now, saved.nextSlot)
    }
  } catch {
    /* 隐私模式下读不到 localStorage，退化成本次直接放行 */
  }

  const at = Math.min(cursor, now + GATE.maxWait)
  const ahead = Math.max(0, Math.round((at - now) / GATE.interval))

  try {
    localStorage.setItem(key, JSON.stringify({ nextSlot: at + GATE.interval }))
  } catch {
    /* 忽略 */
  }

  return { waitMs: Math.max(0, at - now), ahead, at }
}

/** 记录已入场，cooldown 内不再排队 */
export function markEntered(now = Date.now()) {
  try {
    localStorage.setItem(`gate:${GATE.room}:entered`, String(now))
  } catch {
    /* 忽略 */
  }
}

export function recentlyEntered(now = Date.now()) {
  try {
    const at = Number(localStorage.getItem(`gate:${GATE.room}:entered`) || 0)
    return at > 0 && now - at < GATE.cooldown
  } catch {
    return false
  }
}

/** 首页 CTA 用：决定是直连展厅还是先排队 */
export function entryHref(target = 'hall.html') {
  const params = new URLSearchParams(location.search)
  const force = params.get('queue') === '1'
  if (force || (isPeak() && !recentlyEntered())) {
    return `queue.html?to=${encodeURIComponent(target)}`
  }
  return target
}
