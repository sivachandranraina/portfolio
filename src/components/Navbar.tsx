import { useEffect, useState } from "react";
import { Bell, ChevronDown, CloudLightning, Shield, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerThunderStrike } from "../lib/thunder";

export interface ViewerProfile {
  id: string;
  name: string;
  badge: string;
  gradient: string;
  greeting: string;
}

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: "recruiter",
    name: "Recruiter",
    badge: "Midgard",
    gradient: "from-[#DC2626] via-[#991B1B] to-[#450A0A]",
    greeting: "Asgardian Dossier • Attuned for Talent & Hiring Leaders",
  },
  {
    id: "developer",
    name: "Tech Lead",
    badge: "Nidavellir",
    gradient: "from-[#38BDF8] via-[#0284C7] to-[#0C4A6E]",
    greeting: "Nidavellir Forge • Attuned for Cloud Architects & AI Engineers",
  },
  {
    id: "collaborator",
    name: "Founder",
    badge: "Asgard",
    gradient: "from-[#F59E0B] via-[#B45309] to-[#451A03]",
    greeting: "Odinforce Council • Attuned for Founders & Product Builders",
  },
  {
    id: "adventurer",
    name: "Stargazer",
    badge: "Bifrost",
    gradient: "from-[#64748B] via-[#334155] to-[#0F172A]",
    greeting: "Bifrost Gate • Attuned for Fellow Vibe Coders & Explorers",
  },
];

interface NavbarProps {
  activeProfile: ViewerProfile;
  onSelectProfile: (profile: ViewerProfile) => void;
  onOpenWhoIsWatching: () => void;
}

const navLinks = [
  { label: "Asgard", href: "#home" },
  { label: "Codex", href: "#about" },
  { label: "Nidavellir", href: "#skills" },
  { label: "Realms", href: "#work" },
  { label: "Bifrost", href: "#contact" },
];

const notifications = [
  {
    title: "Realm III Active: Presidio",
    sub: "Associate Architect • CHOP AI, Synapse AI & ECU Health AI",
    time: "Mjölnir Tier",
    href: "#work",
  },
  {
    title: "Relic Forged: AWS GenAI Pro",
    sub: "Generative AI Developer - Professional Badge",
    time: "Odinforce",
    href: "#skills",
  },
  {
    title: "Bifrost Cockpit Charged",
    sub: "Antigravity, Claude Code, GitHub Copilot & Codex",
    time: "Active",
    href: "#skills",
  },
];

