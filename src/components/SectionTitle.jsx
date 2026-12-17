import useInView from '../hooks/useInView'

export default function SectionTitle({ children }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`title ${inView ? 'in' : ''}`}>
      <h2 className="font-serif text-[length:clamp(1.7rem,4vw,2.3rem)] font-bold text-brand-dark">
        {children}
      </h2>
    </div>
  )
}