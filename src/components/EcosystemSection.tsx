import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeader } from "@/components/ui/section-header";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ECOSYSTEM_TRACKS = [
  {
    name: "Setupr Lab & Blew MCP",
    tag: "AI Tooling & Runtimes",
    description:
      "Containerized developer tooling, zero-overhead MCP servers, and reproducible AI engineering environments built inside Setupr Lab.",
    href: "/lab",
    cta: "Inspect Setupr Lab",
    accentBar: "bg-[#E96900]",
    surface: "bg-[#F4F3EE]",
  },
  {
    name: "Setupr Digital Engineering",
    tag: "Web, APIs & Pipelines",
    description:
      "Production React and Next.js platforms, API connectors, billing rails, and automated customer workflows engineered as one maintainable system.",
    href: "/services#digital-presence",
    cta: "Explore digital systems",
    accentBar: "bg-[#F7C600]",
    surface: "bg-[#FFFFFF]",
  },
  {
    name: "Setupr Entity Operations",
    tag: "Charters & Governance",
    description:
      "Global entity incorporation, corporate compliance schedules, contracting workflows, and operational playbooks tailored to each jurisdiction.",
    href: "/services#business-formation",
    cta: "Review formation services",
    accentBar: "bg-[#2B5FD9]",
    surface: "bg-[#E6EDF7]",
  },
];

export const EcosystemSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".runway-image-parallax", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: ".runway-poster-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.from(".ecosystem-track-card", {
          x: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ecosystem-tracks-col",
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
      className="py-16 md:py-24 bg-[#222C2E] text-[#F4F3EE] border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          inverted
          badge="Parallel Infrastructure"
          title={
            <>
              Two coordinated tracks.{" "}
              <span className="inline-block bg-[#E96900] text-[#0D0D0D] px-2.5 py-0.5 mt-1">
                One aligned runway.
              </span>
            </>
          }
          subtitle="Software velocity and business operations should never pull in opposite directions. Setupr aligns your digital stack, automations, and legal entity on a single runway."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Overhead Twin Jets Alignment Visual */}
          <div className="lg:col-span-5">
            <div className="runway-poster-frame h-full min-h-[380px] border-2 border-[#F4F3EE]/35 bg-[#192123] flex flex-col justify-between overflow-hidden">
              <div className="relative flex-1 overflow-hidden min-h-[320px]">
                <img
                  src="/images/reference/runway-alignment.jpg"
                  alt="Overhead twin orange and white aircraft aligned side by side on tarmac grid"
                  className="runway-image-parallax w-full h-[112%] -mt-[6%] object-cover object-center"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/55 to-transparent">
                  <p className="text-sm text-[#F4F3EE] font-medium leading-snug">
                    Engineering shipping speed paired side-by-side with durable company structure.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Three Coordinated Track Cards */}
          <div className="ecosystem-tracks-col lg:col-span-7 flex flex-col justify-between gap-4">
            {ECOSYSTEM_TRACKS.map((track) => (
              <Link
                key={track.name}
                to={track.href}
                className={`ecosystem-track-card group block border-2 border-[#0D0D0D] ${track.surface} text-[#0D0D0D] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#E96900]`}
              >
                <div className="flex flex-col sm:flex-row">
                  <div className={`w-full sm:w-3 h-2 sm:h-auto shrink-0 ${track.accentBar}`} />
                  <div className="flex-1 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="bg-[#0D0D0D] text-[#F4F3EE] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
                        {track.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D0D0D] tracking-tight mb-2">
                      {track.name}
                    </h3>
                    <p className="text-sm text-[#4A4A48] leading-relaxed mb-4">
                      {track.description}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] group-hover:text-[#E96900]">
                      <span>{track.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
