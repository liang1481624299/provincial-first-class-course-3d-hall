/**
 * 讲解音频控制器
 * 音频统一放在 public/audio/<unitId>.mp3（预生成，静态托管）。
 * 文件缺失时不会报错卡住，而是回落到“讲解词字幕”展示。
 */
export function createAudio({ onState, onMissing }) {
  const el = new Audio()
  el.preload = 'auto'
  let currentId = null

  const audioUrl = (id) => new URL(`${import.meta.env.BASE_URL}audio/${id}.mp3`, document.baseURI).href

  el.addEventListener('play', () => onState?.('playing', currentId))
  el.addEventListener('pause', () => onState?.('paused', currentId))
  el.addEventListener('ended', () => onState?.('ended', currentId))
  el.addEventListener('error', () => {
    if (!currentId) return
    onState?.('missing', currentId)
    onMissing?.(currentId)
  })

  async function toggle(id) {
    if (currentId === id) {
      if (el.paused) {
        try {
          await el.play()
        } catch {
          onState?.('missing', currentId)
          onMissing?.(currentId)
        }
      } else {
        el.pause()
      }
      return
    }

    stop()
    currentId = id
    el.src = audioUrl(id)
    el.currentTime = 0
    try {
      await el.play()
    } catch {
      onState?.('missing', id)
      onMissing?.(id)
    }
  }

  function stop() {
    if (!el.paused) el.pause()
    currentId = null
    onState?.('idle', null)
  }

  return { toggle, stop }
}
