import awsBadge from "../assets/badges/aws-certified-generative-ai-developer-professional-.png";
import azureAssociateBadge from "../assets/badges/microsoft-certified-associate-badge.svg";
import azureFundamentalsBadge from "../assets/badges/microsoft-certified-fundamentals-badge.svg";
import awsIcon from "../assets/icons/aws.svg";
import azureIcon from "../assets/icons/azure.svg";
import geminiIcon from "../assets/icons/gemini.svg";
import nodeIcon from "../assets/icons/nodejs.svg";
import pythonIcon from "../assets/icons/python.png";
import codexLogo from "../assets/icons/ai-tools/codex.svg";
import claudeLogo from "../assets/icons/ai-tools/claudecode-color.svg";
import copilotLogo from "../assets/icons/ai-tools/github-copilot.svg";
import antigravityLogo from "../assets/icons/ai-tools/antigravity-color.svg";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Zap,
  ShieldCheck,
  Layers,
  ChevronLeft,
  ChevronRight,
  Hammer,
} from "lucide-react";

const iconSkills = [
  {
    rune: "I",
    label: "Python",
    tagline: "GenAI + automation",
    highlight: "Core Weapon",
    power: 96,
    icon: pythonIcon,
    accent: "from-[#38BDF8]/25 via-[#0284C7]/15 to-[#0E1626]",
  },
  {
    rune: "II",
    label: "Azure",
    tagline: "AI + cloud services",
    highlight: "Enterprise Cloud",
    power: 94,
    icon: azureIcon,
    accent: "from-blue-600/30 via-indigo-900/20 to-[#0E1626]",
  },
  {
    rune: "III",
    label: "AWS",
    tagline: "AI + cloud services",
    highlight: "Cloud Native",
    power: 92,
    icon: awsIcon,
    accent: "from-[#F59E0B]/25 via-amber-900/15 to-[#0E1626]",
  },
  {
    rune: "IV",
    label: "Node",
    tagline: "APIs + realtime",
    highlight: "High Scale APIs",
    power: 90,
    icon: nodeIcon,
    accent: "from-emerald-500/25 via-emerald-900/20 to-[#0E1626]",
  },
  {
    rune: "V",
    label: "LLM & SLM",
    tagline: "Agentic AI",
    highlight: "Multi-Agent RAG",
    power: 95,
    icon: geminiIcon,
    accent: "from-[#DC2626]/30 via-[#991B1B]/20 to-[#0E1626]",
  },
];

const certifications = [
  {
    id: "aws-genai-pro",
    rank: "01",
    title: "AWS Certified Generative AI Developer - Professional",
    studio: "Amazon Web Services",
    rating: "ODINFORCE",
    badgeStatus: "Flagship Relic",
    accent: "from-[#F59E0B]/25 via-[#DC2626]/20 to-[#070B14]",
    domains: [
      "Bedrock & Foundation Models",
      "Enterprise RAG",
      "Agentic Orchestration",
      "AI Security & Governance",
    ],
    image: awsBadge,
  },
  {
    id: "azure-ai-associate",
    rank: "02",
    title: "Microsoft Certified Azure AI Engineer Associate",
    studio: "Microsoft Azure",
    rating: "MJÖLNIR",
    badgeStatus: "Official Relic",
    accent: "from-[#38BDF8]/30 via-indigo-900/25 to-[#070B14]",
    domains: [
      "Azure OpenAI",
      "AI Search & Vector Indexing",
      "Cognitive Services",
      "NLP & Vision Pipelines",
    ],
    image: azureAssociateBadge,
  },
  {
    id: "azure-fundamentals",
    rank: "03",
    title: "Microsoft Certified Azure Fundamentals",
    studio: "Microsoft Azure",
    rating: "URU STEEL",
    badgeStatus: "Official Relic",
    accent: "from-cyan-500/25 via-slate-800/30 to-[#070B14]",
    domains: [
      "Cloud Architecture",
      "Core Infrastructure",
      "Identity & Governance",
      "Cost & Scale Management",
    ],
    image: azureFundamentalsBadge,
  },
];

