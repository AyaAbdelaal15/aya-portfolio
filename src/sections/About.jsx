import Reveal from "../components/Reveal";

const facts = [
  {
    title: "Education",
    text: "BSc Computer Science and IT, Arab Open University, 2025",
  },
  { title: "Focus", text: "React, responsive and user-friendly interfaces" },
  {
    title: "Looking for",
    text: "A junior frontend role where I can learn and ship real features",
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-7 pt-28">
      <div className="grid items-center gap-14 md:grid-cols-[1.2fr_.8fr]">
        <Reveal>
          <h2 className="mb-5 font-serif text-[length:clamp(1.9rem,4.4vw,2.8rem)] font-bold leading-tight text-brand-dark">
            Junior Frontend Developer
          </h2>
          <p className="mb-4 max-w-[52ch] text-muted">
            I'm a Computer Science graduate passionate about building modern,
            responsive, and user-friendly web applications. I specialize in
            React.js and JavaScript, with hands-on experience building
            interactive interfaces, reusable components, integrating REST APIs,
            and managing application state and authentication. I enjoy turning
            ideas into functional web experiences, with a focus on clean code,
            responsive design, and smooth user interactions.
          </p>
          <p className="max-w-[52ch] text-muted">
            I care about clean, reusable components and interfaces that feel
            simple to use.
          </p>
        </Reveal>

        <div className="grid gap-3.5">
          {facts.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.12}>
              <div className="rounded-2xl border border-line bg-card/75 px-5 py-4 transition-transform duration-300 hover:translate-x-1.5">
                <b className="block font-serif text-brand-dark">{f.title}</b>
                <span className="text-[.93rem] text-muted">{f.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
