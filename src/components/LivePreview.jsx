import { useEffect, useRef, useState } from 'react'

// الموقع بيترسم بعرض 1280px وبيتصغّر ليناسب الكارت (294px)
const W = 1280
const H = 800
const SCALE = 294 / 1280

export default function LivePreview({ url, title }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // أول ما الكارت يقرب من الشاشة نبدأ التحميل، وبعدها نسيبه محمّل
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { root: el.closest('[data-carousel]'), rootMargin: '0px 350px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0">
      {started && (
        <iframe
          src={url}
          title={`${title} live preview`}
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          style={{ width: W, height: H, transform: `scale(${SCALE})` }}
          className={`pointer-events-none absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}