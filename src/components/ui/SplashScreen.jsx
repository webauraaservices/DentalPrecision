import { useEffect, useState } from 'react'

function SplashScreen() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const duration = 2000
    const interval = 20
    const step = 100 / (duration / interval)
    let count = 0

    const timer = setInterval(() => {
      count += step
      if (count >= 100) {
        count = 100
        clearInterval(timer)
        setTimeout(() => {
          setIsVisible(false)
        }, 500)
      }
      setProgress(Math.floor(count))
    }, interval)

    return () => clearInterval(timer)
  }, [])

  return (
    <div
      className={`fixed inset-0 z-[100] bg-white flex flex-col justify-end p-margin-desktop transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-start gap-4">
        <span className="font-display-xl text-display-xl mb-8" id="splash-counter">
          {progress.toString().padStart(3, '0')}
        </span>
        <div className="flex items-center gap-4">
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary">
            Precision Oral Care Loading
          </span>
          <div className="w-12 h-[1px] bg-primary" />
        </div>
      </div>
    </div>
  )
}

export default SplashScreen
