"use client";
import { motion } from 'framer-motion';

const skills = [
  {
    name: "React / Next.js",
    detail: "Built production storefronts, admin dashboards, and this portfolio. Default choice for anything user-facing.",
  },
  {
    name: "Node.js / Express",
    detail: "REST APIs with JWT auth, WhatsApp webhook handlers, Telegram bot backends. Comfortable with rate limiting, queues, and cron jobs.",
  },
  {
    name: "TypeScript",
    detail: "Use it on every new project. Catches the dumb bugs before they reach production.",
  },
  {
    name: "MongoDB / PostgreSQL",
    detail: "MongoDB for flexible document structures in e-commerce projects, PostgreSQL for anything relational. Written normalized schemas and optimized slow queries.",
  },
  {
    name: "Flutter",
    detail: "Built the pharmaET mobile app currently in release testing. One codebase for iOS and Android.",
  },
  {
    name: "Java",
    detail: "University foundation and used in enterprise backend work. Comfortable with OOP, collections, and Spring basics.",
  },
  {
    name: "Go",
    detail: "Learning it for services where I need low memory and fast startup. Building small tools with it currently.",
  },
  {
    name: "Docker / CI-CD",
    detail: "Containerized apps for consistent deployments. Set up basic pipelines on GitHub Actions for auto-deploy to Vercel and VPS.",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="container mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <span className="accent-line mb-4" />
          <h2 className="main-title text-5xl md:text-7xl lg:text-8xl text-[var(--text-primary)]">
            Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-14">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group space-y-2"
            >
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0 mt-0.5" />
                <span className="font-bold text-[var(--text-primary)] text-base group-hover:text-[var(--accent)] transition-colors duration-200">
                  {skill.name}
                </span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed pl-4">
                {skill.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
