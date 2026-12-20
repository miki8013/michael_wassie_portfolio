"use client";
import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import ProjectModal from './ProjectModal';

export type Project = {
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  mission?: string;
  vision?: string;
  values?: string[];
  features: string[];
  images: string[];
  link: string;
  playStore?: boolean;
  telegramBot?: boolean;
};

const featuredProjects: Project[] = [
  {
    title: "PharmaET",
    description: "Mobile application for ordering health, beauty, and wellness products in Ethiopia. Browse daily supplements, skincare, and essential medicines with detailed product guides including usage instructions, dosage recommendations, and safety warnings.",
    problem: "Accessing health essentials in Ethiopia often means long queues and visiting multiple stores — a real challenge for elderly individuals, busy professionals, or anyone managing ongoing health needs.",
    solution: "PharmaET provides a seamless digital platform for ordering health and wellness products with reliable door-to-door delivery. The app covers everything from pharmaceuticals to daily essentials, with an admin APK for full backend control over inventory, orders, and customer support.",
    features: [
      "Wide Category Browsing: Daily supplements, skincare, and essential medicines in one place.",
      "Detailed Product Guides: Usage instructions, dosage recommendations, and safety warnings.",
      "Simple Cart & Order Management: Streamlined checkout with support for local payment methods like bank transfers.",
      "Admin APK: Separate admin application for managing products, orders, and customers.",
      "Order History & Reviews: Track past orders and leave product reviews.",
      "Customer Support Chat: Built-in chat for direct customer assistance.",
    ],
    images: [
      "/Pharmaet_app/hoem.webp",
      "/Pharmaet_app/cart.webp",
      "/Pharmaet_app/cart3.webp",
      "/Pharmaet_app/payment.webp",
      "/Pharmaet_app/map.webp",
      "/Pharmaet_app/lang4.webp",
    ],
    link: "https://play.google.com/store/apps/details?id=com.pharmaet.app",
    playStore: true,
  },
  {
    title: "QuickRunner",
    description: "Multi-shop ordering platform where customers browse inventory across local stores and place orders via WhatsApp. Built the full MERN stack: product catalog, cart system, runner assignment, and a shop owner dashboard for managing stock and deliveries.",
    problem: "Customers couldn't see what local shops had in stock without physically going there. Shop owners had no way to manage orders digitally or coordinate deliveries.",
    solution: "QuickRunner gives every shop a live digital storefront. Orders flow through WhatsApp because that's where customers already are. A runner management system handles last-mile delivery, and shop owners get a dashboard to update inventory and track orders in real time.",
    features: [
      "Real-time Inventory Access: View sizes and availability instantly.",
      "WhatsApp Integration: Direct communication channel for order confirmation.",
      "Logistics Management: Dedicated runners for reliable local delivery.",
      "Digital Storefronts: Easy-to-manage dashboards for shop owners.",
    ],
    images: [
      "/quickrunner/quickrunnerhomepage.png",
      "/quickrunner/quickrunnercatagories.png",
      "/quickrunner/quickrunnerproductcard.jpg",
      "/quickrunner/quickrunnercartsystem.jpg",
      "/quickrunner/quickrunnerdeliveryoptioneditor.jpg",
      "/quickrunner/quickrunnercustomermessage.jpg",
      "/quickrunner/quickrunnerreviewpage.png",
      "/quickrunner/quickrunnerrunners.png",
      "/quickrunner/quickrunnerconatctus.png",
    ],
    link: "https://quickrunner.shop",
  },
  {
    title: "Fresh Fashion",
    description: "E-commerce site for a fashion brand with a full admin panel. Built product pages, a category browser, and a WhatsApp checkout flow. Admin side handles inventory updates, order tracking, and sales analytics.",
    problem: "The brand was taking orders manually over DMs with no organized product catalog or way to track what was selling.",
    solution: "A high-performance e-commerce showcase that integrates directly with WhatsApp, paired with a dedicated admin panel for real-time statistics and inventory management.",
    features: [
      "Responsive Product Showcase: Elegant and detailed product layouts.",
      "WhatsApp Ordering: Frictionless customer communication and sales.",
      "Admin Statistics Panel: Real-time monitoring of site performance.",
      "Solo Development: Built from the ground up to ensure quality.",
    ],
    images: [
      "/freshfashion/freshfashionhome.jpg",
      "/freshfashion/freshfashioncatagorysection.jpg",
      "/freshfashion/freshfashionproductpage.jpg",
      "/freshfashion/freshfashionproductpage2.jpg",
      "/freshfashion/freshfashionslides.jpg",
      "/freshfashion/photo20260411140524.jpg",
    ],
    link: "https://freshfashion.co",
  },
  {
    title: "Zemen Events",
    description: "Event management platform for organizing and registering community events. Built registration flows, an organizer dashboard, and an admin panel for approving events and managing attendees.",
    problem: "Local communities lack centralized platforms for organizing and registering for community events, leading to coordination challenges and poor user experiences.",
    solution: "Our team developed a web-based management system that centralizes event registration and coordination. By implementing robust admin modules, we improved system reliability and the registration flow for all users.",
    mission: "To connect people through memorable events and provide powerful, intuitive tools for organizers and attendees alike.",
    vision: "A world where every event is accessible, engaging, and impactful, no matter the size or location.",
    values: ["Innovation & Simplicity", "Trust & Transparency", "Inclusivity & Community", "Reliability & Support"],
    features: [
      "Event Registration Modules: Streamlined flow for community members.",
      "Admin Management: Centralized control for event organizers.",
      "Improved Reliability: Optimized for high traffic and coordination.",
      "Collaborative Team Effort: Focused on UX and system stability.",
    ],
    images: [
      "/zemenevents/zemenhomepage.png",
      "/zemenevents/zemenevents.png",
      "/zemenevents/zemeneventdetail.png",
      "/zemenevents/zemenpage.png",
      "/zemenevents/zemenadminpage.png",
      "/zemenevents/zemenadmin.png",
      "/zemenevents/zemenorganizer.png",
      "/zemenevents/zemenconatctus.png",
    ],
    link: "https://zemen-events.netlify.app",
  },
  {
    title: "Global Weather Bot",
    description: "Telegram bot that returns real-time weather and 5-day forecasts for any location. Handles typos via a geocoding search-and-pick flow. Built-in rate limiting (5 req/min per user), input sanitization, and a health endpoint for uptime monitoring.",
    problem: "Users often struggle with location typos when requesting weather, leading to failed queries and poor UX. Traditional bots lack intuitive location selection.",
    solution: "A custom geocoding pipeline resolves partial searches into interactive location-selection grids via inline keyboards. Integrated GPS support for precise reports.",
    features: [
      "Smart Location Resolution: Search-and-pick interface with up to 5 geocoded matches.",
      "GPS Integration: Native Telegram location sharing for precise reports.",
      "5-Day Forecasts: Max/min temps, condition descriptions, and dates.",
      "Rate Limiting: Custom per-user limiter (max 5 req/min) with memory cleanup.",
      "Input Sanitization: Filters inputs with a 100-character limit to block exploits.",
      "Cloud-Ready: Node.js HTTP health server for zero-downtime hosting.",
    ],
    images: ["/Weatheru/screen_1.png", "/Weatheru/screen_2.png", "/Weatheru/screen_3.png"],
    link: "https://t.me/weatherunowbot",
    telegramBot: true,
  },
];

