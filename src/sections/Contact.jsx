import Reveal from '../components/Reveal'
import { profile } from '../data/profile'

const iconClass = 'grid h-12 w-12 place-items-center rounded-full bg-brand-dark text-white transition-transform duration-300 hover:-translate-y-1.5 hover:scale-110'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-7 pt-28">
      <Reveal>
        <div className="rounded-[2rem] border border-line bg-gradient-to-br from-lav/80 to-[#ffe0ec]/80 px-7 py-16 text-center">
          <h2 className="mb-3 font-serif text-[length:clamp(2rem,5vw,3rem)] font-bold text-brand-dark">
            Get in touch
          </h2>
          <p className="mx-auto mb-7 max-w-[420px] text-muted">
            Feel free to reach out. I’d love to hear from you!
          </p>

          <a href={`mailto:${profile.email}`} className="btn btn-fill">
            Say hello
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>

          <div className="mt-8 flex justify-center gap-3.5">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconClass}>
              <svg viewBox="0 0 16 16" className="h-[22px] w-[22px] fill-current">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 014 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
<a
  href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hi Aya, I saw your portfolio and I’d like to talk with you.')}`}
  target="_blank"
  rel="noreferrer"
  aria-label="WhatsApp"
  className={iconClass}
>
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-current">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
</a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconClass}>
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-current">
                <path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4.5 7v.1L12 12.8 19.5 7.1V7z" />
              </svg>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}