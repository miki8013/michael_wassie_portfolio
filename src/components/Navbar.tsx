"use client";
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
];

// Fixed top bar split into bordered cells, with the name centered.
const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-color)] bg-[var(--background)]/85 backdrop-blur-md">
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch">
        {/* Left cells: section links */}
        <nav className="hidden md:flex items-stretch border-r border-[var(--border-color)]">
          {LINKS.map((l) => (
            <a
              key={l.name}
              href={l.href}
              className="tech-text flex items-center border-r border-[var(--border-color)] px-6 py-5 text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              {l.name}
            </a>
          ))}
        </nav>

        {/* Center cell: name */}
        <a
          href="#"
          className="flex items-center justify-center px-6 py-4 text-center text-[var(--text-primary)]"
        >
          <span className="font-serif text-2xl sm:text-3xl">
            Michael <em className="text-[var(--accent)]">Wassie</em>
          </span>
        </a>

        {/* Right cells: resume + call to action */}
        <div className="hidden md:flex items-stretch justify-end border-l border-[var(--border-color)]">
          <a
            href="/michael_wassie_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="tech-text flex items-center border-r border-[var(--border-color)] px-6 py-5 text-xs uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="flex items-center bg-[var(--accent)] px-8 font-serif text-xl text-white transition-colors hover:bg-[var(--accent-secondary)]"
          >
            Let&apos;s talk
          </a>
        </div>

        {/* Mobile toggle */}
        <div className="col-start-3 flex items-center justify-end pr-4 md:hidden">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="p-2 text-[var(--text-primary)]"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-[var(--border-color)] bg-[var(--background)] md:hidden">
          {[...LINKS, { name: 'Contact', href: '#contact' }].map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={() => setOpen(false)}
              className="tech-text block border-b border-[var(--border-color)] px-6 py-4 text-sm uppercase tracking-wider text-[var(--text-secondary)]"
            >
              {l.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
