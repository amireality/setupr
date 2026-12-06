import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeader } from "@/components/ui/section-header";
import {
  HairlineCabinet,
  HairlineExploded,
  HairlineRelay,
  HairlineSettle,
} from "@/components/ui/hairline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PipelineStage {
  step: string;
  tabLabel: string;
  headline: string;
  description: string;
  inputs: string;
  output: string;
  deliverables: string[];
  accentBg: string;
}

const STAGES: PipelineStage[] = [
  {
    step: "1",
    tabLabel: "Scope Input",
    headline: "Turn a founder brief into a structured architecture spec.",
    description:
      "Describe what you need to build, automate, or incorporate. Setupr normalizes product constraints, regional compliance items, and required endpoints in minutes.",
    inputs: "Project goals, target market, and launch window",
    output: "Verified architecture blueprint & fixed milestone plan",
    deliverables: [
      "Upfront deliverable checklist without hidden dependencies",
      "Clean boundary map across software, cloud, and operations",
      "Direct human technical sign-off within 24 hours",
    ],
    accentBg: "bg-[#F7C600]",
  },
  {
    step: "2",
    tabLabel: "MCP Routing",
    headline: "Orchestrate tools cleanly through Blew MCP environments.",
    description:
      "Inside Setupr Lab, autonomous workflows connect your repositories, API schemas, and workspace permissions inside clean, reproducible tool boundaries.",
    inputs: "API endpoints, schema contracts, and workspace auth",
    output: "Deterministic MCP tool definitions & isolated runner",
    deliverables: [
      "Zero cluttered dependencies on team machines",
      "Strict permission gating per environment and integration",
      "Audit-friendly execution logs ready for team review",
    ],
    accentBg: "bg-[#E96900]",
  },
  {
    step: "3",
    tabLabel: "Build & Verify",
    headline: "Full-stack implementation audited before handoff.",
    description:
      "Engineering tracks compile clean TypeScript UIs, CRM connectors, payment webhooks, and governance filings in parallel so nothing stalls on launch week.",
    inputs: "Design tokens, payment hooks, and compliance records",
    output: "Tested staging build & verified compliance pack",
    deliverables: [
      "Responsive verification across desktop and mobile viewports",
      "Real webhook & billing smoke testing prior to cutover",
      "Complete operational documentation included",
    ],
    accentBg: "bg-[#2B5FD9] text-[#FFFFFF]",
  },
  {
    step: "4",
    tabLabel: "Production",
    headline: "Live globally with durable handoff documentation.",
    description:
      "Custom domains, TLS certificates, analytics telemetry, automated customer onboarding, and full source repository access handed over without lock-in.",
    inputs: "Domain DNS, production keys, and monitoring checks",
    output: "Live global platform ready for first transactions",
    deliverables: [
      "Zero proprietary lock-in — teams keep full repository ownership",
      "Guided walkthrough session and documented runbooks",
      "On-call human support whenever requirements evolve",
    ],
    accentBg: "bg-[#0D0D0D] text-[#F4F3EE]",
  },
];

