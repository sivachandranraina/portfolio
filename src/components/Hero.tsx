import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, CloudLightning, ScrollText, Compass } from "lucide-react";
import { triggerThunderStrike } from "../lib/thunder";

type WeaponMode = "dual" | "mjolnir" | "stormbreaker";

interface HeroProps {
  greeting?: string;
}

const thorAttributes = [
  {
    label: "10+ Yrs Forging",
    tone: "border-[#38BDF8]/45 text-[#38BDF8] bg-[#38BDF8]/10",
  },
  {
    label: "Associate Architect",
    tone: "border-[#F59E0B]/45 text-[#F59E0B] bg-[#F59E0B]/10",
  },
  {
    label: "Azure & AWS",
    tone: "border-[#94A3B8]/40 text-[#E2E8F0] bg-[#0E1626]/80",
  },
  {
    label: "Agentic GenAI",
    tone: "border-[#DC2626]/50 text-[#FCA5A5] bg-[#DC2626]/15",
  },
];

export default function Hero({ greeting }: HeroProps) {
  const [weaponMode, setWeaponMode] = useState<WeaponMode>("dual");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14, delayChildren: 0.18 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#070B14]"
    >
      {/* Asgardian Storm Sky & Atmospheric Layers */}
      <div className="pointer-events-none absolute inset-0">
        {/* Deep Storm Gradient Base */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(56,189,248,0.16),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(220,38,38,0.12),transparent_50%),linear-gradient(180deg,#04070D_0%,#070B14_55%,#0A1120_100%)]" />

        {/* Vertical Bifrost Light Shaft */}
        <div className="absolute right-[16%] top-0 bottom-0 hidden w-56 bg-gradient-to-b from-[#38BDF8]/18 via-[#818CF8]/10 to-transparent blur-3xl lg:block" />
        <div className="absolute right-[21%] top-0 bottom-0 hidden w-16 bg-gradient-to-b from-[#00E5FF]/15 via-[#F59E0B]/10 to-transparent blur-xl lg:block" />

        {/* Drifting Storm Cloud Mist */}
        <div className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#38BDF8]/10 blur-[150px]" />
        <div className="absolute right-8 bottom-12 h-96 w-96 rounded-full bg-[#DC2626]/15 blur-[150px]" />

        {/* Subtle Norse Runic Watermark */}
        <div className="absolute right-10 top-24 hidden select-none font-display text-[120px] tracking-[0.25em] text-[#38BDF8]/[0.04] lg:block">
          ᚦᛟᚱ
        </div>
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 pb-16 pt-28 md:px-12 md:pb-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Asgardian Typography & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left text-white"
          >
            {greeting && (
              <motion.div
                variants={itemVariants}
                className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/35 bg-[#0E1626]/85 px-4 py-1.5 font-tech text-xs font-medium text-[#E2E8F0] backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.18)]"
              >
                <Zap className="h-3.5 w-3.5 text-[#38BDF8] fill-[#38BDF8]/30 animate-pulse" />
                <span>{greeting}</span>
              </motion.div>
            )}

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-gradient-to-r from-[#DC2626] to-[#F59E0B]" />
              <span className="font-tech text-xs md:text-sm font-bold uppercase tracking-[0.35em] text-[#F59E0B]">
                God of Cloud &amp; Generative AI
              </span>
              <span className="text-[#38BDF8] text-xs">ᛟ</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-3 font-display font-extrabold uppercase text-[44px] sm:text-[68px] md:text-[84px] leading-[0.95] tracking-[0.06em] bg-gradient-to-b from-white via-[#E2E8F0] to-[#94A3B8] bg-clip-text text-transparent drop-shadow-[0_10px_35px_rgba(56,189,248,0.28)]"
            >
              Sivachandran
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="mt-2 flex items-center gap-4"
            >
              <span className="font-display text-xl md:text-2xl font-bold tracking-[0.45em] text-[#38BDF8] drop-shadow-[0_0_14px_rgba(56,189,248,0.65)]">
                NKK
              </span>
              <div className="h-[2px] w-32 bifrost-line" />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              {thorAttributes.map((attr) => (
                <span
                  key={attr.label}
                  className={`rounded-md border px-3 py-1 font-tech text-xs font-bold uppercase tracking-wider backdrop-blur-sm ${attr.tone}`}
                >
                  {attr.label}
                </span>
              ))}
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl text-base md:text-lg lg:text-xl font-normal leading-relaxed text-[#CBD5E1]"
            >
              I forge AI solutions, Python systems, and full-stack cloud
              architectures with the resilience of Uru steel—turning ambitious
              ideas into storm-proof enterprise products.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                onClick={() => triggerThunderStrike()}
                className="inline-flex items-center gap-2.5 rounded-md bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#0284C7] px-7 py-3.5 font-tech text-sm md:text-base font-bold uppercase tracking-wider text-[#04070D] shadow-[0_0_30px_rgba(56,189,248,0.5)] transition hover:brightness-110 active:scale-95"
              >
                <Compass className="h-5 w-5" />
                <span>Enter Nine Realms</span>
              </a>

              <button
                type="button"
                onClick={(e) => triggerThunderStrike(e.clientX, e.clientY)}
                className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/60 bg-[#0E1626]/90 px-6 py-3.5 font-tech text-sm md:text-base font-bold uppercase tracking-wider text-[#38BDF8] shadow-[0_0_22px_rgba(56,189,248,0.22)] backdrop-blur-md transition hover:bg-[#38BDF8]/15 hover:border-[#38BDF8] active:scale-95"
              >
                <CloudLightning className="h-5 w-5" />
                <span>Summon Thunder</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#DC2626] bg-gradient-to-r from-[#DC2626] to-[#991B1B] px-6 py-3.5 font-tech text-sm md:text-base font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(220,38,38,0.45)] transition hover:brightness-110 active:scale-95"
              >
                <Zap className="h-4 w-4 fill-white/30" />
                <span>Open Bifrost</span>
              </a>

              <a
                href="https://docs.google.com/document/d/1wkx85xMuEQz3rXIi7IvuAn5CQGIWPCZ1w7Ohe3w_JNY/edit?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#F59E0B]/40 bg-[#0E1626]/75 px-5 py-3.5 font-tech text-sm font-semibold uppercase tracking-wider text-[#F59E0B] backdrop-blur-md transition hover:border-[#F59E0B] hover:bg-[#F59E0B]/15"
              >
                <ScrollText className="h-4 w-4" />
                <span>CV Scroll</span>
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-3 font-tech text-xs md:text-sm tracking-widest uppercase text-[#94A3B8]"
            >
              <span className="font-bold text-white">Powers:</span>
              <span>Agentic AI</span>
              <span className="text-[#38BDF8]">⚡</span>
              <span>Vibe Coder</span>
              <span className="text-[#38BDF8]">⚡</span>
              <span>Pythonista</span>
              <span className="text-[#38BDF8]">⚡</span>
              <span>TypeScriptist</span>
            </motion.div>
          </motion.div>

          {/* Right: Bespoke Asgardian Mjölnir & Stormbreaker Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.25 }}
            className="relative flex flex-col items-center justify-center"
          >
            <button
              type="button"
              onClick={(e) => triggerThunderStrike(e.clientX, e.clientY)}
              title="Click to summon Bifrost lightning"
              aria-label="Interactive Mjölnir and Stormbreaker centerpiece — click to summon lightning"
              className="group relative flex h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] items-center justify-center rounded-full focus:outline-none cursor-pointer"
            >
              {/* Outer Electric Storm Halo */}
              <div className="absolute inset-4 rounded-full bg-[#38BDF8]/15 blur-3xl transition-all duration-500 group-hover:bg-[#38BDF8]/30" />
              <div className="absolute inset-12 rounded-full bg-[#DC2626]/10 blur-2xl" />

              {/* Rotating Outer Runic Ring */}
              <motion.svg
                viewBox="0 0 400 400"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-full w-full text-[#38BDF8]/35"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="182"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="8 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="164"
                  fill="none"
                  stroke="#F59E0B"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="3 14"
                />
              </motion.svg>

              {/* Counter-Rotating Inner Armor Ring */}
              <motion.svg
                viewBox="0 0 400 400"
                animate={{ rotate: -360 }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="134"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="24 12 6 12"
                />
              </motion.svg>

              {/* Weapons Stage */}
              <div className="relative z-10 flex h-64 w-64 sm:h-80 sm:w-80 items-center justify-center">
                {/* Mjölnir SVG */}
                {(weaponMode === "mjolnir" || weaponMode === "dual") && (
                  <motion.svg
                    viewBox="0 0 300 320"
                    initial={false}
                    animate={
                      weaponMode === "dual"
                        ? { x: -24, y: 10, rotate: -26, scale: 0.84 }
                        : { x: 0, y: 0, rotate: 0, scale: 1 }
                    }
                    whileHover={
                      weaponMode === "dual"
                        ? { scale: 0.9, rotate: -22 }
                        : { scale: 1.06, rotate: -3 }
                    }
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className={`${
                      weaponMode === "dual" ? "absolute" : "relative"
                    } h-64 w-64 sm:h-80 sm:w-80 drop-shadow-[0_0_32px_rgba(56,189,248,0.45)]`}
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="uruHead" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E2E8F0" />
                        <stop offset="45%" stopColor="#64748B" />
                        <stop offset="100%" stopColor="#1E293B" />
                      </linearGradient>
                      <linearGradient id="uruBevel" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#0F172A" stopOpacity="0.85" />
                      </linearGradient>
                      <linearGradient id="handleLeather" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#451A03" />
                        <stop offset="50%" stopColor="#78350F" />
                        <stop offset="100%" stopColor="#271204" />
                      </linearGradient>
                      <linearGradient id="capeRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#EF4444" />
                        <stop offset="100%" stopColor="#7F1D1D" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M42 78 L88 94 L66 116 L104 128"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.85"
                    />
                    <path
                      d="M258 70 L212 92 L236 112 L196 126"
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.85"
                    />

                    <path
                      d="M150 258 C178 268, 206 286, 224 268 C236 256, 212 238, 174 246"
                      fill="none"
                      stroke="url(#capeRibbon)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />

                    <rect
                      x="139"
                      y="144"
                      width="22"
                      height="118"
                      rx="4"
                      fill="url(#handleLeather)"
                      stroke="#F59E0B"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M139 168 L161 176 M139 188 L161 196 M139 208 L161 216 M139 228 L161 236"
                      stroke="#F59E0B"
                      strokeWidth="2"
                      strokeOpacity="0.65"
                    />

                    <rect x="133" y="256" width="34" height="14" rx="4" fill="#F59E0B" />
                    <circle cx="150" cy="276" r="7" fill="#94A3B8" stroke="#F59E0B" strokeWidth="2" />

                    <polygon
                      points="62,56 238,56 254,74 254,132 238,148 62,148 46,132 46,74"
                      fill="url(#uruHead)"
                      stroke="#CBD5E1"
                      strokeWidth="2.2"
                    />
                    <polygon
                      points="68,62 232,62 242,74 58,74"
                      fill="url(#uruBevel)"
                      opacity="0.55"
                    />
                    <rect
                      x="70"
                      y="74"
                      width="160"
                      height="58"
                      rx="4"
                      fill="none"
                      stroke="#38BDF8"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />

                    <g
                      stroke="#38BDF8"
                      strokeWidth="2.6"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M150 82 L170 118 L130 118 Z" />
                      <circle cx="150" cy="105" r="14" stroke="#00E5FF" strokeOpacity="0.8" />
                    </g>

                    <rect
                      x="140"
                      y="44"
                      width="20"
                      height="12"
                      rx="3"
                      fill="#94A3B8"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                    />
                  </motion.svg>
                )}

                {/* Stormbreaker SVG (Nidavellir King's Weapon: Uru Axe + Hammer Poll + Groot Handle) */}
                {(weaponMode === "stormbreaker" || weaponMode === "dual") && (
                  <motion.svg
                    viewBox="0 0 320 340"
                    initial={false}
                    animate={
                      weaponMode === "dual"
                        ? { x: 24, y: -4, rotate: 24, scale: 0.9 }
                        : { x: 0, y: 0, rotate: 0, scale: 1.05 }
                    }
                    whileHover={
                      weaponMode === "dual"
                        ? { scale: 0.96, rotate: 20 }
                        : { scale: 1.1, rotate: 3 }
                    }
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="relative h-64 w-64 sm:h-80 sm:w-80 drop-shadow-[0_0_38px_rgba(0,229,255,0.5)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="stormAxeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F1F5F9" />
                        <stop offset="40%" stopColor="#94A3B8" />
                        <stop offset="100%" stopColor="#1E293B" />
                      </linearGradient>
                      <linearGradient id="stormEdgeGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#E0F2FE" />
                        <stop offset="50%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#0284C7" />
                      </linearGradient>
                      <linearGradient id="grootWood" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3F2312" />
                        <stop offset="50%" stopColor="#7C4A27" />
                        <stop offset="100%" stopColor="#29170B" />
                      </linearGradient>
                    </defs>

                    {/* Bifrost & Lightning Arcs around Stormbreaker */}
                    <path
                      d="M44 86 L82 98 L62 120 L102 128"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M274 72 L238 96 L258 118 L218 134"
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Groot Twisted Branch Handle */}
                    <path
                      d="M154 118 C148 160, 162 195, 150 238 C144 260, 156 286, 146 312"
                      fill="none"
                      stroke="url(#grootWood)"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    {/* Bark & Vine Detailing */}
                    <path
                      d="M150 138 C162 156, 142 182, 156 206 C164 226, 142 254, 152 288"
                      fill="none"
                      stroke="#A16207"
                      strokeOpacity="0.65"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Groot Root Pommel */}
                    <path
                      d="M146 306 L136 322 M146 306 L156 320 M146 306 L146 325"
                      stroke="#7C4A27"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Uru Collar / Binding Around Handle */}
                    <path
                      d="M138 112 L172 112 L168 138 L142 138 Z"
                      fill="#475569"
                      stroke="#CBD5E1"
                      strokeWidth="1.5"
                    />
                    {/* Groot Vine Wrapping Axe Head */}
                    <path
                      d="M136 102 C150 92, 166 96, 174 108"
                      fill="none"
                      stroke="#7C4A27"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />

                    {/* Stormbreaker Hammer Poll (Left Side) */}
                    <polygon
                      points="86,74 138,74 138,126 86,126 74,114 74,86"
                      fill="url(#stormAxeMetal)"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                    />
                    <line
                      x1="88"
                      y1="88"
                      x2="128"
                      y2="88"
                      stroke="#38BDF8"
                      strokeWidth="1.8"
                      strokeOpacity="0.7"
                    />
                    <line
                      x1="88"
                      y1="112"
                      x2="128"
                      y2="112"
                      stroke="#38BDF8"
                      strokeWidth="1.8"
                      strokeOpacity="0.7"
                    />

                    {/* Stormbreaker Crescent Axe Blade (Right Side) */}
                    <path
                      d="M170 76 C206 68, 242 48, 260 32 C272 78, 272 126, 256 172 C236 152, 206 132, 170 124 Z"
                      fill="url(#stormAxeMetal)"
                      stroke="#E2E8F0"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    {/* Glowing Bifrost Cutting Edge */}
                    <path
                      d="M258 34 C270 78, 270 126, 254 170"
                      fill="none"
                      stroke="url(#stormEdgeGlow)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    {/* Engraved Axe Rune */}
                    <path
                      d="M196 92 L226 100 L196 108"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                )}
              </div>
            </button>

            {/* Weapon Switcher Pills */}
            <div className="mt-2 flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0E1626]/90 p-1 backdrop-blur-md">
              {(
                [
                  { id: "dual", label: "Dual Wield" },
                  { id: "mjolnir", label: "Mjölnir" },
                  { id: "stormbreaker", label: "Stormbreaker" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setWeaponMode(item.id);
                    triggerThunderStrike();
                  }}
                  className={`rounded-full px-3.5 py-1 font-tech text-[10px] font-bold uppercase tracking-wider transition ${
                    weaponMode === item.id
                      ? "bg-[#38BDF8] text-[#04070D] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                      : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bifrost Horizon Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bifrost-line opacity-60" />
    </section>
  );
}
