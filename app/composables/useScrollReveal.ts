import { onMounted, onUnmounted } from 'vue'

export const useScrollReveal = () => {
  let observer: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null

  const initReveal = () => {
    // 1. Cleanup existing observers
    if (observer) observer.disconnect()
    
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      })
    }, options)

    // 2. Observe initial elements
    const elements = document.querySelectorAll('.reveal-item')
    elements.forEach((el) => {
      // If already in view, show it immediately
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-visible')
      } else {
        observer?.observe(el)
      }
    })

    // 3. Watch for new elements (in case of dynamic loading or category switching)
    mutationObserver = new MutationObserver(() => {
      const currentElements = document.querySelectorAll('.reveal-item:not(.is-visible)')
      currentElements.forEach((el) => observer?.observe(el))
    })

    mutationObserver.observe(document.body, { childList: true, subtree: true })
  }

  onMounted(() => {
    // Initial call
    initReveal()
    // Backup call after 1s for slow networks
    setTimeout(initReveal, 1000)
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
    if (mutationObserver) mutationObserver.disconnect()
  })

  return {
    initReveal
  }
}
