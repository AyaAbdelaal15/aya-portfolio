import { useState } from 'react'
import { slugify } from '../data/slugify'

export default function ProjectCard({ project }) {
  const { title, tag, description, stack = [], live, github, image, gradient } = project
  const [failed, setFailed] = useState(false)
  const src = image || `/projects/${slugify(title)}.jpg`
  const host = live ? live.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'coming-soon'

  return (
    <article className="group flex w-[320px] shrink-0 flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-[0_20px_40px_-26px_rgba(76,29,149,.5)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_50px_-24px_rgba(124,58,237,.6)]">
      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-xl border border-line bg-bg">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <i className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-lav px-3 py-0.5 text-[10px] text-muted">
              {host}
            </span>
          </div>

          <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${gradient}`}>
            <div className="absolute inset-0 grid place-items-center font-serif text-2xl font-bold text-[#4c1d95]/70">
              {title}
            </div>
            {!failed && (
              <img
                src={src}
                alt={`${title} preview`}
                draggable={false}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-serif text-2xl font-bold text-brand-dark">{title}</h3>
          <span className="rounded-full bg-lav px-3 py-1 text-xs font-bold text-brand-dark">{tag}</span>
        </div>
        <p className="text-[.95rem] text-muted">{description}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {stack.map((s) => (
            <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{s}</span>
          ))}
        </div>

        <div className="mt-auto flex gap-5 pt-4 text-sm font-bold text-brand">
          {live && <a href={live} target="_blank" rel="noreferrer" draggable={false} className="hover:underline">Live Demo ↗</a>}
          {github && <a href={github} target="_blank" rel="noreferrer" draggable={false} className="hover:underline">GitHub</a>}
          {!live && !github && <span className="font-medium text-muted">Links coming soon</span>}
        </div>
      </div>
    </article>
  )
}