const additionalProjects: Project[] = [
  {
    title: "Quesa ChatBot",
    description: "Telegram support bot with FAQ matching that tolerates typos using Levenshtein distance. Routes complex issues to human agents via a round-robin load balancer. Handles 8 guided flows: OTP help, payment issues, order tracking, cancellations. No commands needed.",
    problem: "Users needed an easy-to-use Telegram bot that could handle complex multi-step processes and provide contextual help without complex command structures.",
    solution: "An AI-powered Telegram chatbot with intelligent FAQ matching, guided support flows, and load-balanced ticket escalation using Levenshtein distance fuzzy matching.",
    features: [
      "Intelligent FAQ Matching: Typo-tolerant with Levenshtein distance algorithm.",
      "8 Guided Support Flows: OTP, login recovery, payment guidance, order tracking, and more.",
      "Smart Ticket Escalation: Guided form collection with automatic ticket generation.",
      "Load-Balanced Distribution: Round-robin routing across unlimited support agents.",
      "Session Management: Per-user conversation history and context awareness.",
      "Interactive Guided Flows: Step-by-step workflows using inline buttons.",
    ],
    images: [
      "/QuesaChatBot/quesan.png",
      "/QuesaChatBot/quesaore.png",
      "/QuesaChatBot/quesatra.png",
      "/QuesaChatBot/queststart.png",
    ],
    link: "https://t.me/QuesanBot",
    telegramBot: true,
  },
];

const ALL_PROJECTS: Project[] = [...featuredProjects, ...additionalProjects];

type Category = "All" | "Web apps" | "Mobile" | "Bots";

