import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeader } from "@/components/ui/section-header";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";
import CountUp from "@/components/reactbits/CountUp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StatItem {
  num: number;
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
  description: string;
  surface: string;
}

const DEFAULT_STATS: StatItem[] = [
  {
    num: 1,
    target: 500,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Launches Shipped",
    description: "Production software builds, automation systems, and entity rollouts delivered globally.",
    surface: "bg-[#FFFFFF]",
  },
  {
    num: 2,
    target: 15,
    decimals: 0,
    prefix: "",
    suffix: "d",
    label: "Avg Go-Live",
    description: "Predictable multi-track delivery cycles engineered with zero vendor handoff delays.",
    surface: "bg-[#F4F3EE]",
  },
  {
    num: 3,
    target: 4.9,
    decimals: 1,
    prefix: "",
    suffix: "/5",
    label: "Client Rating",
    description: "Verified satisfaction across engineering precision, clear documentation, and ongoing care.",
    surface: "bg-[#F7C600]/25",
  },
  {
    num: 4,
    target: 100,
    decimals: 0,
    prefix: "",
    suffix: "%",
    label: "Scope Clarity",
    description: "Defined milestones, upfront deliverables, and transparent regional execution requirements.",
    surface: "bg-[#E6EDF7]/70",
  },
];

function parseNumericDisplay(raw: string | undefined, fallback: StatItem): StatItem {
  if (!raw || !raw.trim()) return fallback;
  const cleaned = resolveGlobalSetting(raw, "");
  if (!cleaned) return fallback;

  const match = cleaned.match(/^([^\d.-]*)([\d,.]+)(.*)$/);
  if (!match) return fallback;

  const numeric = Number(match[2].replace(/,/g, ""));
  if (!Number.isFinite(numeric)) return fallback;

  const decimalPart = match[2].split(".")[1];
  return {
    ...fallback,
    target: numeric,
    decimals: decimalPart ? decimalPart.length : 0,
    prefix: match[1] || "",
    suffix: match[3] || "",
  };
}

export const TrustStats = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const stats: StatItem[] = DEFAULT_STATS.map((def) => {
    const parsed = parseNumericDisplay(getRawSetting(`homepage_stat_${def.num}_value`), def);
    return {
      ...parsed,
      label: resolveGlobalSetting(getRawSetting(`homepage_stat_${def.num}_label`), def.label),
      description: resolveGlobalSetting(getRawSetting(`homepage_stat_${def.num}_desc`), def.description),
    };
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".stat-poster-cell", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".stat-poster-grid",
            start: "top 82%",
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
          badge="Delivery Track Record"
          title={
            <>
              Measured velocity across{" "}
              <span className="poster-highlight">every shipment.</span>
            </>
          }
          subtitle="Clear benchmarks across software engineering, cloud integrations, and structured business launches."
        />

        <div className="stat-poster-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-[#0D0D0D] divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#0D0D0D]">
          {stats.map((item) => (
            <div
              key={item.num}
              className={`stat-poster-cell group p-6 md:p-8 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5 ${item.surface}`}
            >
              <div>
                <div className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0D0D0D] leading-none mb-2">
                  <CountUp
                    to={item.target}
                    decimals={item.decimals}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    duration={1.6}
                    mode="roll"
                    easing="spring"
                    replayOnHover
                  />
                </div>
                <div className="font-display text-lg font-bold text-[#0D0D0D] tracking-tight">
                  {item.label}
                </div>
              </div>

              <p className="text-sm text-[#4A4A48] leading-relaxed border-t-2 border-[#0D0D0D]/15 pt-4">
                {item.description}
              </p>
              <div className="h-1 w-10 bg-[#E96900] transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStats;
