import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

// Import all critical portfolio assets so we can preload & verify they are fully downloaded
import profileImage from "../assets/gemini-bg.png";
import presidioOutside from "../assets/experience/presidio-outside.jpg";
import commutatusOutside from "../assets/experience/commutatus-outside.jpg";
import infofacesOutside from "../assets/experience/infofaces-outside.jpg";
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

const CRITICAL_IMAGE_URLS = [
  profileImage,
  presidioOutside,
  commutatusOutside,
  infofacesOutside,
  awsBadge,
  azureAssociateBadge,
  azureFundamentalsBadge,
  awsIcon,
  azureIcon,
  geminiIcon,
  nodeIcon,
  pythonIcon,
  codexLogo,
  claudeLogo,
  copilotLogo,
  antigravityLogo,
];

interface ThorIntroLoaderProps {
  isOpen: boolean;
  onComplete: () => void;
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;

    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().then(() => resolve()).catch(() => resolve());
      } else {
        resolve();
      }
    };

    if (img.complete) {
      finish();
    } else {
      img.onload = finish;
      img.onerror = () => resolve();
    }
  });
}

function waitForWindowLoad(): Promise<void> {
  if (document.readyState === "complete") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

function waitForFonts(): Promise<void> {
  if ("fonts" in document && document.fonts?.ready) {
    return document.fonts.ready.then(() => undefined).catch(() => undefined);
  }
  return Promise.resolve();
}

export default function ThorIntroLoader({
  isOpen,
  onComplete,
}: ThorIntroLoaderProps) {
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    const loadAllAssets = async () => {
      const minDisplayDelay = new Promise<void>((res) => setTimeout(res, 650));

      await Promise.all([
        minDisplayDelay,
        waitForWindowLoad(),
        waitForFonts(),
        ...CRITICAL_IMAGE_URLS.map(preloadImage),
      ]);

      if (!cancelled) {
        onComplete();
      }
    };

    loadAllAssets();

    return () => {
      cancelled = true;
    };
  }, [isOpen, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="thor-storm-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0A0E17] select-none overflow-hidden"
        >
          {/* Ambient Storm Glow */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-[110px]" />
          <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#DC2626]/10 blur-[90px]" />

          {/* Center Asgardian Mjölnir Crest */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative flex flex-col items-center gap-7"
          >
            <div className="relative flex h-24 w-20 items-center justify-center rounded-xl border border-[#38BDF8]/50 bg-gradient-to-b from-[#162033] via-[#0F1624] to-[#060911] shadow-[0_0_45px_rgba(56,189,248,0.45)]">
              {/* Crimson Cape Accent Strip */}
              <span className="absolute -bottom-1 left-3 right-3 h-1 rounded-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#991B1B]" />
              <Zap className="h-10 w-10 text-[#38BDF8] fill-[#38BDF8]/25 drop-shadow-[0_0_16px_rgba(0,212,255,0.9)] animate-pulse" />
            </div>

            <div className="text-center">
              <p className="font-display text-xs uppercase tracking-[0.42em] text-[#CBD5E1]">
                Summoning the Bifrost
              </p>
            </div>

            {/* Electric Spinner */}
            <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#38BDF8]/20 border-t-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.5)]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
