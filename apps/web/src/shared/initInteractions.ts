const CAROUSEL_ITEMS: Record<string, string> = {
  slider1: '4',
  slider2: '3',
  slider3: '3',
}

function upgradeOwlCarousels(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.owl-carousel').forEach((carousel) => {
    if (carousel.dataset.carouselReady === 'true') return

    const items = [...carousel.querySelectorAll(':scope > .item')]
    const config = CAROUSEL_ITEMS[carousel.id] ?? '3'

    carousel.classList.remove('owl-carousel', 'owl-theme', 'js')
    carousel.classList.add('news-carousel')
    carousel.dataset.carousel = config
    carousel.dataset.carouselReady = 'true'
    carousel.replaceChildren()

    const prev = document.createElement('button')
    prev.type = 'button'
    prev.className = 'news-carousel-prev'
    prev.setAttribute('aria-label', 'Previous')
    prev.innerHTML = "<i class='fa fa-angle-left'></i>"

    const track = document.createElement('div')
    track.className = 'news-carousel-track'

    const next = document.createElement('button')
    next.type = 'button'
    next.className = 'news-carousel-next'
    next.setAttribute('aria-label', 'Next')
    next.innerHTML = "<i class='fa fa-angle-right'></i>"

    items.forEach((item) => {
      item.classList.remove('item')
      item.classList.add('news-carousel-item')
      track.appendChild(item)
    })

    carousel.append(prev, track, next)
  })
}

function initCarousels(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.news-carousel').forEach((carousel) => {
    const track = carousel.querySelector<HTMLElement>('.news-carousel-track')
    const prev = carousel.querySelector<HTMLButtonElement>('.news-carousel-prev')
    const next = carousel.querySelector<HTMLButtonElement>('.news-carousel-next')
    if (!track || !prev || !next) return

    const updateButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth
      prev.disabled = track.scrollLeft <= 0
      next.disabled = track.scrollLeft >= maxScroll - 1
    }

    const scrollByPage = (direction: -1 | 1) => {
      track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' })
    }

    prev.addEventListener('click', () => scrollByPage(-1))
    next.addEventListener('click', () => scrollByPage(1))
    track.addEventListener('scroll', updateButtons, { passive: true })
    updateButtons()
  })
}

function initVideoPlayers(root: ParentNode) {
  const players = [
    ['#play-video', '[data-video-overlay="1"]', '#video'],
    ['#play-video_2', '[data-video-overlay="2"]', '#video_2'],
    ['#play-video_3', '[data-video-overlay="3"]', '#video_3'],
    ['#play-video_4', '[data-video-overlay="4"]', '#video_4'],
  ] as const

  players.forEach(([buttonSelector, overlaySelector, iframeSelector]) => {
    const button = root.querySelector<HTMLElement>(buttonSelector)
    if (!button || button.dataset.videoReady === 'true') return

    button.dataset.videoReady = 'true'
    button.addEventListener('click', (event) => {
      event.preventDefault()
      const overlay = root.querySelector<HTMLElement>(overlaySelector)
      const frame = root.querySelector<HTMLIFrameElement>(iframeSelector)

      if (overlay) {
        overlay.style.transition = 'opacity 0.3s ease'
        overlay.style.opacity = '0'
        window.setTimeout(() => {
          overlay.style.display = 'none'
        }, 300)
      }

      if (frame && !frame.src.includes('autoplay=1')) {
        frame.src += '&autoplay=1'
      }
    })
  })
}

function initAnimateBoxes(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('.animate-box').forEach((box) => {
    box.classList.add('fadeInUp', 'animated-fast')
  })
}

export function initInteractions(root: ParentNode = document) {
  upgradeOwlCarousels(root)
  initCarousels(root)
  initVideoPlayers(root)
  initAnimateBoxes(root)
}
