import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-7 pb-9 pt-14 text-sm text-muted">
      <span>
        <b className="mr-3 font-serif text-xl text-brand-dark">Aya.</b>
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </span>
      <span>
        Made with <span className="inline-block animate-pulse text-pink">♥</span> by Aya
      </span>
    </footer>
  )
}