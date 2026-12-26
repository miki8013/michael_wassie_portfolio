"use client";
import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import TileWall from './TileWall';

const TICKER_ITEMS = [
  "React", "Next.js", "Node.js", "TypeScript", "MongoDB",
  "PostgreSQL", "Tailwind CSS", "Docker", "Java", "Go",
  "Flutter", "Express", "Redis", "Framer Motion", "Vercel",
];

// Name text that shines in the accent color right where the pointer/finger comes close or
// touches it, leaving the rest of the letters in the normal theme color.
const SplashName = ({
  text,
  className,
  color,
}: {
  text: string;
  className: string;
  color: string;
}) => {
  const overlayRef = useRef<HTMLHeadingElement>(null);

  const reveal = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = overlayRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const mask = `radial-gradient(130px circle at ${x}px ${y}px, black 0%, black 35%, transparent 75%)`;
    el.style.setProperty('-webkit-mask-image', mask);
    el.style.setProperty('mask-image', mask);
    el.style.opacity = '1';
  };

  const hide = () => {
    if (overlayRef.current) overlayRef.current.style.opacity = '0';
  };

  return (
    <div
      className="relative"
      onPointerMove={reveal}
      onPointerDown={reveal}
      onPointerLeave={hide}
      onPointerUp={hide}
      onPointerCancel={hide}
    >
      <h1 className={className}>{text}</h1>
      <h1
        ref={overlayRef}
        aria-hidden
        className={`${className} absolute inset-0 select-none pointer-events-none opacity-0 transition-opacity duration-300 ease-out`}
        style={{ color }}
      >
        {text}
      </h1>
    </div>
  );
};

const Hero = () => {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section className="relative min-h-[70vh] flex flex-col pt-36 md:pt-40 pb-0 overflow-hidden">

      {/* ── Project screenshots drifting behind ── */}
      <TileWall />

      {/* ── Ghost echo titles ── */}
      <span
        aria-hidden
        className="ghost-text hidden lg:block text-[13rem] leading-none top-4 -left-16 absolute select-none"
        style={{ color: 'var(--text-primary)' }}
      >MICHAEL</span>
      <span
        aria-hidden
        className="ghost-text hidden lg:block text-[13rem] leading-none bottom-16 -right-16 absolute select-none"
        style={{ color: 'var(--accent)' }}
      >WASSIE</span>

      {/* ── Main content ── */}
      <div className="container mx-auto max-w-6xl px-6 relative z-10 flex-1">
        <div className="flex flex-col items-center text-center space-y-6">

          {/* Name block */}
          <div className="w-full relative flex flex-col gap-0">
            <div className="self-start -translate-x-2 sm:-translate-x-4 md:-translate-x-20 lg:-translate-x-28">
              <SplashName
                text="Michael"
                className="hero-name-left main-title text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-[0.85] text-[var(--text-primary)]"
                color="var(--accent)"
              />
            </div>
            <div className="self-end translate-x-2 sm:translate-x-4 md:translate-x-20 lg:translate-x-28">
              <SplashName
                text="Wassie"
                className="hero-name-right main-title text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-[0.85] text-[var(--accent)]"
                color="var(--accent)"
              />
            </div>
          </div>

          {/* Role */}
          <div className="hero-sub pt-2 flex items-center justify-center gap-3">
            <div className="relative shrink-0">
              <img
                src="/profile/michael.png"
                alt="Michael Wassie"
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover border border-[var(--border-color)]"
              />
            </div>
            <p className="tech-text text-base md:text-lg text-[var(--accent)] tracking-[0.5em]">
              Full Stack Developer
            </p>
          </div>

          {/* Bio */}
          <p className="hero-body text-base md:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed font-medium">
            Computer Science graduate who enjoys building software. I've worked on e-commerce platforms, a Flutter pharmacy app, event systems, and WhatsApp integrated ordering solutions — with many more on the way.
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full px-4 sm:px-0">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-[var(--accent)] hover:bg-[var(--accent-secondary)] text-white font-bold rounded flex items-center justify-center gap-3 shadow-lg shadow-[var(--accent)]/25 text-base transition-colors duration-200"
            >
              Explore Work
              <ArrowRight size={18} />
            </a>

            <a
              href="/michael_wassie_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 flex items-center justify-center text-[var(--text-primary)] font-bold rounded text-base bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              Resume
            </a>

            <div className="flex items-center gap-4 pl-0 sm:pl-4 border-l-0 sm:border-l border-[var(--border-color)]">
              <a
                href="https://github.com/miki8013"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-icon-btn w-12 h-12 flex items-center justify-center shrink-0 rounded bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] text-[var(--text-secondary)]"
                aria-label="GitHub"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  overflow="visible"
                  aria-hidden="true"
                >
                  <g className="gh-bob">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <g className="gh-wave">
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </g>
                  </g>
                </svg>
              </a>
              <a
                href="mailto:wassiemiki@gmail.com"
                className="hero-icon-btn w-12 h-12 flex items-center justify-center shrink-0 rounded bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-red-400 hover:text-red-400 text-[var(--text-secondary)]"
                aria-label="Email"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  overflow="visible"
                  aria-hidden="true"
                >
                  <defs>
                    <clipPath id="hero-mail-clip">
                      <rect x="0" y="-12" width="24" height="18.6" />
                    </clipPath>
                  </defs>
                  <g className="mail-trail">
                    <path d="M-1 11 H-4" strokeWidth="1.6" />
                    <path d="M-0.5 15 H-3" strokeWidth="1.6" />
                  </g>
                  <g className="mail-send">
                    <rect x="2" y="6" width="20" height="14" rx="2" fill="var(--card-bg)" />
                    <path
                      className="mail-flap"
                      d="M2.6 7 L12 13.5 L21.4 7"
                      fill="var(--card-bg)"
                      strokeLinejoin="round"
                    />
                    <g clipPath="url(#hero-mail-clip)">
                      <g className="mail-letter">
                        <rect x="5.5" y="7" width="13" height="9" rx="1" fill="var(--card-bg)" strokeWidth="1.5" />
                        <path d="M8.5 10.2 H15.5 M8.5 12.8 H13" strokeWidth="1.4" />
                      </g>
                    </g>
                  </g>
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* ── Ticker strip ── */}
      <div
        className="w-full border-t border-b border-[var(--border-color)] py-3 overflow-hidden mt-4"
        aria-hidden
      >
        <div className="ticker-track">
          {doubled.map((item, i) => (
            <span
              key={i}
              className="tech-text px-8 whitespace-nowrap text-xs text-[var(--text-secondary)]"
            >
              {item}
              <span className="ml-8 text-[var(--accent)] opacity-60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
