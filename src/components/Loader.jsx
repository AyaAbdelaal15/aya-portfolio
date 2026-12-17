import { useEffect, useRef, useState } from 'react'

const MIN = 1400 // أقل وقت للعرض (علشان متبانش وميضة)
const MAX = 8000 // أقصى وقت، بعده نكمل حتى لو في حاجة لسه بتحمل

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const value = useRef(0)

  useEffect(() => {
    let raf
    let timer
    let ready = false
    let finished = false
    const start = performance.now()

    // بنستنى الخطوط + تحميل الصفحة + اللوجو
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
    const page =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener('load', r, { once: true }))
    const logo = new Promise((r) => {
      const img = new Image()
      img.onload = img.onerror = r
      img.src = '/logo.png'
    })
    Promise.all([fonts, page, logo]).then(() => { ready = true })

    const tick = (now) => {
      const t = now - start
      // يقرب من 90% تدريجياً، ولما كله يجهز يكمّل 100%
      const target = (ready && t > MIN) || t > MAX ? 100 : 90 * (1 - Math.exp(-t / 900))
      value.current += (target - value.current) * 0.1
      if (target === 100 && value.current > 99.4) value.current = 100
      setProgress(value.current)

      if (value.current === 100 && !finished) {
        finished = true
        setLeaving(true)
        timer = setTimeout(onDone, 1000)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [onDone])

  return (
    <div className={`loader ${leaving ? 'leaving' : ''}`} role="status" aria-label="Loading">
      <div className="loader-inner">
        <div className="loader-logo">
          <svg className="loader-ring" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f3a6c8" />
                <stop offset="1" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <circle className="track" cx="60" cy="60" r="56" />
            <circle className="arc" cx="60" cy="60" r="56" />
          </svg>
          <img src="/logo.png" alt="" draggable="false" />
        </div>

        <div className="loader-bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <span className="loader-pct">{Math.round(progress)}%</span>
      </div>
    </div>
  )
}