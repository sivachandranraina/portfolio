import { motion } from "framer-motion";
import { ArrowUpRight, Zap, Cpu, ShieldCheck, MapPin, Hammer } from "lucide-react";
import profileImage from "../assets/gemini-bg.png";

const careerMetrics = [
  {
    value: "10+",
    unit: "YEARS",
    label: "Forging Production Systems",
    accent: "text-[#38BDF8]",
  },
  {
    value: "03",
    unit: "REALMS",
    label: "Presidio • Commutatus • Infofaces",
    accent: "text-white",
  },
  {
    value: "2AM",
    unit: "UPTIME",
    label: "Storm-Spike Battle Tested",
    accent: "text-[#4ADE80]",
  },
  {
    value: "AI",
    unit: "NATIVE",
    label: "RAG, Copilots & Multi-Agent",
    accent: "text-[#F59E0B]",
  },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#070B14] py-24 md:py-32 border-t border-[#38BDF8]/15"
    >
      {/* Ambient Storm Glows & Runic Watermark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-[140px]" />
        <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#DC2626]/10 blur-[140px]" />
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="absolute -left-6 top-6 font-display text-[130px] md:text-[210px] font-bold uppercase tracking-[0.12em] text-white/[0.025] select-none"
        >
          CODEX
        </motion.div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="mb-12"
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-2.5 font-tech text-xs font-bold uppercase tracking-[0.3em] text-[#38BDF8]"
          >
            <Hammer className="h-4 w-4 text-[#F59E0B]" />
            <span>The Asgardian Codex &#x2022; Builder&apos;s Lore</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.02] tracking-wide text-white"
          >
            A curious builder who forged{" "}
            <span className="text-[#38BDF8] drop-shadow-[0_0_20px_rgba(56,189,248,0.35)]">
              cloud &amp; AI
            </span>{" "}
            into a daily storm.
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center justify-end gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0E1626] px-4 py-2 font-tech text-xs font-semibold text-[#E2E8F0]">
              <MapPin className="h-3.5 w-3.5 text-[#DC2626]" />
              Chennai, India
            </span>
            <a
              href="#skills"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#0E1626] px-4 py-2 font-tech text-xs font-semibold text-white transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04070D]"
            >
              <span>Nidavellir Arsenal</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Asgardian Armor Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* PANEL 1: Mjölnir Telemetry */}
          <motion.div
            variants={fadeUp}
            className="uru-panel relative overflow-hidden rounded-2xl p-7 sm:p-8 lg:col-span-5 flex flex-col justify-between transition-all duration-300"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#38BDF8]/15 blur-[70px]" />

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-tech text-[10px] font-bold uppercase tracking-[0.25em] text-[#4ADE80]">
                  &#x25CF; Mjölnir Telemetry
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wider text-white">
                  Battle Stats
                </h3>
              </div>
              <span className="rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1 font-tech text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">
                Associate Architect
              </span>
            </div>

            <div className="my-6 grid grid-cols-2 gap-4">
              {careerMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-[#070B14]/85 p-4 transition hover:border-[#38BDF8]/45"
                >
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`font-display text-3xl sm:text-4xl font-extrabold leading-none ${m.accent}`}
                    >
                      {m.value}
                    </span>
                    <span className="font-tech text-[11px] font-bold tracking-widest text-[#94A3B8]">
                      {m.unit}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#CBD5E1] leading-snug">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#94A3B8]">
              <span>Architect @ Presidio</span>
              <a
                href="#work"
                className="font-tech font-bold uppercase tracking-wider text-[#38BDF8] hover:underline flex items-center gap-1"
              >
                <span>Explore Realms</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* PANEL 2: Book I - Origin in Midgard */}
          <motion.div
            variants={fadeUp}
            className="uru-panel group relative overflow-hidden rounded-2xl p-7 sm:p-9 lg:col-span-7 transition-all duration-300"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={profileImage}
                alt=""
                aria-hidden
                className="h-full w-full object-cover object-right-top opacity-15 mix-blend-luminosity transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0E1626] via-[#0E1626]/92 to-[#0E1626]/70" />
            </div>

            <span className="pointer-events-none absolute right-6 top-5 font-display text-6xl font-bold text-[#38BDF8]/10 select-none group-hover:text-[#38BDF8]/25 transition-colors">
              ᚦ I
            </span>

            <div className="relative z-10 flex h-full flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Book I &#x2022; Origin &amp; Enterprise Scale</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                  From Front-End Builds to Enterprise GenAI Copilots
                </h3>

                <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
                  My journey started with front‑end builds and quickly
                  snowballed into a love for{" "}
                  <span className="font-semibold text-white">
                    Python, cloud platforms, and the thunder of Generative AI
                  </span>
                  . At Presidio, Commutatus, and Infofaces, I shipped real
                  products—from GenAI copilots to analytics dashboards and
                  enterprise portals that teams rely on every day.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="font-tech text-[11px] font-bold uppercase tracking-widest text-[#94A3B8] mr-1">
                  Forged Realms:
                </span>
                {["Presidio", "Commutatus", "Infofaces"].map((realm) => (
                  <a
                    key={realm}
                    href="#work"
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#070B14]/80 px-3 py-1 font-tech text-xs font-semibold text-white transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04070D]"
                  >
                    <span>{realm}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* PANEL 3: Book II - Architecture & Resilience */}
          <motion.div
            variants={fadeUp}
            className="uru-panel group relative overflow-hidden rounded-2xl p-7 sm:p-9 lg:col-span-6 transition-all duration-300"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#38BDF8]/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <span className="pointer-events-none absolute right-6 top-5 font-display text-6xl font-bold text-[#38BDF8]/10 select-none group-hover:text-[#38BDF8]/25 transition-colors">
              ᛟ II
            </span>

            <div className="relative z-10 flex h-full flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Book II &#x2022; Architecture &amp; Resilience</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                  RAG Pipelines, Agentic AI &amp; 2 AM Reliability
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
                  These days, I live at the intersection of{" "}
                  <span className="font-semibold text-white">
                    Azure + AWS, Node APIs, and modern web stacks
                  </span>
                  . I love wiring RAG pipelines, building agentic AI workflows,
                  polishing UX details, and ensuring systems hold steady when
                  traffic strikes like lightning at 2 AM.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {["Azure + AWS", "RAG Pipelines", "Agentic Workflows", "Node APIs"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#skills"
                      className="rounded-md border border-white/10 bg-[#070B14] px-3 py-1.5 font-tech text-xs font-medium text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
                    >
                      {item}
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* PANEL 4: Book III - Oath of Asgard */}
          <motion.div
            variants={fadeUp}
            className="uru-panel group relative overflow-hidden rounded-2xl p-7 sm:p-9 lg:col-span-6 transition-all duration-300"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#DC2626]/12 via-transparent to-transparent" />

            <span className="pointer-events-none absolute right-6 top-5 font-display text-6xl font-bold text-[#F59E0B]/10 select-none group-hover:text-[#F59E0B]/25 transition-colors">
              ᚱ III
            </span>

            <div className="relative z-10 flex h-full flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3 py-1 font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Book III &#x2022; Product Philosophy</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                  Turning Messy Problems into Fast, Friendly Products
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
                  If there&apos;s a chance to turn a messy problem into a{" "}
                  <span className="font-semibold text-white">
                    clean, fast, friendly product
                  </span>
                  , I&apos;m in—especially when the solution blends cloud scale
                  with AI‑powered insight.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {["Chennai, India", "Agents", "GenAI + Cloud"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-[#070B14]/75 px-3.5 py-1 font-tech text-xs font-semibold text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded bg-gradient-to-r from-[#DC2626] to-[#991B1B] px-4 py-2 font-tech text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(220,38,38,0.45)] transition hover:brightness-110"
                >
                  <span>Build Together</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
