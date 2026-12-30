"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitPullRequest } from "lucide-react";

const contributions = [
  {
    project: "Vefkit",
    repository: "VefkHQ/vefkit",
    title: "Grafana service account token",
    description:
      "Contributed support for Grafana service account tokens to the Vefkit project.",
    pullRequest: "https://github.com/VefkHQ/vefkit/pull/233",
    repositoryUrl: "https://github.com/VefkHQ/vefkit",
    number: "#233",
    status: "Merged",
  },
  {
    project: "Vefkit",
    repository: "VefkHQ/vefkit",
    title: "DigitalOcean API token support",
    description:
      "Contributed support for DigitalOcean API tokens to the Vefkit project.",
    pullRequest: "https://github.com/VefkHQ/vefkit/pull/234",
    repositoryUrl: "https://github.com/VefkHQ/vefkit",
    number: "#234",
    status: "Merged",
  },
  {
    project: "Ethiopian Calendar for Odoo",
    repository: "miki8013/odoo-ethiopian-calendar",
    title: "Ethiopian Calendar for Odoo",
    description:
      "An open-source Odoo addon bringing Ethiopian calendar dates, month navigation, and date input to Odoo while keeping Gregorian values in storage. Includes compatibility branches for Odoo 18, 19, and 20.",
    repositoryUrl: "https://github.com/miki8013/odoo-ethiopian-calendar",
    status: "Open-source project",
  },
  {
    project: "Odoo",
    repository: "odoo/odoo",
    title: "Ethiopian withholding tax report",
    description:
      "Contributed to Odoo's Ethiopian localization with an improvement to withholding tax reporting.",
    pullRequest: "https://github.com/odoo/odoo/pull/313398",
    repositoryUrl: "https://github.com/odoo/odoo",
    number: "#313398",
    status: "Approved",
  },
  {
    project: "Odoo Community Association: l10n-ethiopia",
    repository: "OCA/l10n-ethiopia",
    title: "Ethiopia timezone module migrated to Odoo 20.0",
    description:
      "Migrated the l10n_et_tz module to Odoo 20.0. It sets the default timezone to Africa/Addis_Ababa for partners and the root and admin users, with tests, and passes the repository's pre-commit checks.",
    pullRequest: "https://github.com/OCA/l10n-ethiopia/pull/31",
    repositoryUrl: "https://github.com/OCA/l10n-ethiopia",
    number: "#31",
    status: "Merged",
  },
];

export default function OpenSourceContributions() {
  return (
    <section id="contributions" className="py-24 px-6 border-t border-[var(--border-color)]">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="accent-line mb-4" />
          <h2 className="main-title text-5xl md:text-7xl lg:text-8xl text-[var(--text-primary)]">
            Open Source
          </h2>
          <p className="mt-5 max-w-2xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed">
            Contributions to software projects maintained by the developer community.
          </p>
        </motion.div>

        <div className="space-y-6">
          {contributions.map((contribution, index) => (
            <motion.article
              key={contribution.pullRequest}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="border border-[var(--border-color)] rounded-2xl p-6 md:p-8 bg-[var(--card-bg)]"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="tag-pill">{contribution.status || "Merged"}</span>
                    <span className="tech-text text-xs text-[var(--text-muted)]">
                      {contribution.repository}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                    {contribution.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                    {contribution.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 shrink-0">
                  {contribution.pullRequest && <a
                    href={contribution.pullRequest}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    <GitPullRequest size={17} />
                    Pull request {contribution.number}
                    <ArrowUpRight size={15} />
                  </a>}
                  <a
                    href={contribution.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  >
                    Repository <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
