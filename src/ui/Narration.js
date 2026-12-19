/**
 * 讲解音频：public/audio/<unitId>.mp3
 * 文件缺失不报错、不卡住，回落成“讲解词字幕”并在卡片上提示。
 */
export class Narration {
  constructor({ onState, onMissing }) {
    this.onState = onState
    this.onMissing = onMissing

    this.el = new Audio()
    this.el.preload = 'auto'
    this.currentId = null

    this.el.addEventListener('play', () => this.onState?.('playing', this.currentId))
    this.el.addEventListener('pause', () => this.onState?.('paused', this.currentId))
    this.el.addEventListener('ended', () => this.onState?.('ended', this.currentId))
    this.el.addEventListener('error', () => {
      if (!this.currentId) return
      this.onState?.('missing', this.currentId)
      this.onMissing?.(this.currentId)
    })
  }

  url(id) {
    return new URL(`${import.meta.env.BASE_URL}audio/${id}.mp3`, document.baseURI).href
  }

  async toggle(id) {
    if (this.currentId === id) {
      if (this.el.paused) {
        try {
          await this.el.play()
        } catch {
          this.onState?.('missing', this.currentId)
          this.onMissing?.(this.currentId)
        }
      } else {
        this.el.pause()
      }
      return
    }

    this.stop()
    this.currentId = id
    this.el.src = this.url(id)
    this.el.currentTime = 0
    try {
      await this.el.play()
    } catch {
      this.onState?.('missing', id)
      this.onMissing?.(id)
    }
  }

  stop() {
    if (!this.el.paused) this.el.pause()
    this.currentId = null
    this.onState?.('idle', null)
  }
}
