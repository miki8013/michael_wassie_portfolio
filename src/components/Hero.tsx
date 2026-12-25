"use client";
import React, { useRef } from 'react';
import { ArrowRight, Github, Mail } from 'lucide-react';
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
              {/* Santa hat */}
              <svg aria-hidden viewBox="0 0 48 36" className="santa-hat absolute -top-[30px] -left-[2px] w-[60px] -rotate-6 pointer-events-none">
                <path d="M9 28C11 14 20 4 29 5c8 1 11 9 13 17l-5-3c0 4 0 7 1 9Z" fill="#d62828" />
                <rect x="5" y="25" width="36" height="9" rx="4.5" fill="#fff" />
                <circle cx="41.5" cy="23" r="5" fill="#fff" />
              </svg>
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
                className="p-3 rounded bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] text-[var(--text-secondary)] transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <a
                href="mailto:wassiemiki@gmail.com"
                className="p-3 rounded bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-red-400 hover:text-red-400 text-[var(--text-secondary)] transition-colors duration-200"
                aria-label="Email"
              >
                <Mail size={22} />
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
