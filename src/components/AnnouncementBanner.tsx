import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type Announcement = {
  id: string;
  label: string;
  text: string;
  mobileText: string;
  cta: string;
  href: string;
};

const announcements: Announcement[] = [
  {
    id: "blew",
    label: "Setupr Lab",
    text: "Blew by Setupr: Zero-dashboard publishing autopilot for AI agents",
    mobileText: "Blew by Setupr: Publishing autopilot for AI agents",
    cta: "Explore Blew",
    href: "/lab",
  },
  {
    id: "brain",
    label: "MCP Hub",
    text: "Give ChatGPT, Cursor and Claude persistent memory with SetuprAI Brain MCP",
    mobileText: "SetuprAI Brain MCP: Persistent agent memory",
    cta: "Discover",
    href: "https://mcp.setupr.com",
  },
  {
    id: "extension",
    label: "Extension",
    text: "SetuprAI Chrome Extension: Refine prompts directly over any AI workspace",
    mobileText: "SetuprAI Extension: Refine prompts live in Chrome",
    cta: "Install now",
    href: "https://chromewebstore.google.com/detail/setuprai/noeomffmnjlmdiolapemafcoabgenong",
  },
];

const AnnouncementBanner = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % announcements.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const item = announcements[index];

  return (
    <div className="relative overflow-hidden border-b border-[rgba(239,233,222,0.08)] bg-[#12110f]">
      <div className="container px-4 md:px-6">
        <div className="relative flex h-9 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.a
              key={item.id}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group flex min-w-0 items-center gap-2 text-xs text-[#aaa398] hover:text-[#efe9de] transition-colors"
            >
              <span className="hidden sm:inline font-mono text-[11px] text-[#f08243]">
                {item.label}
              </span>
              <span className="hidden sm:inline text-[#8a847a]" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline truncate">{item.text}</span>
              <span className="sm:hidden truncate">{item.mobileText}</span>
              <span className="hidden shrink-0 items-center gap-1 font-medium text-[#efe9de] sm:inline-flex">
                {item.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#f08243] sm:hidden" />
            </motion.a>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBanner;
