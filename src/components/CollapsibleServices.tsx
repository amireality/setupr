import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, ChevronDown, ChevronRight, Eye, Globe, Settings, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useDbCategories, useDbServices } from "@/hooks/useServices";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting, toGlobalCategory, toGlobalService } from "@/lib/sanitizeGlobalCopy";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLAR_ICONS: Record<string, React.ElementType> = {
  "business-formation": Building2,
  "trust-compliance": Shield,
  operations: Settings,
  "digital-presence": Globe,
  visibility: Eye,
  "ai-business": Zap,
};

export const CollapsibleServices = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openCategory, setOpenCategory] = useState<string | null>("business-formation");
  const { data: categories = [], isLoading: catLoading } = useDbCategories();
  const { data: services = [], isLoading: svcLoading } = useDbServices();
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const sectionTitle = resolveGlobalSetting(
    getRawSetting("homepage_services_title"),
    "Everything covered across six unified pillars."
  );

  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_services_subtitle"),
    "Select individual deliverables or combine capabilities across formation, operations, digital presence, software, and automation."
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".capability-poster-row", {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".capability-poster-list",
            start: "top 85%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [categories.length] }
  );

  const isLoading = catLoading || svcLoading;

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#F4F3EE] border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          badge="Full Services Directory"
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="h-20 border-2 border-[#0D0D0D] bg-[#FFFFFF] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="capability-poster-list border-2 border-[#0D0D0D] bg-[#FFFFFF] divide-y-2 divide-[#0D0D0D]">
            {categories.map((cat) => {
              const globalCat = toGlobalCategory(cat);
              const Icon = PILLAR_ICONS[cat.category_id] || Globe;
              const catServices = services.filter(
                (s) => s.category === cat.category_id && s.visibility === "public"
              );
              const isOpen = openCategory === cat.category_id;

              return (
                <div key={cat.category_id} className="capability-poster-row">
                  <button
                    type="button"
                    onClick={() => setOpenCategory(isOpen ? null : cat.category_id)}
                    aria-expanded={isOpen}
                    className={cn(
                      "w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left transition-colors duration-150",
                      isOpen ? "bg-[#F7C600]/25" : "bg-[#FFFFFF] hover:bg-[#F4F3EE]"
                    )}
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                      <span
                        className={cn(
                          "h-10 w-10 border-2 border-[#0D0D0D] flex items-center justify-center shrink-0 transition-colors",
                          isOpen ? "bg-[#E96900] text-[#0D0D0D]" : "bg-[#F4F3EE] text-[#0D0D0D]"
                        )}
                      >
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#0D0D0D] tracking-tight">
                          {globalCat.title}
                        </h3>
                        <div className="text-xs font-medium text-[#4A4A48] mt-0.5">
                          {catServices.length} structured {catServices.length === 1 ? "deliverable" : "deliverables"}
                        </div>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "h-8 w-8 border-2 border-[#0D0D0D] flex items-center justify-center transition-colors shrink-0",
                        isOpen ? "bg-[#0D0D0D] text-[#F7C600]" : "bg-[#FFFFFF] text-[#0D0D0D]"
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={cat.category_id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t-2 border-[#0D0D0D] bg-[#F4F3EE]"
                      >
                        <div className="px-5 sm:px-7 py-6">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-4 space-y-4">
                          <div className="border-2 border-[#0D0D0D] bg-[#FFFFFF] p-5 space-y-3">
                            <div className="inline-flex h-10 w-10 items-center justify-center bg-[#F7C600] border-2 border-[#0D0D0D] text-[#0D0D0D]">
                              <Icon className="w-5 h-5 stroke-[2]" />
                            </div>
                            <h4 className="font-display text-lg font-bold text-[#0D0D0D]">
                              {globalCat.title}
                            </h4>
                            <p className="text-sm text-[#4A4A48] leading-relaxed">
                              {globalCat.intro}
                            </p>
                          </div>

                          <Link
                            to={`/services?category=${cat.category_id}`}
                            className="inline-flex items-center gap-1.5 border-2 border-[#0D0D0D] bg-[#0D0D0D] text-[#F4F3EE] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#E96900] hover:text-[#0D0D0D] transition-colors"
                          >
                            <span>Browse {globalCat.title}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>

                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {catServices.map((svc) => {
                            const globalSvc = toGlobalService(svc);
                            return (
                              <Link
                                key={svc.service_id}
                                to={`/services/${svc.service_id}`}
                                className="group border-2 border-[#0D0D0D] bg-[#FFFFFF] p-4 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#0D0D0D]"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#B34D00] mb-1.5">
                                    <span>{svc.delivery_type === "done-for-you" ? "Done-for-you" : "Coordinated"}</span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[#0D0D0D] transition-transform group-hover:translate-x-0.5" />
                                  </div>
                                  <h4 className="font-display text-base font-bold text-[#0D0D0D] mb-1">
                                    {globalSvc.service_name}
                                  </h4>
                                  <p className="text-xs text-[#4A4A48] line-clamp-2 leading-relaxed">
                                    {globalSvc.description_short}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CollapsibleServices;