const aiTools = [
  {
    name: "Claude Code",
    brand: "Anthropic",
    role: "CLI Architecture",
    desc: "Terminal-native agentic refactoring & architecture design",
    logo: claudeLogo,
    type: "mark",
  },
  {
    name: "Codex",
    brand: "OpenAI",
    role: "Autonomous Coding",
    desc: "Autonomous code synthesis & deep reasoning workflows",
    logo: codexLogo,
    type: "invert",
  },
  {
    name: "GitHub Copilot",
    brand: "GitHub",
    role: "Inline Velocity",
    desc: "Real-time pair programming & inline completion velocity",
    logo: copilotLogo,
    type: "invert",
  },
  {
    name: "Antigravity",
    brand: "Google",
    role: "Agentic IDE",
    desc: "Next-gen agentic IDE for full-stack autonomous engineering",
    logo: antigravityLogo,
    type: "mark",
  },
];

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSpread, setIsSpread] = useState(false);

  const cycleNext = () =>
    setActiveIndex((prev) => (prev + 1) % certifications.length);
  const cyclePrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + certifications.length) % certifications.length
    );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#070B14] py-20 md:py-28 border-t border-[#38BDF8]/15"
    >
      {/* Background Watermark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="absolute -right-8 top-4 font-display text-[120px] md:text-[200px] font-bold uppercase tracking-[0.1em] text-white/[0.025] select-none"
        >
          NIDAVELLIR
        </motion.div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12 space-y-20">
        {/* ROW 1: WEAPONS OF NIDAVELLIR */}
        <div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.3em] text-[#F59E0B]"
              >
                <Hammer className="h-3.5 w-3.5" />
                <span>Forge of Nidavellir &#x2022; Core Arsenal</span>
              </motion.div>
              <motion.h2
                variants={itemVariants}
                className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-white"
              >
                Weapons I wield to ship polished systems.
              </motion.h2>
            </div>
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-sm md:text-base text-[#94A3B8]"
            >
              Tempered in Uru steel—cloud platforms, languages, and AI engines
              forged for speed and enterprise resilience.
            </motion.p>
          </motion.div>

          {/* Forged Uru Weapon Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {iconSkills.map((skill) => (
              <motion.div
                variants={itemVariants}
                key={skill.label}
                className="uru-panel group relative overflow-hidden rounded-xl p-5 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.accent} opacity-75 transition-opacity group-hover:opacity-100`}
                />

                {/* Top Rune + Uru Stamp */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-display text-sm font-bold tracking-widest text-[#F59E0B]">
                    ᛟ {skill.rune}
                  </span>
                  <span className="rounded border border-[#38BDF8]/30 bg-[#070B14]/70 px-2 py-0.5 font-tech text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
                    URU
                  </span>
                </div>

                {/* Weapon Icon in Electric Halo */}
                <div className="relative z-10 my-6 flex h-20 w-full items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#38BDF8]/25 bg-[#070B14]/80 p-3 shadow-[0_0_20px_rgba(56,189,248,0.12)] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#38BDF8]/60">
                    <img
                      src={skill.icon}
                      alt={`${skill.label} logo`}
                      className="h-10 w-10 object-contain"
                    />
                  </div>
                </div>

                {/* Weapon Details */}
                <div className="relative z-10">
                  <div className="font-display text-lg font-bold uppercase tracking-wide text-white group-hover:text-[#38BDF8] transition-colors">
                    {skill.label}
                  </div>
                  <div className="mt-0.5 font-tech text-[11px] uppercase tracking-wider text-[#CBD5E1]">
                    {skill.tagline}
                  </div>

                  {/* Lightning Charge Meter */}
                  <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#4ADE80]">
                        {skill.highlight}
                      </span>
                      <span className="font-tech font-bold text-[#38BDF8]">
                        {skill.power}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#070B14]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#00E5FF] shadow-[0_0_10px_#38BDF8]"
                        style={{ width: `${skill.power}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ROW 2: THE BIFROST COCKPIT (AI TOOLS) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="space-y-6"
        >
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.3em] text-[#38BDF8]"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>AI Conduits &#x2022; Mjölnir Cockpit</span>
              </motion.div>
              <motion.h3
                variants={itemVariants}
                className="mt-1 font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-white"
              >
                My daily AI cockpit.
              </motion.h3>
            </div>
            <motion.p
              variants={itemVariants}
              className="max-w-lg text-sm text-[#94A3B8]"
            >
              Autonomous coding conduits for architecture synthesis, terminal
              refactoring, and rapid engineering velocity.
            </motion.p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aiTools.map((tool, index) => (
              <motion.div
                variants={itemVariants}
                key={tool.name}
                className="uru-panel group relative overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Conduit Header */}
                <div className="relative flex h-36 items-center justify-center border-b border-white/10 bg-gradient-to-br from-[#152136] via-[#0E1626] to-[#04070D] p-6">
                  <div className="absolute left-3.5 top-3 flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span className="font-tech text-[10px] font-bold uppercase tracking-widest text-[#CBD5E1]">
                      CONDUIT 0{index + 1}
                    </span>
                  </div>

                  <span className="rounded border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2 py-0.5 font-tech text-[10px] font-bold uppercase text-[#F59E0B] absolute right-3.5 top-3">
                    {tool.brand}
                  </span>

                  <div className="mt-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#38BDF8]/25 bg-[#070B14]/85 p-3.5 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:border-[#38BDF8]/65">
                    <img
                      src={tool.logo}
                      alt={`${tool.brand} logo`}
                      className={`h-11 w-11 object-contain ${
                        tool.type === "invert" ? "invert" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Metadata Body */}
                <div className="p-5">
                  <span className="font-tech text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
                    {tool.role}
                  </span>
                  <div className="mt-1.5 font-display text-lg font-bold uppercase tracking-wide text-white group-hover:text-[#38BDF8] transition-colors">
                    {tool.name}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {tool.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ROW 3: VAULT OF ODIN (CERTIFICATIONS) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="space-y-8 pt-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.3em] text-[#F59E0B]"
              >
                <Award className="h-4 w-4" />
                <span>Vault of Odin &#x2022; Asgardian Relics</span>
              </motion.div>
              <motion.h3
                variants={itemVariants}
                className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-white"
              >
                Proof of the work.
              </motion.h3>
              <motion.p
                variants={itemVariants}
                className="mt-1 max-w-lg text-sm md:text-base text-[#94A3B8]"
              >
                Select any relic in Odin&apos;s Vault to summon it forward, or
                spread all official cloud &amp; AI certifications.
              </motion.p>
            </div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              <button
                type="button"
                onClick={cyclePrev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0E1626] text-white transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04070D]"
                aria-label="Previous relic"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={cycleNext}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7] px-5 py-2.5 font-tech text-xs font-bold uppercase tracking-wider text-[#04070D] shadow-[0_0_20px_rgba(56,189,248,0.45)] transition hover:brightness-110"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Summon Next Relic</span>
              </button>
              <button
                type="button"
                onClick={cycleNext}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0E1626] text-white transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04070D]"
                aria-label="Next relic"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsSpread((prev) => !prev)}
                className="rounded-full border border-white/20 bg-[#0E1626] px-4 py-2.5 font-tech text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-white"
              >
                {isSpread ? "Vault Fan" : "Reveal All"}
              </button>
            </motion.div>
          </div>

          {/* Fanned / Spread Relic Stage */}
          <div className="relative mx-auto flex min-h-[540px] w-full items-center justify-center py-8">
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[520px] rounded-full bg-[#38BDF8]/15 blur-[120px]" />

            <div
              className={`relative flex w-full items-center justify-center ${
                isSpread
                  ? "flex-col gap-6 lg:flex-row lg:gap-8"
                  : "flex-col gap-6 lg:block lg:h-[490px]"
              }`}
            >
              {certifications.map((cert, index) => {
                const offset =
                  (index - activeIndex + certifications.length) %
                  certifications.length;

                const isFront = offset === 0;
                const isRightWing = offset === 1;

                const fanX = isSpread
                  ? 0
                  : isFront
                    ? 0
                    : isRightWing
                      ? 250
                      : -250;
                const fanY = isSpread ? 0 : isFront ? -14 : 22;
                const fanRotate = isSpread
                  ? 0
                  : isFront
                    ? 0
                    : isRightWing
                      ? 9
                      : -9;
                const fanScale = isSpread ? 1 : isFront ? 1.05 : 0.91;
                const zIndex = isFront ? 30 : isRightWing ? 20 : 10;

                return (
                  <motion.div
                    key={cert.id}
                    layout
                    onClick={() => setActiveIndex(index)}
                    initial={false}
                    animate={{
                      x:
                        typeof window !== "undefined" && window.innerWidth < 1024
                          ? 0
                          : fanX,
                      y:
                        typeof window !== "undefined" && window.innerWidth < 1024
                          ? 0
                          : fanY,
                      rotate:
                        typeof window !== "undefined" && window.innerWidth < 1024
                          ? 0
                          : fanRotate,
                      scale:
                        typeof window !== "undefined" && window.innerWidth < 1024
                          ? 1
                          : fanScale,
                    }}
                    whileHover={{
                      y:
                        typeof window !== "undefined" && window.innerWidth < 1024
                          ? -4
                          : isFront
                            ? -22
                            : 8,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                    }}
                    style={{ zIndex }}
                    className={`group relative w-full max-w-[360px] cursor-pointer select-none overflow-hidden rounded-2xl border p-6 transition-colors duration-300 ${
                      !isSpread ? "lg:absolute lg:left-1/2 lg:-ml-[180px]" : ""
                    } ${
                      isFront
                        ? "border-[#38BDF8] bg-[#0E1626] shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_38px_rgba(56,189,248,0.28)]"
                        : "border-white/15 bg-[#070B14]/95 opacity-85 hover:opacity-100 hover:border-[#38BDF8]/50 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cert.accent} opacity-90`}
                    />

                    {/* Top Relic Header */}
                    <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-[#38BDF8]" />
                        <span className="font-tech text-xs font-bold tracking-widest text-white/85">
                          RELIC #{cert.rank}
                        </span>
                      </div>
                      <span
                        className={`rounded px-2 py-0.5 font-tech text-[10px] font-extrabold uppercase tracking-wider ${
                          isFront
                            ? "bg-[#38BDF8] text-[#04070D]"
                            : "bg-white/10 text-[#CBD5E1]"
                        }`}
                      >
                        {cert.rating}
                      </span>
                    </div>

                    {/* Pedestal */}
                    <div className="relative z-10 my-5 flex h-48 w-full items-center justify-center rounded-xl border border-[#38BDF8]/20 bg-[#04070D]/75 p-5 shadow-inner backdrop-blur-md">
                      <span className="absolute left-2.5 top-2.5 h-2 w-2 border-l border-t border-[#F59E0B]" />
                      <span className="absolute right-2.5 top-2.5 h-2 w-2 border-r border-t border-[#F59E0B]" />
                      <span className="absolute bottom-2.5 left-2.5 h-2 w-2 border-b border-l border-[#F59E0B]" />
                      <span className="absolute bottom-2.5 right-2.5 h-2 w-2 border-b border-r border-[#F59E0B]" />

                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="h-full w-full object-contain drop-shadow-[0_12px_25px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Metadata */}
                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                        <span className="text-[#4ADE80] flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {cert.studio}
                        </span>
                        <span className="text-[#94A3B8]">
                          {cert.badgeStatus}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-bold uppercase leading-tight tracking-wide text-white group-hover:text-[#38BDF8] transition-colors">
                        {cert.title}
                      </h4>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.domains.slice(0, 3).map((domain) => (
                          <span
                            key={domain}
                            className="rounded border border-white/10 bg-[#070B14]/75 px-2 py-0.5 text-[10px] font-medium text-[#CBD5E1]"
                          >
                            {domain}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            {certifications.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === idx
                    ? "w-8 bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
                aria-label={`Select ${cert.title}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
