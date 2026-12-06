import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";
import { DebossedLogoMark } from "@/components/brand/DebossedLogoMark";
import { DotButton } from "@/components/ui/DotButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ASSURANCE_PILLARS = [
  {
    title: "Clarity First",
    body: "Plain-language milestones at every engineering and registration step without jargon.",
  },
  {
    title: "Fixed Scope",
    body: "Upfront deliverables and transparent third-party filing fees before work begins.",
  },
  {
    title: "Full Ownership",
    body: "Repositories, domains, and corporate records remain registered directly under you.",
  },
];

export const FinalCTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const ctaTitle = resolveGlobalSetting(
    getRawSetting("homepage_final_cta_title"),
    "Ready to build your business infrastructure cleanly?"
  );

  const ctaSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_final_cta_subtitle"),
    "Scope a digital product, automation workflow, or company formation package with direct human review in 24 hours."
  );

  const primaryCtaLabel = resolveGlobalSetting(
    getRawSetting("homepage_cta_primary"),
    "Start your setup"
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".final-cta-panel", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".final-cta-panel",
            start: "top 85%",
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
      className="py-16 md:py-24 text-[#FFFFFF] overflow-hidden border-b-2 border-[#0D0D0D]"
      style={{
        background:
          "radial-gradient(circle at 28% 35%, #F57205 0%, #E96900 58%, #CC5400 100%)",
      }}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="final-cta-panel grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Debossed Tactile Setupr Three-Block Sculpture (Matches User Reference) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <DebossedLogoMark size="lg" framed={false} />
          </div>

          {/* Right: Conversion Copy, Actions & Tactile Recessed Assurance Cards */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#FFFFFF] leading-[1.08] tracking-[-0.03em]">
                {ctaTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#FFFFFF]/90 max-w-2xl leading-relaxed font-medium">
                {ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <DotButton to="/intake" variant="default">
                {primaryCtaLabel}
              </DotButton>
              <DotButton to="/contact" variant="light">
                Talk to our team
              </DotButton>
            </div>

            {/* Tactile Recessed Orange Inner Cards matching Reference Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {ASSURANCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl p-4 text-[#FFFFFF]"
                  style={{
                    background: "rgba(180, 72, 0, 0.42)",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    boxShadow: "inset 0 2px 6px rgba(90, 28, 0, 0.28)",
                  }}
                >
                  <div className="font-display text-sm font-bold mb-1">
                    {pillar.title}
                  </div>
                  <p className="text-xs text-[#FFFFFF]/85 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
