import commutatusOutside from "../assets/experience/commutatus-outside.jpg";
import infofacesOutside from "../assets/experience/infofaces-outside.jpg";
import presidioOutside from "../assets/experience/presidio-outside.jpg";

import { motion } from "framer-motion";
import { Shield, Zap, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const experiences = [
  {
    realmNumber: 3,
    realmTag: "Asgard • Current Realm",
    company: "Presidio",
    role: "Associate Architect",
    period: "Mar, 2017 - Present",
    highlight: "1000+ Headcount • Flagship Era",
    tier: "ENTERPRISE",
    cover: presidioOutside,
    summary:
      "A 1000+ headcount firm that gave me space to unleash my full potential, owning large-scale builds with real enterprise rigor.",
    projects: [
      {
        name: "CHOP AI",
        impact: "Enterprise RAG",
        tag: "RAG + Azure OpenAI",
        detail:
          "Led a RAG-based GenAI assistant for policy and procedure search using Azure OpenAI + AI Search, delivered with Functions and a React chat UI.",
      },
      {
        name: "Synapse AI",
        impact: "Healthcare Insights",
        tag: "GenAI Analytics",
        detail:
          "GenAI analytics app with chat over dashboards and datasets, delivering faster insights for Patient Affairs workflows.",
      },
      {
        name: "ECU Health AI",
        impact: "Clinical Copilot",
        tag: "Clinical Decision AI",
        detail:
          "GenAI decision support to surface guideline-based antimicrobial recommendations with context-aware summaries.",
      },
    ],
  },
  {
    realmNumber: 2,
    realmTag: "Vanaheim • Turning Point",
    company: "Commutatus",
    role: "Frontend Developer",
    period: "Jan, 2017 - Feb, 2017",
    highlight: "20+ Startup • High Velocity",
    tier: "STARTUP",
    cover: commutatusOutside,
    summary:
      "A 20+ headcount startup — short time, heavy learning, and a turning point that redirected my career trajectory.",
    projects: [
      {
        name: "Youth Oppourtunity Portal",
        impact: "Production Launch",
        tag: "Live Platform",
        detail:
          "Portal for students to discover and apply to live opportunities.",
      },
    ],
  },
  {
    realmNumber: 1,
    realmTag: "Midgard • Origin Realm",
    company: "Infofaces",
    role: "UI Developer",
    period: "Jun, 2015 - Dec, 2016",
    highlight: "50+ Startup • Career Debut",
    tier: "ORIGIN",
    cover: infofacesOutside,
    summary:
      "A 50+ headcount startup that handed me my first break and the momentum to start my career.",
    projects: [
      {
        name: "TMG",
        impact: "KPI Reporting",
        tag: "Analytics KPI",
        detail: "Mortgage analytics dashboard with KPI and trend reporting.",
      },
      {
        name: "Recruitment Management System",
        impact: "Hiring Automation",
        tag: "Virtual Workflow",
        detail: "Virtual interview workflow with scheduling and evaluation.",
      },
      {
        name: "ERP",
        impact: "Core Operations",
        tag: "Enterprise Suite",
        detail: "ERP suite for operations, inventory, and reporting.",
      },
    ],
  },
];

export default function Experience() {
  const [selectedRealm, setSelectedRealm] = useState<string>("all");

  const filteredExperiences =
    selectedRealm === "all"
      ? experiences
      : experiences.filter((e) => e.company === selectedRealm);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#070B14] py-20 md:py-28 border-t border-[#38BDF8]/15"
    >
      {/* Background Watermark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden flex justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="absolute -left-6 top-4 font-display text-[120px] md:text-[210px] font-bold uppercase tracking-[0.1em] leading-none text-white/[0.025] select-none"
        >
          REALMS
        </motion.div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12">
        {/* Header + Realm Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.3em] text-[#38BDF8]">
              <Shield className="h-3.5 w-3.5" />
              <span>Chronicles &#x2022; 3 Conquered Realms</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-white">
              Realms I helped build and scale.
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#94A3B8]">
              A closer look at the companies, environments, and flagship
              missions I delivered.
            </p>

            {/* Realm Filter Pills */}
            <div className="flex flex-wrap items-center justify-start gap-2.5 mt-8">
              <button
                type="button"
                onClick={() => setSelectedRealm("all")}
                className={`rounded-md px-4 py-2 font-tech text-xs font-bold uppercase tracking-wider transition ${
                  selectedRealm === "all"
                    ? "bg-[#38BDF8] text-[#04070D] shadow-[0_0_20px_rgba(56,189,248,0.45)]"
                    : "border border-white/20 bg-[#0E1626] text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-white"
                }`}
              >
                All Realms (3)
              </button>
              {experiences.map((exp) => (
                <button
                  key={exp.company}
                  type="button"
                  onClick={() => setSelectedRealm(exp.company)}
                  className={`rounded-md px-4 py-2 font-tech text-xs font-bold uppercase tracking-wider transition ${
                    selectedRealm === exp.company
                      ? "bg-[#38BDF8] text-[#04070D] shadow-[0_0_20px_rgba(56,189,248,0.45)]"
                      : "border border-white/20 bg-[#0E1626] text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-white"
                  }`}
                >
                  {exp.company}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Realms & Missions List */}
        <div className="mt-12 space-y-12">
          {filteredExperiences.map((experience) => (
            <motion.article
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              key={experience.company}
              className="uru-panel group relative overflow-hidden rounded-xl transition-colors"
            >
              {/* Realm Banner Header */}
              <div className="relative min-h-[260px] md:min-h-[300px] w-full overflow-hidden">
                <img
                  src={experience.cover}
                  alt={`${experience.company} office`}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0E1626] via-[#0E1626]/90 to-[#070B14]/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626] via-[#0E1626]/45 to-transparent" />

                {/* Runic Realm Stamp */}
                <div className="pointer-events-none absolute right-6 top-5 hidden select-none md:block">
                  <span className="font-display text-7xl font-bold text-[#38BDF8]/15">
                    ᛟ 0{experience.realmNumber}
                  </span>
                </div>

                {/* Realm Metadata */}
                <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-10">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                    <span className="rounded bg-[#DC2626] px-2.5 py-1 font-tech text-[11px] font-extrabold uppercase tracking-wider text-white">
                      {experience.realmTag}
                    </span>
                    <span className="font-bold text-[#4ADE80]">
                      {experience.highlight}
                    </span>
                    <span className="rounded border border-[#38BDF8]/35 bg-[#070B14]/70 px-2.5 py-0.5 font-tech text-[11px] text-white">
                      {experience.period}
                    </span>
                    <span className="rounded border border-[#F59E0B]/40 px-2 py-0.5 font-tech text-[10px] uppercase tracking-widest text-[#F59E0B]">
                      {experience.tier}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline gap-4">
                    <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-white">
                      {experience.company}
                    </h3>
                    <span className="font-tech text-base md:text-xl font-semibold text-[#38BDF8]">
                      &#x2022; {experience.role}
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-sm md:text-base leading-relaxed text-[#CBD5E1]">
                    {experience.summary}
                  </p>
                </div>
              </div>

              {/* Quests / Flagship Missions */}
              <div className="border-t border-white/10 bg-[#070B14]/75 p-6 md:p-10">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-[#38BDF8]" />
                    <span className="font-tech text-xs font-bold uppercase tracking-[0.25em] text-white">
                      Flagship Missions &#x2022; {experience.projects.length}{" "}
                      {experience.projects.length === 1 ? "Quest" : "Quests"}
                    </span>
                  </div>
                  <span className="font-tech text-xs text-[#94A3B8]">
                    Forged with Enterprise Rigor
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {experience.projects.map((project, projectIndex) => (
                    <div
                      key={project.name}
                      className="group/ep flex flex-col gap-4 py-5 transition-colors hover:bg-[#38BDF8]/[0.04] sm:flex-row sm:items-center sm:px-4 rounded-md"
                    >
                      {/* Quest Emblem */}
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#152136] font-display text-lg font-bold text-white transition-colors group-hover/ep:border-[#38BDF8] group-hover/ep:bg-[#38BDF8] group-hover/ep:text-[#04070D]">
                          Q{projectIndex + 1}
                        </div>
                      </div>

                      {/* Quest Details */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <h4 className="text-base md:text-lg font-bold text-white group-hover/ep:text-[#38BDF8] transition-colors">
                              {project.name}
                            </h4>
                            <span className="rounded bg-white/10 px-2 py-0.5 font-tech text-[10px] font-semibold uppercase tracking-wider text-[#CBD5E1]">
                              {project.tag}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 font-tech text-xs font-semibold text-[#4ADE80]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{project.impact}</span>
                          </div>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {project.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
