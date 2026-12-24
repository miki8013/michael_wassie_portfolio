"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [active, setActive] = useState('');

    const closeMenuAndScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        setTimeout(() => {
            const element = document.querySelector(id);
            if (element) {
                const offset = 100;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        }, 300);
    };

    // Highlight the link of the section currently on screen
    useEffect(() => {
        const handleScroll = () => {
            let current = '';
            for (const id of ['#about', '#skills', '#services', '#projects', '#contact']) {
                const el = document.querySelector(id);
                if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
            }
            setActive(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About',    href: '#about'    },
        { name: 'Skills',   href: '#skills'   },
        { name: 'Services', href: '#services' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact',  href: '#contact'  },
    ];

    const pill = 'rounded-full bg-[var(--card-bg)] border border-[var(--border-color)]';

    return (
        <nav className="fixed top-4 w-full z-50 px-4 md:px-6">
            <div className="container mx-auto max-w-5xl">
                {/* Split bar: logo, centered links, resume */}
                <div className="relative flex justify-between items-center z-[50]">
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className={`${pill} h-12 px-4 flex items-center`}
                    >
                        <img src="/micahelwassielogo.png" alt="MW Logo" className="h-8 w-8 object-contain" />
                    </a>

                    {/* Desktop links */}
                    <div className={`${pill} hidden md:flex items-center h-12 px-1.5 gap-1`}>
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => closeMenuAndScroll(e, link.href)}
                                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    active === link.href
                                        ? 'text-[var(--background)]'
                                        : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
                                }`}
                            >
                                {active === link.href && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-0 rounded-full bg-[var(--text-primary)]"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                    />
                                )}
                                <span className="relative">{link.name}</span>
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href="/michael_wassie_resume.pdf"
                            target="_blank"
                            className="h-12 px-6 flex items-center rounded-full bg-[var(--accent)] text-[#04342c] text-sm font-bold hover:bg-[var(--accent-secondary)] transition-colors"
                        >
                            Resume
                        </a>

                        {/* Mobile toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`${pill} md:hidden h-12 w-12 flex items-center justify-center text-[var(--text-primary)]`}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="absolute top-0 left-0 w-full shadow-2xl p-6 pt-24 md:hidden flex flex-col gap-2 overflow-hidden rounded-xl z-[40]"
                            style={{
                                background: 'color-mix(in srgb, var(--background) 55%, transparent)',
                                backdropFilter: 'blur(32px) saturate(150%) brightness(0.97)',
                                WebkitBackdropFilter: 'blur(32px) saturate(150%) brightness(0.97)',
                                border: '1px solid color-mix(in srgb, var(--foreground) 10%, transparent)',
                            }}
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => closeMenuAndScroll(e, link.href)}
                                    className="text-lg font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] py-3 px-4 rounded hover:bg-[var(--accent)]/5 transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
