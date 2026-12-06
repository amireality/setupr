import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";
import { HairlineBranches, HairlineFormat, HairlineVault } from "./ui/hairline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DEFAULT_STEPS = [
  {
    step: 1,
    numeral: "01",
    title: "Define your scope cleanly",
    description:
      "Share your entity goals, software architecture requirements, and target launch window in a guided three-minute brief.",
    highlights: ["Fixed upfront scope sheet", "Clear jurisdiction notes", "24h specialist response"],
    surface: "bg-[#FFFFFF]",
    plateHex: "#FFFFFF",
    numColor: "text-[#E96900]",
  },
  {
    step: 2,
    numeral: "02",
    title: "Parallel build & filing",
    description:
      "Engineers, operations specialists, and compliance leads execute software systems and documentation simultaneously without handoff stalls.",
    highlights: ["Full-stack UI & APIs", "Entity & governance filings", "Direct milestone updates"],
    surface: "bg-[#F7C600]/20",
    plateHex: "#FDF6D8",
    numColor: "text-[#0D0D0D]",
  },
  {
    step: 3,
    numeral: "03",
    title: "Verified live handoff",
    description:
      "Go live with full codebase access, verified entity records, billing webhooks, and structured playbooks your team owns outright.",
    highlights: ["100% repository ownership", "Domain & SSL configured", "Documented team runbooks"],
    surface: "bg-[#E6EDF7]/60",
    plateHex: "#EDF2F9",
    numColor: "text-[#2B5FD9]",
  },
];

export const HowItWorks = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const sectionTitle = resolveGlobalSetting(
    getRawSetting("homepage_how_it_works_title"),
    "Three disciplined phases from brief to live."
  );

  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_how_it_works_subtitle"),
    "No fragmented agencies or endless email threads. Every engagement runs on a single visible timeline."
  );

  const steps = DEFAULT_STEPS.map((def, i) => ({
    ...def,
    title: resolveGlobalSetting(getRawSetting(`homepage_step${i + 1}_title`), def.title),
    description: resolveGlobalSetting(getRawSetting(`homepage_step${i + 1}_desc`), def.description),
  }));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".how-progress-fill",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: ".how-steps-grid",
              start: "top 78%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );

        gsap.from(".how-step-card", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".how-steps-grid",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".how-bullet-item", {
          x: -10,
          opacity: 0,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".how-steps-grid",
            start: "top 80%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#FFFFFF] border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          badge="How Setupr Delivers"
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />

        {/* Scrubbed Horizontal Progress Track */}
        <div className="mb-4 border-2 border-[#0D0D0D] bg-[#F4F3EE] h-3 overflow-hidden">
          <div className="how-progress-fill h-full w-full bg-[#E96900]" />
        </div>

        <div className="how-steps-grid grid grid-cols-1 md:grid-cols-3 border-2 border-[#0D0D0D] divide-y-2 md:divide-y-0 md:divide-x-2 divide-[#0D0D0D]">
          {steps.map((item) => (
            <div
              key={item.numeral}
              className={`how-step-card group p-6 md:p-8 flex flex-col justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-[#FFFFFF] ${item.surface}`}
            >
              <div className="space-y-4">
                <div className="h-1 w-10 bg-[#E96900] transition-all duration-300 group-hover:w-full" />
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] leading-none ${item.numColor}`}
                  >
                    {item.numeral}
                  </div>
                  <div className="w-28 sm:w-32 shrink-0 border-2 border-[#0D0D0D] bg-[#FFFFFF] overflow-hidden">
                    {item.step === 1 && <HairlineFormat plateColor={item.plateHex} play intensity={0.55} />}
                    {item.step === 2 && <HairlineBranches plateColor={item.plateHex} play intensity={0.6} />}
                    {item.step === 3 && <HairlineVault plateColor={item.plateHex} play intensity={0.6} />}
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D0D0D] tracking-tight leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-[#4A4A48] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-1.5 border-t-2 border-[#0D0D0D]/15 pt-4">
                {item.highlights.map((pt) => (
                  <li key={pt} className="how-bullet-item text-xs font-semibold text-[#0D0D0D] flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#E96900] shrink-0 transition-transform duration-200 group-hover:scale-125" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
