import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useDbBundles } from "@/hooks/useServices";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting, sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BUNDLE_THEMES = [
  {
    surface: "bg-[#FFFFFF]",
    imageSrc: "/images/editorial/bundle-starter-desk.jpg",
    imageAlt: "Warm linen hardcover launch folio paired with a black pen and amber glass prism",
    badgeBg: "bg-[#F7C600]",
  },
  {
    surface: "bg-[#F4F3EE]",
    imageSrc: "/images/editorial/bundle-presence-studio.jpg",
    imageAlt: "Translucent cobalt blue and frosted glass architectural slabs on concrete",
    badgeBg: "bg-[#E96900]",
  },
  {
    surface: "bg-[#E6EDF7]",
    imageSrc: "/images/editorial/bundle-single-module.jpg",
    imageAlt: "Precision sculpted Signal Orange module seated flush inside an anodized slate block",
    badgeBg: "bg-[#FFFFFF]",
  },
];

const getOutcomeLine = (bundleName: string) => {
  const lower = bundleName.toLowerCase();
  if (lower.includes("growth") || lower.includes("scale") || lower.includes("automation")) {
    return "Built for teams scaling operations and automated workflows.";
  }
  if (lower.includes("presence") || lower.includes("web") || lower.includes("brand")) {
    return "Launch production websites, domain architecture, and client routing.";
  }
  return "End-to-end entity charter, operational foundation, and compliance setup.";
};

export const RecommendedBundles = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: bundles = [], isLoading } = useDbBundles();
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const rawSubtitle = settings.find((s) => s.key === "homepage_bundles_subtitle")?.value;
  const subtitle = resolveGlobalSetting(
    rawSubtitle,
    "Pre-scoped setup packs combining business formation, web engineering, and connected tools with transparent region-aware pricing."
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".bundle-poster-card", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".bundle-poster-grid",
            start: "top 82%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [bundles.length] }
  );

  const visibleBundles = bundles.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#FFFFFF] border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          badge="Recommended Bundles"
          title={
            <>
              Pre-scoped systems for{" "}
              <span className="poster-highlight">faster launch.</span>
            </>
          }
          subtitle={subtitle}
        />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-80 border-2 border-[#0D0D0D] bg-[#F4F3EE] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="bundle-poster-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleBundles.map((bundle, idx) => {
              const theme = BUNDLE_THEMES[idx % BUNDLE_THEMES.length];
              const cleanName = sanitizeTextGlobal(bundle.bundle_name);
              const cleanWho = sanitizeTextGlobal(bundle.who_its_for || getOutcomeLine(cleanName));
              const deliverableCount = Array.isArray(bundle.included_service_ids)
                ? bundle.included_service_ids.length
                : 0;

              return (
                <Link
                  key={bundle.bundle_id}
                  to={`/services?bundle=${bundle.bundle_id}`}
                  className={`bundle-poster-card group border-2 border-[#0D0D0D] ${theme.surface} flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[6px_6px_0_#0D0D0D]`}
                >
                  <div>
                    <div className="h-44 overflow-hidden border-b-2 border-[#0D0D0D] relative">
                      <img
                        src={theme.imageSrc}
                        alt={theme.imageAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        loading="eager"
                      />
                      <span
                        className={`absolute top-3 right-3 border-2 border-[#0D0D0D] ${theme.badgeBg} px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0D0D0D]`}
                      >
                        {deliverableCount > 0 ? `${deliverableCount} deliverables` : "Turnkey Pack"}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D0D0D] leading-snug tracking-tight">
                        {cleanName}
                      </h3>

                      <p className="text-sm text-[#4A4A48] leading-relaxed">
                        {cleanWho}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t-2 border-[#0D0D0D] bg-[#FFFFFF] flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#4A4A48]">
                      Region-aware scope
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] group-hover:text-[#E96900]">
                      Configure <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default RecommendedBundles;