export default function Navbar({
  activeProfile,
  onOpenWhoIsWatching,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileBrowseOpen, setMobileBrowseOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#070B14]/92 backdrop-blur-md border-b border-[#38BDF8]/20 shadow-[0_8px_30px_rgba(0,0,0,0.85)] py-3.5"
          : "bg-gradient-to-b from-[#04070D]/95 via-[#070B14]/60 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Left: Mjölnir Crest + Asgardian Wordmark */}
        <div className="flex items-center gap-5">
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Sivachandran Asgard Home"
          >
            {/* Custom Mjölnir Hammer Crest */}
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/50 bg-gradient-to-b from-[#152136] to-[#070B14] text-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.4)] transition-transform group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden="true"
              >
                <path d="M4 5h16v6H4V5zm6 6h4v9a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-9zm-7-4h1v2H3V7zm17 0h1v2h-1V7z" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] bg-gradient-to-r from-white via-[#E2E8F0] to-[#38BDF8] bg-clip-text text-transparent">
                SIVACHANDRAN
              </span>
              <span className="text-[9px] font-tech uppercase tracking-[0.35em] text-[#F59E0B]">
                Asgardian Architect
              </span>
            </div>
          </a>

          {/* Mobile Realm Menu */}
          <div className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMobileBrowseOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded border border-[#38BDF8]/25 bg-[#0E1626]/80 px-2.5 py-1 text-xs font-semibold tracking-wider text-[#E2E8F0] hover:text-[#38BDF8]"
            >
              <span>Realms</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  mobileBrowseOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {mobileBrowseOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 mt-3 w-48 rounded-md border border-[#38BDF8]/30 bg-[#070B14]/95 py-2 shadow-2xl backdrop-blur-xl"
                >
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileBrowseOpen(false)}
                      className="block px-5 py-2.5 text-center font-tech text-xs font-medium uppercase tracking-widest text-[#E2E8F0] transition hover:bg-[#38BDF8]/15 hover:text-[#38BDF8]"
                    >
                      {link.label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center: Asgardian Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 font-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#CBD5E1]">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative py-1.5 transition-colors hover:text-[#38BDF8] ${
                idx === 0 ? "text-white" : "text-[#CBD5E1]"
              } after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#DC2626] after:via-[#F59E0B] after:to-[#38BDF8] after:transition-all hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Scroll (CV), Lightning Trigger, Heimdall Dispatches, Realm Allegiance */}
        <div className="flex items-center gap-3.5 sm:gap-5">
          <a
            href="https://docs.google.com/document/d/1wkx85xMuEQz3rXIi7IvuAn5CQGIWPCZ1w7Ohe3w_JNY/edit?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-1.5 font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B] transition hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#04070D]"
          >
            Scroll / CV
          </a>

          {/* Quick Thunder Strike Button */}
          <button
            type="button"
            onClick={(e) => triggerThunderStrike(e.clientX, e.clientY)}
            className="hidden md:flex h-9 w-9 items-center justify-center rounded-full border border-[#38BDF8]/30 bg-[#0E1626] text-[#38BDF8] transition hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04070D] hover:shadow-[0_0_16px_rgba(56,189,248,0.6)]"
            title="Summon Thunder Strike"
            aria-label="Summon Thunder Strike"
          >
            <CloudLightning className="h-4 w-4" />
          </button>

          {/* Heimdall's Dispatches */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0E1626] text-[#E2E8F0] transition hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
              aria-label="Heimdall's Dispatches"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-3 w-80 overflow-hidden rounded-lg border border-[#38BDF8]/30 bg-[#070B14]/95 shadow-2xl backdrop-blur-xl"
                >
                  <div className="border-b border-white/10 bg-[#0E1626] px-4 py-2.5 flex items-center justify-between">
                    <span className="font-tech text-xs font-bold uppercase tracking-wider text-white">
                      Heimdall&apos;s Dispatches
                    </span>
                    <span className="text-[11px] font-semibold text-[#38BDF8]">
                      3 Signals
                    </span>
                  </div>
                  <div className="divide-y divide-white/10">
                    {notifications.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        onClick={() => setShowNotifications(false)}
                        className="flex items-start gap-3 p-3.5 transition hover:bg-[#38BDF8]/10"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#38BDF8]/15 text-[#38BDF8]">
                          <Zap className="h-3.5 w-3.5 fill-current" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-white">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#94A3B8] line-clamp-2">
                            {item.sub}
                          </p>
                          <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
                            {item.time}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Realm Allegiance Crest */}
          <button
            type="button"
            data-cursor="profile"
            onClick={onOpenWhoIsWatching}
            className="group flex items-center gap-2 rounded-full border border-white/15 bg-[#0E1626] py-1 pl-1 pr-2.5 transition hover:border-[#38BDF8]/60 focus:outline-none"
            title={`Allegiance: ${activeProfile.badge} (${activeProfile.name})`}
          >
            <div
              className={`relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${activeProfile.gradient} shadow-md ring-1 ring-[#38BDF8]/50`}
            >
              <Zap className="h-3.5 w-3.5 text-white fill-white/30" />
            </div>
            <span className="hidden xl:inline font-tech text-[11px] font-semibold uppercase tracking-wider text-[#CBD5E1] group-hover:text-white">
              {activeProfile.badge}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#38BDF8]" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function WhoIsWatchingModal({
  isOpen,
  activeProfile,
  onSelect,
  onClose,
}: {
  isOpen: boolean;
  activeProfile: ViewerProfile;
  onSelect: (profile: ViewerProfile) => void;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#070B14]/98 px-6 backdrop-blur-xl"
        >
          <div className="absolute top-6 left-6 md:left-12 flex items-center gap-2.5">
            <Zap className="h-5 w-5 text-[#38BDF8]" />
            <span className="font-display text-2xl md:text-3xl tracking-[0.16em] bg-gradient-to-r from-white to-[#38BDF8] bg-clip-text text-transparent">
              ASGARDIAN COUNCIL
            </span>
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-wide text-white uppercase">
              Choose Your Realm Allegiance
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#94A3B8]">
              Attune the Bifrost to your role before stepping into the forge
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 md:gap-8">
              {VIEWER_PROFILES.map((profile) => {
                const isSelected = profile.id === activeProfile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => {
                      onSelect(profile);
                      onClose();
                    }}
                    className="group flex flex-col items-center focus:outline-none"
                  >
                    <div
                      className={`relative flex h-28 w-28 md:h-36 md:w-36 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br ${profile.gradient} transition-all duration-200 group-hover:scale-105 group-hover:ring-4 group-hover:ring-[#38BDF8] ${
                        isSelected
                          ? "ring-4 ring-[#38BDF8] shadow-[0_0_30px_rgba(56,189,248,0.45)]"
                          : ""
                      }`}
                    >
                      <Shield className="h-14 w-14 text-white/90 drop-shadow" />
                      <Zap className="absolute h-6 w-6 text-white fill-white/40" />

                      <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {profile.badge}
                      </span>
                    </div>
                    <span className="mt-3 font-tech text-sm md:text-base font-semibold uppercase tracking-wider text-[#94A3B8] transition-colors group-hover:text-white">
                      {profile.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-12">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded border border-[#38BDF8]/50 px-6 py-2.5 font-tech text-xs md:text-sm uppercase tracking-[0.2em] text-[#E2E8F0] transition hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-white"
              >
                <Zap className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>Return to Asgard</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
