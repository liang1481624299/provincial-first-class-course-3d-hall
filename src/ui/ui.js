export function createUI({ units, onSelect, onPlay }) {
  const nav = document.querySelector('#nav')
  const card = document.querySelector('#card')
  const cardIndex = document.querySelector('#card-index-cn')
  const cardTitle = document.querySelector('#card-title')
  const cardSubtitle = document.querySelector('#card-subtitle')
  const cardPoints = document.querySelector('#card-points')
  const cardScript = document.querySelector('#card-script')
  const cardPlay = document.querySelector('#card-play')
  const cardClose = document.querySelector('#card-close')
  const toastEl = document.querySelector('#toast')
  const loading = document.querySelector('#loading')
  const guide = document.querySelector('#guide')
  const btnGuide = document.querySelector('#btn-guide')
  const guideClose = document.querySelector('#guide-close')

  let activeIndex = -1
  let currentUnit = null
  let toastTimer = 0

  // 底部导航
  const buttons = []
  const addButton = (label, sub, index) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'nav-btn'
    btn.innerHTML = `<span class="nav-cn">${label}</span><span class="nav-sub">${sub}</span>`
    btn.addEventListener('click', () => onSelect(index))
    nav.appendChild(btn)
    buttons.push({ btn, index })
    return btn
  }
  addButton('总览', 'OVERVIEW', -1)
  units.forEach((u, i) => addButton(u.title, u.subtitle, i))

  function setActive(index) {
    activeIndex = index
    for (const item of buttons) {
      item.btn.classList.toggle('is-active', item.index === index)
    }
  }

  function openCard(unitIndex) {
    const unit = units[unitIndex]
    currentUnit = unit
    cardIndex.textContent = unit.index
    cardTitle.textContent = unit.title
    cardSubtitle.textContent = unit.subtitle
    cardScript.textContent = unit.script
    cardPoints.innerHTML = ''
    for (const point of unit.points) {
      const li = document.createElement('li')
      li.textContent = point
      cardPoints.appendChild(li)
    }
    card.style.setProperty('--accent', unit.accent)
    card.hidden = false
    document.body.classList.add('card-open')
    requestAnimationFrame(() => card.classList.add('is-open'))
    cardPlay.textContent = '▶ 播放讲解'
  }

  function closeCard() {
    card.classList.remove('is-open')
    document.body.classList.remove('card-open')
    currentUnit = null
    setTimeout(() => {
      card.hidden = true
    }, 260)
  }

  function setPlayState(state) {
    if (!currentUnit) return
    const labels = {
      playing: '⏸ 暂停讲解',
      paused: '▶ 继续播放',
      ended: '▶ 重新播放',
      missing: '▶ 播放讲解（音频待接入）',
      idle: '▶ 播放讲解',
    }
    cardPlay.textContent = labels[state] || labels.idle
    cardPlay.classList.toggle('is-playing', state === 'playing')
  }

  function toast(message, duration = 2600) {
    toastEl.textContent = message
    toastEl.hidden = false
    clearTimeout(toastTimer)
    requestAnimationFrame(() => toastEl.classList.add('is-open'))
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-open')
      setTimeout(() => {
        toastEl.hidden = true
      }, 240)
    }, duration)
  }

  function setLoading(progress) {
    const bar = loading.querySelector('.loading-bar i')
    if (bar) bar.style.width = `${Math.round(progress * 100)}%`
  }

  function hideLoading() {
    setLoading(1)
    setTimeout(() => {
      loading.classList.add('is-hidden')
      setTimeout(() => {
        loading.hidden = true
      }, 520)
    }, 180)
  }

  cardClose.addEventListener('click', () => {
    closeCard()
    onSelect(-1)
  })

  cardPlay.addEventListener('click', () => {
    if (currentUnit) onPlay(currentUnit.id)
  })

  btnGuide.addEventListener('click', () => {
    guide.hidden = false
    requestAnimationFrame(() => guide.classList.add('is-open'))
  })
  guideClose.addEventListener('click', () => {
    guide.classList.remove('is-open')
    setTimeout(() => {
      guide.hidden = true
    }, 240)
  })

  window.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '5') {
      const i = Number(e.key) - 1
      if (i < units.length) onSelect(i)
    }
    if (e.key === '0' || e.key === 'Escape') {
      closeCard()
      onSelect(-1)
    }
    if (e.key === ' ' && currentUnit) {
      e.preventDefault()
      onPlay(currentUnit.id)
    }
  })

  return { setActive, openCard, closeCard, setPlayState, toast, setLoading, hideLoading }
}
