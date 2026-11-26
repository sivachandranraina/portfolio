import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Zap,
  ArrowUpRight,
  Radio,
  Check,
  Copy,
  CloudLightning,
} from "lucide-react";

interface BifrostBeacon {
  id: string;
  beaconCode: string;
  name: string;
  handle: string;
  realmLabel: string;
  tier: string;
  tagline: string;
  synopsis: string;
  domains: string[];
  href: string;
  accentGradient: string;
  badgeText: string;
  icon: React.ReactNode;
}

const bifrostBeacons: BifrostBeacon[] = [
  {
    id: "linkedin",
    beaconCode: "BEACON I",
    name: "LinkedIn",
    handle: "in/sivachandran-nkk",
    realmLabel: "ASGARDIAN ARCHIVES • CAREER & AI",
    tier: "ODINFORCE",
    tagline: "Professional dispatches",
    synopsis:
      "Explore enterprise GenAI architectures, cloud migrations, and leadership milestones forged at Presidio and beyond.",
    domains: ["Cloud Architecture", "Agentic AI", "Tech Leadership"],
    href: "https://www.linkedin.com/in/sivachandran-nkk",
    accentGradient: "from-[#38BDF8]/35 via-[#0284C7]/20 to-[#070B14]",
    badgeText: "Verified Realm",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
        <path d="M20.45 20.45h-3.56v-5.59c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.69H9.33V9h3.42v1.56h.05c.48-.9 1.65-1.86 3.4-1.86 3.64 0 4.31 2.4 4.31 5.52v6.23zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    beaconCode: "BEACON II",
    name: "Instagram",
    handle: "@sivachandranraina",
    realmLabel: "MIDGARD CHRONICLES • LIFESTYLE",
    tier: "BIFROST",
    tagline: "Visual chronicles",
    synopsis:
      "Unscripted moments, travel frames, life in Chennai, and creative visual stories captured beyond the terminal.",
    domains: ["Visual Stories", "Behind The Scenes", "Daily Vibes"],
    href: "https://instagram.com/sivachandranraina",
    accentGradient: "from-[#DC2626]/35 via-[#F59E0B]/20 to-[#070B14]",
    badgeText: "Active Portal",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4zm0 2a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4zm6.2-2.4a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [activeBeacon, setActiveBeacon] = useState<BifrostBeacon>(
    bifrostBeacons[0]
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("sivachandran94@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden bg-[#070B14] py-20 md:py-28 text-white border-t border-[#38BDF8]/15"
    >
      {/* Background Watermark & Bifrost Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 h-[360px] w-[700px] rounded-full bg-[#38BDF8]/15 blur-[130px]" />
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute -right-8 top-6 font-display text-[130px] md:text-[210px] font-bold uppercase tracking-[0.1em] text-white/[0.025] select-none"
        >
          BIFROST
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 md:px-12 lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* Left: Bifrost Summons */}
        <div className="space-y-7">
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-2 font-tech text-xs font-bold uppercase tracking-[0.3em] text-[#38BDF8]">
              <CloudLightning className="h-3.5 w-3.5" />
              <span>The Bifrost &#x2022; Summon a Collaboration</span>
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.0] tracking-wide text-white">
              Let&apos;s forge something{" "}
              <span className="text-[#38BDF8] drop-shadow-[0_0_20px_rgba(56,189,248,0.35)]">
                legendary
              </span>{" "}
              together.
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-base md:text-lg text-[#CBD5E1] leading-relaxed"
          >
            I am always open to new projects, collaborations, or just a friendly
            hello. Send a raven across the Bifrost via social or email and I
            will respond swiftly.
          </motion.p>

          {/* Direct Contact Details */}
          <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-2 pt-2">
            <div className="uru-panel group relative flex items-center justify-between gap-3 rounded-lg p-4 transition">
              <a
                href="mailto:sivachandran94@gmail.com"
                className="flex items-center gap-3.5 min-w-0 flex-1"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#38BDF8]/15 text-[#38BDF8] transition group-hover:bg-[#38BDF8] group-hover:text-[#04070D]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-tech text-[10px] font-bold uppercase tracking-[0.25em] text-[#94A3B8]">
                    Direct Email
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                    sivachandran94@gmail.com
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/15 bg-[#070B14]/70 text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-white"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="uru-panel flex items-center gap-3.5 rounded-lg p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#DC2626]/15 text-[#DC2626]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="block font-tech text-[10px] font-bold uppercase tracking-[0.25em] text-[#94A3B8]">
                  Home Realm
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-white">
                  Chennai, India
                </span>
              </div>
            </div>
          </motion.div>

          {/* Instant Action Bar */}
          <motion.div variants={fadeUp} className="pt-2">
            <p className="text-xs text-[#94A3B8] mb-3">
              Ready to open the Bifrost for a new build? Launch an instant thread:
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:sivachandran94@gmail.com"
                className="inline-flex items-center gap-2.5 rounded-md bg-gradient-to-r from-[#38BDF8] to-[#0284C7] px-7 py-3.5 font-tech text-sm md:text-base font-bold uppercase tracking-wider text-[#04070D] shadow-[0_0_25px_rgba(56,189,248,0.45)] transition hover:brightness-110"
              >
                <Zap className="h-4 w-4 fill-[#04070D]" />
                <span>Start Conversation</span>
              </a>
              <a
                href="https://docs.google.com/document/d/1wkx85xMuEQz3rXIi7IvuAn5CQGIWPCZ1w7Ohe3w_JNY/edit?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#F59E0B]/40 bg-[#0E1626] px-6 py-3.5 font-tech text-sm md:text-base font-semibold text-[#F59E0B] transition hover:border-[#F59E0B] hover:bg-[#F59E0B]/15"
              >
                <span>Download CV Scroll</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Bifrost Portal Console */}
        <motion.div variants={fadeUp} className="flex flex-col justify-center">
          <div className="relative overflow-hidden rounded-xl border border-[#38BDF8]/30 bg-[#0E1626] shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
            {/* Prismatic Top Bifrost Trim */}
            <div className="h-1 w-full bifrost-line" />

            {/* Portal Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#04070D] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                </span>
                <span className="font-tech text-[11px] font-bold uppercase tracking-[0.25em] text-white">
                  Bifrost Portal &#x2022; Realm Beacons
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {bifrostBeacons.map((b) => {
                  const isActive = activeBeacon.id === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActiveBeacon(b)}
                      className={`rounded px-2.5 py-1 font-tech text-[10px] font-extrabold uppercase tracking-wider transition ${
                        isActive
                          ? "bg-[#38BDF8] text-[#04070D] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                          : "bg-white/5 text-[#94A3B8] hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {b.beaconCode}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Portal View */}
            <div className="relative min-h-[250px] overflow-hidden p-6 md:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBeacon.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="relative z-10"
                >
                  <div
                    className={`pointer-events-none absolute -inset-8 -z-10 bg-gradient-to-br ${activeBeacon.accentGradient} opacity-90 blur-xl`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-[#38BDF8]" />
                      <span className="font-tech text-[10px] font-bold uppercase tracking-[0.25em] text-[#CBD5E1]">
                        {activeBeacon.realmLabel}
                      </span>
                    </div>
                    <span className="rounded border border-[#4ADE80]/30 bg-[#070B14]/70 px-2 py-0.5 font-tech text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">
                      {activeBeacon.badgeText}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#070B14]/80 text-[#38BDF8] shadow-xl backdrop-blur-md">
                      {activeBeacon.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-white leading-none">
                          {activeBeacon.name}
                        </h3>
                        <span className="rounded bg-[#F59E0B]/15 border border-[#F59E0B]/35 px-2 py-0.5 font-tech text-[9px] font-bold uppercase tracking-wider text-[#F59E0B]">
                          {activeBeacon.tier}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-[#38BDF8]">
                        {activeBeacon.handle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {activeBeacon.synopsis}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {activeBeacon.domains.map((domain) => (
                      <span
                        key={domain}
                        className="rounded-full border border-white/15 bg-[#070B14]/65 px-3 py-1 font-tech text-[11px] font-medium text-[#E2E8F0]"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <a
                      href={activeBeacon.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-md bg-white px-5 py-2.5 font-tech text-xs font-extrabold uppercase tracking-wider text-[#04070D] shadow-lg transition hover:bg-[#38BDF8]"
                    >
                      <Zap className="h-3.5 w-3.5 fill-current" />
                      <span>Cross Bifrost to {activeBeacon.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#CBD5E1]">
                      <Radio className="h-3.5 w-3.5 text-[#4ADE80] animate-pulse" />
                      <span>{activeBeacon.tagline}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Beacon Selector */}
            <div className="border-t border-white/10 bg-[#070B14] p-4">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 font-tech text-[10px] font-bold uppercase tracking-[0.25em] text-[#94A3B8]">
                  <Zap className="h-3 w-3 text-[#38BDF8]" />
                  Select Beacon to Attune Portal
                </span>
                <span className="font-tech text-[10px] text-[#94A3B8]">
                  2 Active Realms
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {bifrostBeacons.map((b) => {
                  const isSelected = activeBeacon.id === b.id;
                  return (
                    <div
                      key={b.id}
                      onMouseEnter={() => setActiveBeacon(b)}
                      onClick={() => setActiveBeacon(b)}
                      className={`group/card relative flex items-center justify-between gap-3 rounded-lg border p-3.5 transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#38BDF8] bg-[#152136] shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                          : "border-white/10 bg-[#0E1626] opacity-75 hover:opacity-100 hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isSelected
                              ? "bg-[#38BDF8] text-[#04070D]"
                              : "bg-white/10 text-[#CBD5E1] group-hover/card:text-white"
                          }`}
                        >
                          {b.icon}
                        </div>
                        <div className="min-w-0">
                          <span className="block text-sm font-bold text-white truncate">
                            {b.name}
                          </span>
                          <span className="block text-[10px] uppercase tracking-wider text-[#94A3B8] truncate">
                            {b.tagline}
                          </span>
                        </div>
                      </div>

                      <a
                        href={b.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#070B14]/70 text-white transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04070D]"
                        title={`Open ${b.name}`}
                        aria-label={`Open ${b.name}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
