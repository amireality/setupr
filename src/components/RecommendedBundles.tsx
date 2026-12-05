import { ArrowRight, Globe, Rocket, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useDbBundles } from "@/hooks/useServices";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Globe,
  Zap,
};

const getOutcomeLine = (name: string) => {
  if (name.includes("New Business Starter")) return "Company formed and ready to operate";
  if (name.includes("Professional Online Presence")) return "Website live with custom business email";
  if (name.includes("Just One Thing")) return "Pick exactly what your team needs";
  return "Complete business setup package";
};

const RecommendedBundles = () => {
  const { data: bundles = [], isLoading: bundlesLoading } = useDbBundles();
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const rawSubtitle = settings.find((s) => s.key === "homepage_bundles_subtitle")?.value;
  const sectionSubtitle = resolveGlobalSetting(
    rawSubtitle,
    "Save money with pre-configured packages combining registration, custom web development, and essential integrations."
  );

  if (bundlesLoading) {
    return (
      <section className="py-16 md:py-24 relative bg-[#161513] border-t border-[rgba(239,233,222,0.08)]">
        <div className="container px-4 md:px-6 text-center text-sm text-[#958e83]">
          Loading solution bundles...
        </div>
      </section>
    );
  }

  if (bundles.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 relative border-t border-[rgba(239,233,222,0.08)] bg-[#161513]">
      <div className="container px-4 md:px-6">
        <SectionHeader
          badge="Curated packages"
          title="Popular setup bundles"
          subtitle={sectionSubtitle}
          alignment="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {bundles.map((bundle, index) => {
            const Icon = iconMap[bundle.icon] || Rocket;
            const cleanNote = resolveGlobalSetting(
              bundle.govt_fee_note,
              "Official registry & domain fees billed transparently at actuals"
            );
            const cleanWhoItsFor = resolveGlobalSetting(bundle.who_its_for, bundle.who_its_for);

            return (
              <div key={bundle.bundle_id}>
                <Link
                  to={`/services?bundle=${bundle.bundle_id}`}
                  className="group rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.18)] p-6 flex flex-col justify-between h-full transition-[border-color] duration-150"
                >
                  <div>
                    <div className="rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] p-4 mb-5 min-h-[76px] flex flex-col justify-center">
                      <span className="font-display text-sm font-medium text-[#efe9de] leading-snug">
                        {getOutcomeLine(bundle.bundle_name)}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#262421] border border-[rgba(239,233,222,0.08)] text-[#f08243]">
                        <Icon className="w-4 h-4 stroke-[1.5]" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-medium text-[#efe9de]">
                          {bundle.bundle_name}
                        </h3>
                        <p className="text-xs text-[#aaa398] mt-1 leading-relaxed">
                          {cleanWhoItsFor}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#958e83] min-h-[32px] leading-relaxed">
                      {cleanNote}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-[rgba(239,233,222,0.08)]">
                    <span className="text-xs text-[#958e83] font-mono tabular-figures">
                      {bundle.included_service_ids.length > 0
                        ? `${bundle.included_service_ids.length} included`
                        : "Custom scope"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#f08243] text-xs font-medium">
                      <span>Configure</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RecommendedBundles;
