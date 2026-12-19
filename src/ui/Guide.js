/**
 * 使用说明弹层。
 * 需求：首次打开要弹，刷新后也要再弹一次 —— 所以不做「只弹一次」的 localStorage 记忆，
 * 每次进站都主动弹出，用户点「开始参观」或按 Esc 关闭。
 */
export class Guide {
  constructor() {
    this.el = document.querySelector('#guide')
    this.openBtn = document.querySelector('#btn-guide')
    this.closeBtn = document.querySelector('#guide-close')
    this.backdrop = this.el?.querySelector('.guide-inner')

    this.openBtn?.addEventListener('click', () => this.show())
    this.closeBtn?.addEventListener('click', () => this.hide())

    // 点遮罩空白处也能关
    this.el?.addEventListener('click', (e) => {
      if (e.target === this.el) this.hide()
    })

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) this.hide()
    })
  }

  isOpen() {
    return Boolean(this.el && !this.el.hidden)
  }

  show() {
    if (!this.el) return
    this.el.hidden = false
    requestAnimationFrame(() => this.el.classList.add('is-open'))
    this.closeBtn?.focus({ preventScroll: true })
  }

  hide() {
    if (!this.el) return
    this.el.classList.remove('is-open')
    setTimeout(() => {
      this.el.hidden = true
    }, 240)
  }

  /** 首屏加载完成后再弹，避免和 loading 遮罩打架 */
  autoShow(delay = 420) {
    setTimeout(() => this.show(), delay)
  }
}
