import { useCallback, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)

  const finish = useCallback(() => {
    document.documentElement.classList.remove('is-loading')
    setLoading(false)
  }, [])

  return (
    <>
      {loading && <Loader onDone={finish} />}
      <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}