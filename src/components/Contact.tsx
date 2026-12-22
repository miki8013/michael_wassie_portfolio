"use client";
import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const subject = `Project inquiry from ${form.name}`;
        const body = `Budget: ${form.budget || 'not specified'}\n\n${form.message}\n\nFrom: ${form.name} <${form.email}>`;
        window.location.href = `mailto:wassiemiki@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const input = "rounded border border-[var(--border-color)] bg-transparent px-4 py-3 text-[var(--text-primary)] outline-none focus:border-[var(--accent)]";

    return (
        <section id="contact" className="py-10 px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-8"
                >
                    <div className="flex flex-col items-center justify-center space-y-0">
                        <h2 className="main-title text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[var(--text-primary)] leading-[0.85]">
                            Say hi!
                        </h2>
                        <h2 className="main-title text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[var(--accent)] leading-[0.85] flex items-center justify-center gap-2 sm:gap-4">
                            Let's talk
                            <span className="title-arrow">
                                <ArrowRight className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20" strokeWidth={2} />
                            </span>
                        </h2>
                    </div>


                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                        <motion.a
                            href="mailto:wassiemiki@gmail.com"
                            className="w-full sm:w-auto px-8 py-4 bg-[var(--accent)] hover:bg-[var(--accent-secondary)] text-white font-bold rounded transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg shadow-[var(--accent)]/20"
                        >
                            <Mail size={18} />
                            Send an Email
                        </motion.a>

                        <motion.a
                            href="https://www.linkedin.com/in/michael-wassie-1a779734b"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-8 py-4 bg-[var(--card-bg)] text-[var(--text-primary)] font-bold rounded border border-[var(--border-color)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 flex items-center justify-center gap-3"
                        >
                            <Linkedin size={18} />
                            LinkedIn
                        </motion.a>
                    </div>

                    {/* Project inquiry form – opens a pre-filled email */}
                    <form
                        onSubmit={handleSubmit}
                        className="mx-auto w-full max-w-xl text-left space-y-4 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 sm:p-8"
                        aria-label="Project inquiry"
                    >
                        <p className="tech-text text-xs tracking-[0.3em] text-[var(--accent)]">Start a project</p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                                Name
                                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
                            </label>
                            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                                Email
                                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
                            </label>
                        </div>
                        <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                            Budget
                            <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className={input + " bg-[var(--card-bg)]"}>
                                <option value="">Select a range</option>
                                <option>Under 50,000 ETB ($1,000)</option>
                                <option>50,000 – 250,000 ETB ($1,000 – $5,000)</option>
                                <option>250,000 – 750,000 ETB ($5,000 – $15,000)</option>
                                <option>750,000+ ETB ($15,000+)</option>
                            </select>
                        </label>
                        <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                            What would you like to build?
                            <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={input + " resize-y"} />
                        </label>
                        <button type="submit" className="w-full rounded bg-[var(--accent)] px-8 py-4 font-bold text-white transition-colors duration-200 hover:bg-[var(--accent-secondary)] sm:w-auto">
                            Send inquiry
                        </button>
                        <p className="text-xs text-[var(--text-secondary)]">Opens your email app with the inquiry ready to send.</p>
                    </form>

                    {/* Information Grid */}
                    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 pt-10">
                        <div className="flex items-center gap-3">
                            <Mail size={18} className="text-[var(--accent)]" />
                            <div className="text-left">
                                <a href="mailto:wassiemiki@gmail.com" className="text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors">wassiemiki@gmail.com</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Github size={18} className="text-[var(--accent)]" />
                            <div className="text-left">
                                <a href="https://github.com/miki8013" target="_blank" className="text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors">@miki8013</a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>

    );
};

export default Contact;
