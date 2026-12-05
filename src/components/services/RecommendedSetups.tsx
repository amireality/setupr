import { Rocket, Globe, Zap, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DbBundle, DbService } from "@/hooks/useServices";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Globe,
  Zap,
};

interface RecommendedSetupsProps {
  selectedServices: Set<string>;
  onApply: (services: string[]) => void;
  bundles: DbBundle[];
  services: DbService[];
}

const RecommendedSetups = ({ selectedServices, onApply, bundles }: RecommendedSetupsProps) => {
  const isRecommendationActive = (serviceIds: string[]) => {
    if (serviceIds.length === 0) return selectedServices.size <= 1;
    return serviceIds.every((s) => selectedServices.has(s)) && serviceIds.length === selectedServices.size;
  };

  return (
    <section className="py-20 relative bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-14">
          <p className="text-xs font-medium text-[#f08243] mb-3">
            Curated starter bundles
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#efe9de] mb-4 text-balance">
            Common combinations
          </h2>
          <p className="text-[#aaa398] max-w-lg mx-auto text-sm leading-relaxed">
            Pre-configured service packs designed for common company setup milestones. One click selects everything you need.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 max-w-5xl mx-auto">
          {bundles.map((bundle, idx) => {
            const Icon = iconMap[bundle.icon] || Rocket;
            const isActive = isRecommendationActive(bundle.included_service_ids);
            const cleanName = resolveGlobalSetting(bundle.bundle_name, bundle.bundle_name);
            const cleanWho = resolveGlobalSetting(
              bundle.who_its_for,
              "Designed for founders launching their core stack"
            );
            const cleanNote = resolveGlobalSetting(
              bundle.govt_fee_note,
              "Official registry and third-party filing fees billed transparently at actuals"
            );

            return (
              <button
                key={bundle.bundle_id}
                type="button"
                onClick={() => onApply(bundle.included_service_ids)}
                className={cn(
                  "rounded-2xl group/bento p-6 text-left relative transition-[border-color,background-color] duration-150 border",
                  isActive
                    ? "border-[#f08243]/60 bg-[#262421]"
                    : "border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.16)] hover:bg-[#22201d]"
                )}
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div
                      className={cn(
                        "w-11 h-11 rounded-xl flex items-center justify-center mb-5 border transition-colors",
                        isActive
                          ? "bg-[#f06e24] border-[#f06e24] text-[#12110f]"
                          : "bg-[#161513] border-[rgba(239,233,222,0.08)] text-[#f08243]"
                      )}
                    >
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>

                    <h3 className="font-display text-lg font-medium text-[#efe9de] mb-2">
                      {cleanName}
                    </h3>
                    <p className="text-sm text-[#aaa398] mb-5 line-clamp-2 leading-relaxed">
                      {cleanWho}
                    </p>
                  </div>

                  <div>
                    <div className="pt-4 border-t border-[rgba(239,233,222,0.08)]">
                      <p className="text-base font-display font-medium text-[#efe9de] tabular-figures">
                        {bundle.included_service_ids.length} core deliverables
                      </p>
                      <p className="text-xs text-[#958e83] mt-1">
                        Scoped quote shared after a quick discovery call
                      </p>
                      {bundle.included_service_ids.length > 0 && cleanNote && (
                        <p className="text-xs text-[#958e83]/80 mt-2">
                          {cleanNote}
                        </p>
                      )}
                    </div>

                    <div
                      className={cn(
                        "mt-4 flex items-center gap-2 text-xs font-medium transition-colors",
                        isActive ? "text-[#f08243]" : "text-[#958e83] group-hover/bento:text-[#f08243]"
                      )}
                    >
                      {isActive ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[1.75]" />
                          <span>Currently selected</span>
                        </>
                      ) : (
                        <>
                          <span>Select this bundle</span>
                          <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] group-hover/bento:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RecommendedSetups;
