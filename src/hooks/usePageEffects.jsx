import { useEffect } from 'react'

export function usePageEffects() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-up')
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
        }
      })
    }, observerOptions)

    revealElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.pageYOffset
      const images = document.querySelectorAll('.mask-image')
      images.forEach((img) => {
        img.style.transform = `translateY(${scrolled * 0.5}px)`
      })
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}
