import { useEffect, useRef } from 'react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'

const SPEED = 40          // سرعة الحركة التلقائية (بيكسل في الثانية)
const GAP = 28
const STEP = 320 + GAP    // عرض الكارت + المسافة (خطوة السهم)

// 3 نسخ علشان الدوران يبقى متصل من الناحيتين
const base = projects.length < 6 ? [...projects, ...projects] : projects
const items = [...base, ...base, ...base]

function Arrow({ dir, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir < 0 ? 'Previous projects' : 'Next projects'}
      className={`absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-card text-brand-dark shadow-lg backdrop-blur transition hover:scale-110 hover:bg-fill1 hover:text-white ${
        dir < 0 ? 'left-3 md:left-6' : 'right-3 md:right-6'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
        <path d={dir < 0 ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
      </svg>
    </button>
  )
}

export default function Projects() {
  const trackRef = useRef(null)
  const s = useRef({
    pos: 0, ready: false, hover: false, focus: false, drag: false,
    pauseUntil: 0, startX: 0, startScroll: 0, moved: 0, captured: false,
  })

  const pause = (ms) => { s.current.pauseUntil = performance.now() + ms }

  // الحركة التلقائية + الدوران المتصل
  useEffect(() => {
    const el = trackRef.current
    const st = s.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let last = performance.now()

    const tick = (now) => {
      const dt = Math.min(now - last, 64)
      last = now
      const unit = (el.scrollWidth + GAP) / 3 // عرض نسخة واحدة

      if (unit > GAP) {
        if (!st.ready) { el.scrollLeft = unit; st.pos = unit; st.ready = true }

        const auto = !reduce && !st.hover && !st.focus && !st.drag && now > st.pauseUntil
        if (auto) {
          st.pos += (SPEED * dt) / 1000
          el.scrollLeft = st.pos
        } else {
          st.pos = el.scrollLeft
        }

        if (st.pos >= unit * 2) {
          st.pos -= unit; el.scrollLeft = st.pos; st.startScroll -= unit
        } else if (st.pos < unit - 2) {
          st.pos += unit; el.scrollLeft = st.pos; st.startScroll += unit
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const go = (dir) => {
    pause(2500)
    trackRef.current.scrollBy({ left: dir * STEP, behavior: 'smooth' })
  }

  // سحب بالماوس (الموبايل بيسحب لوحده بالإصبع)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const st = s.current
    st.drag = true; st.moved = 0; st.captured = false
    st.startX = e.clientX; st.startScroll = trackRef.current.scrollLeft
  }
  const onPointerMove = (e) => {
    const st = s.current
    if (!st.drag) return
    const dx = e.clientX - st.startX
    if (Math.abs(dx) > 5 && !st.captured) {
      trackRef.current.setPointerCapture(e.pointerId)
      st.captured = true
    }
    st.moved = Math.max(st.moved, Math.abs(dx))
    trackRef.current.scrollLeft = st.startScroll - dx
  }
  const endDrag = () => {
    if (!s.current.drag) return
    s.current.drag = false
    pause(1500)
  }
  // لو كان سحب، منفتحش اللينك بالغلط
  const onClickCapture = (e) => {
    if (s.current.moved > 5) {
      e.preventDefault(); e.stopPropagation(); s.current.moved = 0
    }
  }

  return (
    <section id="projects" className="pt-28">
      <SectionTitle>My Projects</SectionTitle>
      <Reveal>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          className="relative"
          onMouseEnter={() => { s.current.hover = true }}
          onMouseLeave={() => { s.current.hover = false; pause(600); if (!s.current.captured) endDrag() }}
          onFocus={() => { s.current.focus = true }}
          onBlur={() => { s.current.focus = false }}
        >
          <Arrow dir={-1} onClick={() => go(-1)} />

          <div
            ref={trackRef}
            data-carousel
            className="carousel"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={onClickCapture}
            onTouchStart={() => pause(3000)}
            onWheel={() => pause(1500)}
          >
            <div className="carousel-track">
              {items.map((p, i) => (
                <ProjectCard key={`${p.title}-${i}`} project={p} />
              ))}
            </div>
          </div>

          <Arrow dir={1} onClick={() => go(1)} />
        </div>
      </Reveal>
    </section>
  )
}