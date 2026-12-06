import { Rocket, Globe, Zap, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DbBundle, DbService } from "@/hooks/useServices";
import { resolveGlobalSetting, sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Globe,
  Zap,
};

const cardColors = ["bg-[#FFFFFF]", "bg-[#C9BCEB]", "bg-[#A9CDE0]"];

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
    <section className="py-20 relative bg-[#E9DDC9] border-t border-[#252A30]/15">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#252A30]/8 border border-[#252A30]/12 text-xs font-mono font-medium text-[#252A30] mb-3">
            Curated Launch Packs
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#252A30] mb-3 text-balance">
            Common combinations
          </h2>
          <p className="text-[#4A5058] max-w-lg mx-auto text-sm leading-relaxed">
            Pre-configured service packs built for the most common company setup milestones. Select one to populate your scope.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {bundles.map((bundle, idx) => {
            const Icon = iconMap[bundle.icon] || Rocket;
            const isActive = isRecommendationActive(bundle.included_service_ids);
            const cleanName = sanitizeTextGlobal(bundle.bundle_name);
            const cleanWho = resolveGlobalSetting(
              bundle.who_its_for,
              "Designed for founders launching their core stack"
            );
            const cleanNote = resolveGlobalSetting(
              bundle.govt_fee_note,
              "Region-specific registry and third-party filing fees scoped at actuals"
            );

            return (
              <button
                key={bundle.bundle_id}
                type="button"
                onClick={() => onApply(bundle.included_service_ids)}
                className={cn(
                  "rounded-2xl group/bento p-6 text-left relative transition-transform duration-200 hover:-translate-y-1 border-2",
                  cardColors[idx % cardColors.length],
                  isActive
                    ? "border-[#E96900] shadow-[0_6px_0_rgba(233,105,0,0.2)]"
                    : "border-[#252A30] shadow-[0_4px_0_rgba(37,42,48,0.08)]"
                )}
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div
                      className={cn(
                        "w-11 h-11 rounded-xl flex items-center justify-center mb-5 border transition-colors",
                        isActive
                          ? "bg-[#E96900] border-[#252A30] text-[#171B20]"
                          : "bg-[#FFFFFF] border-[#252A30]/15 text-[#E96900]"
                      )}
                    >
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#252A30] mb-2">
                      {cleanName}
                    </h3>
                    <p className="text-sm text-[#252A30]/80 mb-5 leading-relaxed">
                      {sanitizeTextGlobal(cleanWho)}
                    </p>
                  </div>

                  <div>
                    <div className="pt-4 border-t border-[#252A30]/12">
                      <p className="text-base font-display font-semibold text-[#252A30] tabular-figures">
                        {bundle.included_service_ids.length} core deliverables
                      </p>
                      <p className="text-xs text-[#252A30]/75 mt-1">
                        Transparent region-aware quote after a quick call
                      </p>
                      {bundle.included_service_ids.length > 0 && cleanNote && (
                        <p className="text-xs text-[#252A30]/70 mt-2">
                          {sanitizeTextGlobal(cleanNote)}
                        </p>
                      )}
                    </div>

                    <div
                      className={cn(
                        "mt-4 flex items-center gap-2 text-xs font-semibold transition-colors",
                        isActive ? "text-[#B84E00]" : "text-[#252A30]"
                      )}
                    >
                      {isActive ? (
                        <>
                          <Check className="w-4 h-4 stroke-[2.2]" />
                          <span>Currently selected</span>
                        </>
                      ) : (
                        <>
                          <span>Select this pack</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/bento:translate-x-0.5 transition-transform" />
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
