import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(window.scrollY / h, 1) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const bar = 'absolute left-0 h-0.5 w-full rounded bg-brand-dark transition-all duration-300'

  return (
    <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-[74px] max-w-6xl items-center justify-between px-7">
        <a href="#home" aria-label="Aya Abdelaal, home" className="logo-mark">
            <img src="/aLogo.png" alt="" draggable="false" />
        </a>

        <ul
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-[74px] flex-col gap-1 border-b border-line bg-bg p-4 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-full px-5 py-2 font-medium transition-colors hover:bg-lav/60 ${
                  active === id ? 'bg-lav text-brand-dark' : ''
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="#contact" className="btn btn-fill hidden !py-2.5 md:inline-flex">
            Let’s Talk
          </a>

          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card md:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span className={`${bar} ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`${bar} top-1.5 ${open ? 'opacity-0' : ''}`} />
              <span className={`${bar} ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-pink to-brand"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  )
}