export const InteractiveTechShowcase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = STAGES[activeIndex];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".halftone-cloud-img", {
          scale: 1.06,
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".halftone-poster-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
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
      className="py-16 md:py-24 bg-[#E6EDF7] halftone-grid-bg border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          badge="Setupr Lab & Blew Engine"
          title={
            <>
              Ship cleanly from{" "}
              <span className="poster-highlight">brief to production.</span>
            </>
          }
          subtitle="Select any stage below to inspect how Setupr combines structured product engineering, Blew MCP tooling, and verified launches."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Halftone Cloud Visual */}
          <div className="lg:col-span-5">
            <div className="halftone-poster-frame h-full border-2 border-[#0D0D0D] bg-[#FFFFFF] flex flex-col justify-between">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] overflow-hidden bg-[#D9D8D3]">
                <img
                  src="/images/editorial/tech-rack-minimal.jpg"
                  alt="Matte black orthographic keypad beside brushed aluminum module with Signal Orange rocker switch"
                  className="halftone-cloud-img w-full h-full object-cover object-center"
                  loading="eager"
                />
                <div className="absolute bottom-3 left-3 bg-[#0D0D0D] text-[#F4F3EE] px-3 py-1.5 text-xs font-semibold">
                  Containerized zero-bloat runtime
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x-2 divide-[#0D0D0D] border-t-2 border-[#0D0D0D] bg-[#F4F3EE]">
                <div className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4A4A48]">
                    Lab Engine
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-[#0D0D0D] mt-0.5">
                    Blew MCP Server
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4A4A48]">
                    Deployment
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-[#0D0D0D] mt-0.5">
                    Cloud &amp; Edge Ready
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Workflow Stage Inspector */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div
              className="grid grid-cols-2 sm:grid-cols-4 border-2 border-[#0D0D0D] bg-[#FFFFFF] divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#0D0D0D]"
              role="tablist"
              aria-label="Workflow inspection stages"
            >
              {STAGES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative p-3.5 sm:p-4 text-left transition-colors duration-150 ${
                      isSelected
                        ? "text-[#0D0D0D]"
                        : "bg-[#FFFFFF] text-[#0D0D0D] hover:bg-[#F4F3EE]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="tech-stage-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#E96900] z-0"
                      />
                    )}
                    <div className="relative z-10 text-[11px] font-semibold uppercase tracking-wider opacity-75">
                      Step {item.step}
                    </div>
                    <div className="relative z-10 font-display text-sm font-bold mt-1 leading-tight">
                      {item.tabLabel}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex-1 border-2 border-[#0D0D0D] bg-[#FFFFFF] flex flex-col justify-between shadow-[4px_4px_0_#0D0D0D]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 md:p-7 space-y-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-block border-2 border-[#0D0D0D] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${activeStage.accentBg}`}
                    >
                      {activeStage.tabLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                    <div className="md:col-span-7 space-y-3">
                      <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#0D0D0D] leading-tight tracking-tight">
                        {activeStage.headline}
                      </h3>

                      <p className="text-sm text-[#4A4A48] leading-relaxed">
                        {activeStage.description}
                      </p>
                    </div>

                    <div className="md:col-span-5 border-2 border-[#0D0D0D] bg-[#F4F3EE] p-2.5">
                      {activeIndex === 0 && (
                        <HairlineSettle
                          plateColor="#F4F3EE"
                          play
                          intensity={0.65}
                          className="w-full"
                        />
                      )}
                      {activeIndex === 1 && (
                        <HairlineCabinet
                          plateColor="#F4F3EE"
                          play
                          intensity={0.6}
                          className="w-full"
                        />
                      )}
                      {activeIndex === 2 && (
                        <HairlineExploded
                          plateColor="#F4F3EE"
                          play
                          intensity={0.65}
                          className="w-full"
                        />
                      )}
                      {activeIndex === 3 && (
                        <HairlineRelay
                          plateColor="#F4F3EE"
                          play
                          intensity={0.65}
                          className="w-full"
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="border-2 border-[#0D0D0D] bg-[#F4F3EE] p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#4A4A48] mb-1">
                        What goes in
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#0D0D0D]">
                        {activeStage.inputs}
                      </div>
                    </div>
                    <div className="border-2 border-[#0D0D0D] bg-[#F7C600]/25 p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#4A4A48] mb-1">
                        What you get
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#0D0D0D]">
                        {activeStage.output}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t-2 border-[#0D0D0D]/15">
                    {activeStage.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#0D0D0D]">
                        <span className="mt-0.5 h-4 w-4 shrink-0 bg-[#E96900] border border-[#0D0D0D] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-[#0D0D0D] stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="px-6 py-4 border-t-2 border-[#0D0D0D] bg-[#F4F3EE] flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/lab"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] hover:text-[#E96900] group"
                >
                  <span>Inspect Setupr Lab &amp; Blew</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/intake"
                  className="inline-flex items-center gap-1.5 bg-[#0D0D0D] text-[#F4F3EE] px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[#E96900] hover:text-[#0D0D0D] transition-colors"
                >
                  <span>Scope your stack</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
