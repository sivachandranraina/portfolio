import { useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Navbar, {
  VIEWER_PROFILES,
  type ViewerProfile,
  WhoIsWatchingModal,
} from "./components/Navbar";
import ThorIntroLoader from "./components/ThorIntroLoader";
import ThunderEffect from "./components/ThunderEffect";
import CustomCursor from "./components/CustomCursor";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeProfile, setActiveProfile] = useState<ViewerProfile>(
    VIEWER_PROFILES[0]
  );
  const [whoIsWatchingOpen, setWhoIsWatchingOpen] = useState(false);
  const [serviceCode, setServiceCode] = useState("NKK-2015-2026");

  return (
    <div className="min-h-screen bg-[#070B14] text-white relative selection:bg-[#38BDF8] selection:text-[#04070D]">
      {/* Mjölnir Storm Intro Loader */}
      <ThorIntroLoader
        isOpen={showIntro}
        onComplete={() => setShowIntro(false)}
      />

      {/* Ambient & Interactive Thunder & Lightning Canvas */}
      <ThunderEffect />

      {/* Electric Lightning Cursor */}
      <CustomCursor />

      {/* Subtle Storm Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
        }}
      />

      {/* Asgardian Citadel Header */}
      <Navbar
        activeProfile={activeProfile}
        onSelectProfile={setActiveProfile}
        onOpenWhoIsWatching={() => setWhoIsWatchingOpen(true)}
      />

      {/* Asgardian Council Realm Allegiance Modal */}
      <WhoIsWatchingModal
        isOpen={whoIsWatchingOpen}
        activeProfile={activeProfile}
        onSelect={setActiveProfile}
        onClose={() => setWhoIsWatchingOpen(false)}
      />

      {/* Main Content */}
      <main className="relative z-[3]">
        <Hero greeting={activeProfile.greeting} />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>

      {/* Asgardian Citadel Footer */}
      <footer className="relative z-10 bg-[#04070D] py-14 text-[#94A3B8]">
        <div className="absolute top-0 left-0 right-0 h-[1px] bifrost-line opacity-60" />
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <p className="text-sm">
            Questions or project inquiries? Summon via{" "}
            <a
              href="mailto:sivachandran94@gmail.com"
              className="text-[#E2E8F0] underline hover:text-[#38BDF8]"
            >
              sivachandran94@gmail.com
            </a>
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 font-tech text-xs sm:grid-cols-4">
            <a href="#home" className="hover:text-[#38BDF8] hover:underline">
              Asgardian Citadel
            </a>
            <a href="#about" className="hover:text-[#38BDF8] hover:underline">
              Codex &amp; Lore
            </a>
            <a href="#skills" className="hover:text-[#38BDF8] hover:underline">
              Nidavellir Forge
            </a>
            <a href="#work" className="hover:text-[#38BDF8] hover:underline">
              Nine Realms
            </a>
            <a
              href="https://docs.google.com/document/d/1wkx85xMuEQz3rXIi7IvuAn5CQGIWPCZ1w7Ohe3w_JNY/edit?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#38BDF8] hover:underline"
            >
              Official CV Scroll
            </a>
            <a
              href="https://www.linkedin.com/in/sivachandran-nkk"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#38BDF8] hover:underline"
            >
              LinkedIn Realm
            </a>
            <a
              href="https://instagram.com/sivachandranraina"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#38BDF8] hover:underline"
            >
              Instagram Chronicles
            </a>
            <button
              type="button"
              onClick={() => setWhoIsWatchingOpen(true)}
              className="text-left hover:text-[#38BDF8] hover:underline"
            >
              Switch Realm Allegiance
            </button>
            <button
              type="button"
              onClick={() => setShowIntro(true)}
              className="text-left text-[#38BDF8] font-semibold hover:underline"
            >
              Summon Intro Storm
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() =>
                setServiceCode(
                  serviceCode === "NKK-2015-2026"
                    ? "ODINFORCE-ARCHITECT-99"
                    : "NKK-2015-2026"
                )
              }
              className="rounded border border-[#38BDF8]/40 px-3 py-1.5 font-tech text-xs text-[#94A3B8] transition hover:border-[#38BDF8] hover:text-white"
            >
              Bifrost Beacon: {serviceCode}
            </button>

            <div className="font-tech text-xs uppercase tracking-[0.28em] text-[#CBD5E1]">
              ᛟ Forged in Nidavellir by{" "}
              <span className="font-bold text-[#DC2626]">Sivachandran</span>{" "}
              <span className="text-[#38BDF8]">⚡</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