const CATEGORY_OF: Record<string, Category> = {
  "PharmaET": "Mobile",
  "QuickRunner": "Web apps",
  "Fresh Fashion": "Web apps",
  "Zemen Events": "Web apps",
  "Global Weather Bot": "Bots",
  "Quesa ChatBot": "Bots",
};

const CATEGORIES: Category[] = ["All", "Web apps", "Mobile", "Bots"];

const projectMeta: Record<string, { stack: string; role: string }> = {
  "PharmaET":          { stack: "FLUTTER, NODE.JS, REST API",     role: "BACKEND + MOBILE DEV"   },
  "QuickRunner":       { stack: "MERN STACK, WHATSAPP API",       role: "FULL STACK DEVELOPMENT" },
  "Fresh Fashion":     { stack: "NEXT.JS, MONGODB, WHATSAPP",     role: "FULL STACK DEVELOPMENT" },
  "Zemen Events":      { stack: "REACT, NODE.JS, POSTGRESQL",     role: "FULL STACK DEVELOPMENT" },
  "Global Weather Bot":{ stack: "NODE.JS, TELEGRAM API",          role: "BOT DEVELOPMENT"        },
  "Quesa ChatBot":     { stack: "NODE.JS, TELEGRAM BOT API",      role: "BOT DEVELOPMENT"        },
};

// Card that tilts toward the cursor — a real pointer interaction, not just a hover color change.
const TiltCard = ({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 14);
    rotateX.set((0.5 - py) * 14);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const meta = projectMeta[project.title] ?? { stack: "WEB DEVELOPMENT", role: "FULL STACK" };
  const category = CATEGORY_OF[project.title] ?? "Web apps";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onOpen}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)]"
    >
      {/* Cursor-follow glow, visible only on hover */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(260px circle at ${glowX}% ${glowY}%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)`,
        }}
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div className="absolute top-0 left-0 right-0 z-20 flex h-7 items-center gap-2 bg-gray-900/90 px-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          <div className="mx-2 h-4 flex-1 truncate rounded bg-gray-700 px-2 font-mono text-[9px] leading-4 text-gray-400">
            {project.link.replace(/^https?:\/\//, '')}
          </div>
        </div>
        <img
          src={project.images?.[0] || '/placeholder.jpg'}
          alt={project.title}
          className="h-full w-full object-cover pt-7 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <span className="tech-text absolute right-3 top-10 z-20 rounded-full bg-black/60 px-3 py-1 text-[10px] tracking-widest text-white">
          {category.toUpperCase()}
        </span>
      </div>

      <div className="relative z-20 flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="main-title text-2xl leading-tight text-[var(--text-primary)] sm:text-3xl">
            {project.title}
          </h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open ${project.title} live`}
            className="shrink-0 rounded-full border border-[var(--border-color)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ExternalLink size={16} />
          </a>
        </div>

        <p className="line-clamp-2 text-sm text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="mt-1 flex flex-wrap gap-2">
          {meta.stack.split(', ').map((tag) => (
            <span
              key={tag}
              className="tech-text rounded-full border border-[var(--border-color)] px-3 py-1 text-[10px] tracking-wider text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3 text-sm font-bold text-[var(--accent)] transition-all duration-300 group-hover:gap-3">
          View case study
          <ArrowUpRight size={16} />
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const visibleProjects = ALL_PROJECTS.filter(
    (p) => activeCategory === "All" || CATEGORY_OF[p.title] === activeCategory
  );

  const { scrollYProgress } = useScroll();
  const featuredX = useTransform(scrollYProgress, [0, 0.3], [-50, 0]);
  const projectsX = useTransform(scrollYProgress, [0, 0.3], [50, 0]);

  return (
    <section id="projects" className="overflow-hidden py-20">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="accent-line mb-4" />
          <div className="flex flex-col items-start">
            <motion.h2
              className="main-title text-5xl text-[var(--text-primary)] md:text-7xl lg:text-8xl"
              style={{ x: featuredX }}
            >
              Featured
            </motion.h2>
            <motion.h2
              className="main-title self-end text-5xl text-[var(--text-primary)] md:text-7xl lg:text-8xl"
              style={{ x: projectsX }}
            >
              Projects
            </motion.h2>
          </div>
        </motion.div>

        {/* Category filter — a real interaction, not decoration */}
        <div className="mb-10 flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`tech-text rounded-full border px-5 py-2 text-xs tracking-wider transition-colors duration-200 ${
                activeCategory === cat
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.4 }}
            >
              <TiltCard project={project} onOpen={() => setSelectedProject(project)} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
