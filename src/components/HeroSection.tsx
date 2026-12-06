import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { DotButton } from "@/components/ui/DotButton";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FocusMode = "studio" | "operations" | "formation";

const FOCUS_SPECS: Record<
  FocusMode,
  {
    tab: string;
    eyebrow: string;
    title: string;
    summary: string;
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
    items: string[];
    ctaLabel: string;
    href: string;
  }
> = {
  studio: {
    tab: "Setupr Lab",
    eyebrow: "AI Tooling & Blew MCP",
    title: "Blew MCP + Zero-Overhead Tooling",
    summary:
      "Connect AI assistants directly to clean developer workflows, browser sessions, and autonomous publishing pipelines.",
    imageSrc: "/images/reference/halftone-clouds-blue.jpg",
    imageAlt: "Halftone sky cloud matrix representing fast cloud tooling",
    imageCaption: "Cloud-native MCP runtimes without local clutter",
    items: [
      "IDE & ChatGPT MCP protocol support",
      "Authenticated browser-session execution",
      "Open-source core maintained by Setupr Lab",
    ],
    ctaLabel: "Explore Setupr Lab",
    href: "/lab",
  },
  operations: {
    tab: "Web & APIs",
    eyebrow: "Production Software",
    title: "Full-Stack Websites & Integrations",
    summary:
      "Custom web platforms, payment gateways, customer onboarding portals, and CRM automations engineered end to end.",
    imageSrc: "/images/editorial/hero-web-systems.jpg",
    imageAlt: "Brushed anodized server blades with matte black ports and a Signal Orange pin",
    imageCaption: "Structured multi-layer architecture built to scale",
    items: [
      "Production React & Next.js web builds",
      "Stripe & regional payment webhook wiring",
      "Automated CRM routing & team runbooks",
    ],
    ctaLabel: "Browse digital systems",
    href: "/services#digital-presence",
  },
  formation: {
    tab: "Formation",
    eyebrow: "Entity Foundation",
    title: "Global Entity & Compliance Setup",
    summary:
      "Formal business registration, governance charters, tax ID preparation, and banking packets matched to your region.",
    imageSrc: "/images/editorial/hero-formation-seal.jpg",
    imageAlt: "Cream cotton incorporation dossiers beside a black steel desktop seal press",
    imageCaption: "Clean paperwork and structured governance",
    items: [
      "Pre-verified entity structure selection",
      "Standard client NDAs, MSAs & charters",
      "Jurisdiction-clear statutory checklists",
    ],
    ctaLabel: "View formation services",
    href: "/services#business-formation",
  },
};

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFocus, setActiveFocus] = useState<FocusMode>("studio");
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const rawHeroSubtitle = settings.find((s) => s.key === "homepage_hero_subtitle")?.value;
  const heroSubtitle = resolveGlobalSetting(
    rawHeroSubtitle,
    "Setupr engineers custom software, autonomous tooling, automation pipelines, and structured business foundations for founders and teams worldwide."
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.to(".hero-marquee-parallax", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-unit-parallax", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const currentSpec = FOCUS_SPECS[activeFocus];

  return (
    <section
      ref={containerRef}
      className="relative pt-28 pb-16 lg:pt-28 lg:pb-24 bg-[#F4F3EE] overflow-hidden border-b-2 border-[#0D0D0D]"
    >
      {/* Preserved 3D Isometric Marquee Layer */}
      <div className="hero-marquee-parallax pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]">
        <ThreeDMarquee />
      </div>

      {/* Subtle paper wash preserving readability over marquee */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 25% 30%, rgba(244,243,238,0.88) 0%, rgba(244,243,238,0.58) 55%, rgba(244,243,238,0.92) 100%)",
        }}
      />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Contrast Swiss Editorial Typography */}
          <div className="lg:col-span-6 space-y-6 pt-1">
            <div className="hero-stagger inline-flex items-center gap-2.5 border-2 border-[#0D0D0D] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#0D0D0D]">
              <span className="h-2.5 w-2.5 bg-[#E96900] border border-[#0D0D0D]" />
              <span>Engineered for founders worldwide</span>
            </div>

            <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem] font-bold tracking-[-0.04em] leading-[1.03] text-[#0D0D0D]">
              Everything you need to{" "}
              <span className="poster-highlight mt-1">build, launch</span>{" "}
              and operate.
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-[#4A4A48] max-w-xl leading-relaxed font-medium">
              {heroSubtitle}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
              <DotButton to="/intake" variant="default">
                Start a project
              </DotButton>
              <DotButton to="/lab" variant="outline">
                Explore Setupr Lab
              </DotButton>
            </div>

            <div className="hero-stagger grid grid-cols-3 border-2 border-[#0D0D0D] bg-[#FFFFFF] divide-x-2 divide-[#0D0D0D]">
              <div className="p-3.5 sm:p-4">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#0D0D0D] tracking-tight">
                  500+
                </div>
                <div className="text-xs font-medium text-[#4A4A48] mt-0.5">
                  Launches shipped
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-[#F7C600]/20">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#0D0D0D] tracking-tight">
                  15 days
                </div>
                <div className="text-xs font-medium text-[#4A4A48] mt-0.5">
                  Avg go-live
                </div>
              </div>
              <div className="p-3.5 sm:p-4">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#0D0D0D] tracking-tight">
                  24h
                </div>
                <div className="text-xs font-medium text-[#4A4A48] mt-0.5">
                  Scope response
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tactile Orange Bezel + Capsule Switcher & Real Scene Visuals */}
          <div className="hero-stagger hero-unit-parallax lg:col-span-6">
            <div className="tactile-orange-tray border-2 border-[#0D0D0D] p-4 sm:p-5 space-y-4">
              {/* Top Debossed Brand Seal & Black Hardware Capsule Switcher */}
              <div
                className="tactile-capsule grid grid-cols-3 gap-1.5 p-1.5 rounded-full border-2 border-[#0D0D0D]"
                role="tablist"
                aria-label="Platform capabilities switcher"
              >
                {(Object.keys(FOCUS_SPECS) as FocusMode[]).map((mode) => {
                  const isActive = activeFocus === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFocus(mode)}
                      className={`relative rounded-full px-3 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                        isActive ? "text-[#0D0D0D]" : "text-[#F4F3EE]/85 hover:text-[#FFFFFF]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-capsule-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#F7C600] shadow-[0_2px_0_#0D0D0D]"
                        />
                      )}
                      <span className="relative z-10">{FOCUS_SPECS[mode].tab}</span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Photographic Scene */}
              <div className="border-2 border-[#0D0D0D] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFocus}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1 flex flex-col"
                  >
                    <div className="relative h-56 sm:h-64 overflow-hidden border-b-2 border-[#0D0D0D]">
                      <img
                        src={currentSpec.imageSrc}
                        alt={currentSpec.imageAlt}
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                      />
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-[#0D0D0D]/90 text-[#F4F3EE] px-3 py-1.5 text-xs font-medium">
                        {currentSpec.imageCaption}
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#B34D00] mb-1">
                          {currentSpec.eyebrow}
                        </span>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[#0D0D0D] leading-snug mb-1.5">
                          {currentSpec.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#4A4A48] leading-relaxed mb-3">
                          {currentSpec.summary}
                        </p>
                        <ul className="space-y-1.5 pt-2 border-t border-[#0D0D0D]/15">
                          {currentSpec.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs font-medium text-[#0D0D0D]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#E96900] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to={currentSpec.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] hover:text-[#E96900] pt-1 group"
                      >
                        <span>{currentSpec.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
