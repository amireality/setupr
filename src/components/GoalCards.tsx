import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { SectionHeader } from "@/components/ui/section-header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface GoalStage {
  index: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
  link: string;
  cta: string;
  imageSrc: string;
  imageAlt: string;
  cardBg: string;
  textColor: string;
  mutedColor: string;
  numeralColor: string;
  badgeBg: string;
  badgeText: string;
  ruleColor: string;
}

const GOAL_STAGES: GoalStage[] = [
  {
    index: "01",
    phase: "Start",
    title: "Frame the concept and validate the architecture.",
    description:
      "Define your company structure, core product scope, domain identity, and technical plan without weeks of fragmented research.",
    deliverables: ["Entity & structure mapping", "Product scope specification", "Brand & domain readiness"],
    link: "/intake?stage=thinking",
    cta: "Start discovery",
    imageSrc: "/images/reference/yellow-paperclip.jpg",
    imageAlt: "Minimalist yellow paperclip locking elements together neatly",
    cardBg: "bg-[#FFFFFF]",
    textColor: "text-[#0D0D0D]",
    mutedColor: "text-[#4A4A48]",
    numeralColor: "text-[#0D0D0D]",
    badgeBg: "bg-[#E96900]",
    badgeText: "text-[#0D0D0D]",
    ruleColor: "border-[#0D0D0D]/15",
  },
  {
    index: "02",
    phase: "Establish",
    title: "Form your legal entity and production foundation.",
    description:
      "Execute company formation, governance charters, commercial agreements, business banking packets, and clean tax registration workflows.",
    deliverables: ["Corporate charter & filings", "Tax & compliance checklists", "Contractual document templates"],
    link: "/intake?stage=legal",
    cta: "Configure entity",
    imageSrc: "/images/reference/layers-glass.jpg",
    imageAlt: "Layered translucent architectural planes aligned cleanly",
    cardBg: "bg-[#E6EDF7]",
    textColor: "text-[#0D0D0D]",
    mutedColor: "text-[#2A3242]",
    numeralColor: "text-[#2B5FD9]",
    badgeBg: "bg-[#F7C600]",
    badgeText: "text-[#0D0D0D]",
    ruleColor: "border-[#0D0D0D]/20",
  },
  {
    index: "03",
    phase: "Operate",
    title: "Deploy high-converting web systems and client flows.",
    description:
      "Launch fast production sites, payment checkouts, CRM routing, and onboarding pipelines wired cleanly for daily customer operations.",
    deliverables: ["Production web platform", "Billing & webhook wiring", "SOP & CRM operational flow"],
    link: "/services?category=operations",
    cta: "Explore operations",
    imageSrc: "/images/editorial/art-circuit-network.jpg",
    imageAlt: "Architectural routing lines and multicolor square node matrix on black",
    cardBg: "bg-[#E96900]",
    textColor: "text-[#0D0D0D]",
    mutedColor: "text-[#1D1206]",
    numeralColor: "text-[#0D0D0D]",
    badgeBg: "bg-[#FFFFFF]",
    badgeText: "text-[#0D0D0D]",
    ruleColor: "border-[#0D0D0D]/25",
  },
  {
    index: "04",
    phase: "Grow",
    title: "Scale cleanly with AI tooling and custom automations.",
    description:
      "Eliminate repetitive manual coordination using autonomous agents, Blew MCP server integrations, and resilient cloud pipelines.",
    deliverables: ["Custom AI & MCP servers", "Cross-tool workflow automation", "Managed infrastructure monitoring"],
    link: "/services?category=ai-business",
    cta: "Scale with automation",
    imageSrc: "/images/reference/halftone-clouds-night.jpg",
    imageAlt: "Dark high-contrast halftone sky representing scalable cloud automation",
    cardBg: "bg-[#0D0D0D]",
    textColor: "text-[#F4F3EE]",
    mutedColor: "text-[#C6C3BA]",
    numeralColor: "text-[#F7C600]",
    badgeBg: "bg-[#E96900]",
    badgeText: "text-[#0D0D0D]",
    ruleColor: "border-[#F4F3EE]/20",
  },
];

