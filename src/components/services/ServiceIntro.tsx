import { useRef } from "react";
import { FileCheck, Shield, TrendingUp, Zap } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";
import { HairlineExploded, HairlineRiffle } from "@/components/ui/hairline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const trustSignals = [
  { icon: Shield, label: "Global Standards" },
  { icon: Zap, label: "Fast Turnaround" },
  { icon: FileCheck, label: "Expert-Led" },
  { icon: TrendingUp, label: "500+ Businesses" },
];

const ServiceIntro = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { data: settings = [] } = useSiteSettingsByCategory("services");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".services-poster-stage", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const getSetting = (key: string, fallback: string) =>
    resolveGlobalSetting(settings.find((s) => s.key === key)?.value, fallback);

  const introTitle = getSetting(
    "services_intro_title",
    "Launch and Scale Your Global Business"
  );
  const introSubtitle = getSetting(
    "services_intro_subtitle",
    "Business formation, custom websites, software tooling, and automated operations built for founders worldwide."
  );
  const introNote = getSetting(
    "services_intro_note",
    "Pick individual deliverables or start with a curated launch pack."
  );

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-16 md:pt-28 md:pb-24 border-b-2 border-[#0D0D0D] bg-[#F4F3EE] overflow-hidden"
    >
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#E9DDC9] border border-[#252A30]/15 text-xs font-mono font-medium text-[#252A30]">
              Global Services Catalog
            </span>

            <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#252A30] leading-[1.1] tracking-[-0.025em] text-balance">
              {introTitle}
            </h1>

            <p className="text-base md:text-lg text-[#4A5058] max-w-xl leading-relaxed">
              {introSubtitle}
            </p>

            <p className="text-sm text-[#565C64]">{introNote}</p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              {trustSignals.map((signal) => (
                <div
                  key={signal.label}
                  className="flex items-center gap-2 text-xs font-medium text-[#252A30]"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[#252A30]/15 flex items-center justify-center text-[#E96900]">
                    <signal.icon className="w-3.5 h-3.5 stroke-[2]" />
                  </div>
                  <span>{signal.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 services-poster-stage will-change-transform">
            <div className="border-2 border-[#0D0D0D] bg-[#FFFFFF] p-4 shadow-[4px_4px_0_#0D0D0D] space-y-4">
              <div className="border-2 border-[#0D0D0D] bg-[#E8E6E0] overflow-hidden relative">
                <img
                  src="/images/editorial/services-grid-architecture.jpg"
                  alt="Overhead architectural concrete grid with warm terracotta beam representing structured capabilities"
                  className="w-full aspect-[16/10] object-cover object-center"
                  loading="eager"
                />
                <div className="bg-[#0D0D0D] text-[#F4F3EE] px-3.5 py-2 text-xs font-semibold flex items-center justify-between border-t-2 border-[#0D0D0D]">
                  <span>Capabilities Directory</span>
                  <span className="text-[#F7C600]">22 deliverables</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border-2 border-[#0D0D0D] bg-[#FBF4D8] overflow-hidden">
                  <div className="p-2">
                    <HairlineRiffle plateColor="#FBF4D8" play intensity={0.55} />
                  </div>
                  <div className="bg-[#FFFFFF] border-t-2 border-[#0D0D0D] px-2.5 py-1.5 text-xs font-bold text-[#0D0D0D]">
                    Business Formation
                  </div>
                </div>
                <div className="border-2 border-[#0D0D0D] bg-[#F4F3EE] overflow-hidden">
                  <div className="p-2">
                    <HairlineExploded plateColor="#F4F3EE" play intensity={0.6} />
                  </div>
                  <div className="bg-[#FFFFFF] border-t-2 border-[#0D0D0D] px-2.5 py-1.5 text-xs font-bold text-[#0D0D0D]">
                    Digital Systems
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceIntro;
