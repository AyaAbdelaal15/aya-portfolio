import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import useInView from '../hooks/useInView'

const groups = [
  {
    title: 'Frontend Development',
    icon: '</>',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap', 'Tailwind CSS', 'Responsive Web Design', 'Flexbox', 'CSS Grid'],
  },
  {
    title: 'React Development',
    icon: '⚛',
    items: ['React.js', 'React Hooks', 'React Router DOM', 'Context API', 'React Query', 'Reusable Components'],
    note: 'Hooks: useState, useEffect, useContext, useRef',
  },
  {
    title: 'APIs & Data Handling',
    icon: '{ }',
    items: ['Fetch API', 'REST API Integration', 'JSON', 'Local Storage', 'Firebase Authentication'],
  },
  {
    title: 'Tools & Design',
    icon: '✦',
    items: ['Git', 'GitHub', 'npm', 'Vite', 'Adobe Photoshop'],
  },
]

function SkillCard({ group, delay }) {
  const [ref, inView] = useInView()
  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="h-full rounded-3xl border border-line bg-card/75 p-7 shadow-[0_20px_40px_-26px_rgba(76,29,149,.5)] transition-transform duration-300 hover:-translate-y-1.5"
      >
        <div className="mb-5 flex items-center gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-sm font-bold text-white">
            {group.icon}
          </span>
          <h3 className="font-serif text-xl font-bold text-brand-dark">{group.title}</h3>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {group.items.map((item, i) => (
            <span key={item} className={`tag ${inView ? 'pop' : 'opacity-0'}`} style={{ '--i': i }}>
              {item}
            </span>
          ))}
        </div>

        {group.note && <p className="mt-4 text-sm text-muted">{group.note}</p>}
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-7 pt-28">
      <SectionTitle>Technical Skills</SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        {groups.map((g, i) => (
          <SkillCard key={g.title} group={g} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}