export const GoalCards = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const lenis = useLenis();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".goal-poster-card");
        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveIdx(index),
            onEnterBack: () => setActiveIdx(index),
          });

          const numeral = card.querySelector(".poster-numeral-extrude");
          if (numeral) {
            gsap.fromTo(
              numeral,
              { y: 18 },
              {
                y: -14,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          const photo = card.querySelector(".goal-photo-parallax");
          if (photo) {
            gsap.fromTo(
              photo,
              { yPercent: -6, scale: 1.08 },
              {
                yPercent: 6,
                scale: 1.08,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const jumpToCard = (idx: number) => {
    setActiveIdx(idx);
    const target = document.getElementById(`goal-stage-${idx + 1}`);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -96 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#F4F3EE] border-b-2 border-[#0D0D0D] overflow-x-clip"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Stage Navigator */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <SectionHeader
              badge="Where You Stand"
              title={
                <>
                  Built for every stage of{" "}
                  <span className="poster-highlight">building forward.</span>
                </>
              }
              subtitle="Enter Setupr at the exact inflection point your business sits today — from validating your concept to automating global delivery."
              className="pb-6"
            />

            <div className="border-2 border-[#0D0D0D] bg-[#FFFFFF] divide-y-2 divide-[#0D0D0D]">
              {GOAL_STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    onClick={() => jumpToCard(idx)}
                    className="relative w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-colors duration-150 bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#F4F3EE]"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="goal-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-[#F7C600] z-0"
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-3">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 border border-[#0D0D0D] bg-[#FFFFFF] text-[#0D0D0D]">
                        {stage.index}
                      </span>
                      <span className="font-display font-bold text-sm tracking-tight">
                        {stage.phase}
                      </span>
                    </div>
                    <ArrowRight
                      className={`relative z-10 w-3.5 h-3.5 transition-transform ${
                        isActive ? "translate-x-0.5 opacity-100" : "opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Photographic Stage Cards + Extruded Numerals */}
          <div className="lg:col-span-7 space-y-6">
            {GOAL_STAGES.map((item, idx) => (
              <div
                id={`goal-stage-${idx + 1}`}
                key={item.index}
                className={`goal-poster-card border-2 border-[#0D0D0D] ${item.cardBg} ${item.textColor} p-6 sm:p-8 shadow-[4px_4px_0_#0D0D0D]`}
              >
                <div className="flex items-start justify-between gap-4 pb-6 border-b-2 border-current/15 mb-6">
                  <div className="space-y-3">
                    <span
                      className={`inline-block border-2 border-[#0D0D0D] px-3 py-1 text-xs font-bold uppercase tracking-wider ${item.badgeBg} ${item.badgeText}`}
                    >
                      {item.phase}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1] max-w-md">
                      {item.title}
                    </h3>
                  </div>

                  <div
                    aria-hidden="true"
                    className={`poster-numeral-extrude text-6xl sm:text-7xl md:text-8xl select-none shrink-0 ${item.numeralColor}`}
                  >
                    {item.index}
                  </div>
                </div>

                {/* Real Photographic Frame + Description */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5">
                    <div className="border-2 border-[#0D0D0D] overflow-hidden aspect-[4/3] bg-[#F4F3EE]">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="goal-photo-parallax w-full h-full object-cover object-center will-change-transform"
                        loading="eager"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-7 space-y-4">
                    <p className={`text-sm sm:text-base leading-relaxed ${item.mutedColor}`}>
                      {item.description}
                    </p>
                    <ul className={`space-y-1.5 pt-3 border-t-2 ${item.ruleColor}`}>
                      {item.deliverables.map((del) => (
                        <li
                          key={del}
                          className="text-xs font-medium flex items-center gap-2"
                        >
                          <span className="h-1.5 w-1.5 bg-[#E96900] shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        to={item.link}
                        className={`inline-flex items-center gap-2 border-2 border-[#0D0D0D] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5 ${
                          item.cardBg === "bg-[#0D0D0D]"
                            ? "bg-[#F7C600] text-[#0D0D0D]"
                            : "bg-[#0D0D0D] text-[#F4F3EE]"
                        }`}
                      >
                        <span>{item.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoalCards;
