import { useRef } from "react";

export default function Hero() {
  const stageRef = useRef(null);

  // حركة الـ parallax مع الماوس
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const el = stageRef.current;
    el.style.setProperty(
      "--mx",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    el.style.setProperty(
      "--my",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };

  return (
    <section
      id="home"
      onPointerMove={handleMove}
      className="mx-auto grid min-h-[calc(100svh-74px)] max-w-6xl items-center gap-6 px-7 py-8 md:grid-cols-[1.05fr_.95fr]"
    >
      <div>
        <h1 className="font-serif text-[length:clamp(2.7rem,6.4vw,4.6rem)] font-bold leading-[1.08] text-brand-dark">
          <span className="w" style={{ "--i": 0 }}>
            Hello,
          </span>{" "}
          <span className="w" style={{ "--i": 1 }}>
            I’m
          </span>{" "}
          <span className="script">
            Aya
            <svg
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="absolute -bottom-2.5 left-0 h-3.5 w-full overflow-visible"
            >
              <path pathLength="1" d="M2 10 C50 1 130 1 198 8" />
            </svg>
          </span>
          <span className="mt-1.5 block text-[0.72em]">
            <span className="w" style={{ "--i": 4 }}>
              Frontend
            </span>{" "}
            <span className="w" style={{ "--i": 5 }}>
              Developer
            </span>
          </span>
        </h1>

        <p
          className="rise mb-8 mt-6 max-w-[440px] text-lg text-muted"
          style={{ animationDelay: ".9s" }}
        >
          I build responsive, user-friendly web experiences with React and
          modern technologies.
        </p>

        <div
          className="rise flex flex-wrap gap-3.5"
          style={{ animationDelay: "1.05s" }}
        >
          <a href="#projects" className="btn btn-fill">
            View Projects
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current stroke-2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="/Aya-Abdelaal-CV.pdf" download className="btn">
            Download CV
          </a>
        </div>
      </div>

      {/* الرسمة */}
      <div
        ref={stageRef}
        className="stage relative mx-auto w-full max-w-[520px]"
        aria-hidden="true"
      >
        <svg className="lap block h-auto w-full" viewBox="0 0 460 380">
          <defs>
            <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#efe4ff" />
              <stop offset="1" stopColor="#cdb4f5" />
            </linearGradient>
            <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4c1d95" />
              <stop offset="1" stopColor="#2e1065" />
            </linearGradient>
            <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e3d4fb" />
              <stop offset="1" stopColor="#b79ae8" />
            </linearGradient>
            <filter id="gl" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <ellipse cx="230" cy="330" rx="205" ry="42" fill="url(#pl)" />
          <ellipse
            cx="230"
            cy="322"
            rx="170"
            ry="32"
            fill="#f6efff"
            opacity=".8"
          />
          <g className="bob">
            <rect
              x="92"
              y="48"
              width="276"
              height="190"
              rx="14"
              fill="#6d3fc4"
            />
            <rect
              x="101"
              y="57"
              width="258"
              height="172"
              rx="8"
              fill="url(#sc)"
            />
            <g filter="url(#gl)" stroke="#38e1ff" fill="none" strokeWidth="3">
              <g className="atom">
                <ellipse cx="230" cy="143" rx="52" ry="19" />
                <ellipse
                  cx="230"
                  cy="143"
                  rx="52"
                  ry="19"
                  transform="rotate(60 230 143)"
                />
                <ellipse
                  cx="230"
                  cy="143"
                  rx="52"
                  ry="19"
                  transform="rotate(120 230 143)"
                />
              </g>
              <circle
                cx="230"
                cy="143"
                r="6.5"
                fill="#38e1ff"
                className="core"
              />
            </g>
            <path
              d="M62 244 H398 L430 286 Q433 298 420 298 H40 Q27 298 30 286 Z"
              fill="url(#bs)"
            />
            <rect
              x="190"
              y="268"
              width="80"
              height="16"
              rx="6"
              fill="#a98ae0"
              opacity=".6"
            />
          </g>
        </svg>
        <div className="chip c1">
          <span>{"{ }"}</span>
        </div>
        <div className="chip c2">
          <span>{"</>"}</span>
        </div>
        <div className="chip c3">
          <span>✦</span>
        </div>
      </div>
    </section>
  );
}
