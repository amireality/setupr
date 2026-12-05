import { Check, Building2, Globe, Eye, Shield, Settings, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import type { DbService, DbCategory } from "@/hooks/useServices";
import { hasLegacyRegionalCopy, resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Globe,
  Eye,
  Shield,
  Settings,
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface ServiceCategoriesProps {
  selectedServices: Set<string>;
  onToggle: (serviceId: string) => void;
  compareList: string[];
  onToggleCompare: (serviceId: string) => void;
  services: DbService[];
  categories: DbCategory[];
  searchQuery: string;
  selectedCategory: string | null;
}

const categorySubheadings: Record<string, { label: string; sublabel: string }> = {
  "business-formation": { label: "The Foundation", sublabel: "Establish your legal entity" },
  "digital-presence": { label: "Identity Suite", sublabel: "Domain, web engineering & brand" },
  "trust-compliance": { label: "Clean Operations", sublabel: "Structured compliance & filings" },
  visibility: { label: "Market Entry", sublabel: "Search, analytics & distribution" },
  operations: { label: "Scale Ready", sublabel: "Automations, CRM & integrations" },
};

const ServiceCard = ({
  service,
  isSelected,
  onToggle,
}: {
  service: DbService;
  isSelected: boolean;
  onToggle: (id: string) => void;
}) => {
  const cleanName = resolveGlobalSetting(service.service_name, service.service_name);
  const cleanDescription = resolveGlobalSetting(
    service.description_short,
    "Dedicated setup and engineering delivery tailored to your business workflow."
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className={cn(
        "w-full p-3.5 rounded-xl text-left transition-[background-color,border-color] duration-150 cursor-pointer group/service border",
        isSelected
          ? "border-[#f08243]/60 bg-[#262421]"
          : "bg-[#161513] border-[rgba(239,233,222,0.06)] hover:border-[rgba(239,233,222,0.16)] hover:bg-[#22201d]"
      )}
      onClick={() => onToggle(service.service_id)}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-150",
            isSelected
              ? "border-[#f06e24] bg-[#f06e24] text-[#12110f]"
              : "border-[rgba(239,233,222,0.22)] group-hover/service:border-[#f08243]/60"
          )}
        >
          {isSelected && <Check className="w-3 h-3 stroke-[2.2]" />}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-medium text-[#efe9de] text-sm leading-snug">{cleanName}</h3>
            {service.is_regional &&
            service.available_regions?.length &&
            !hasLegacyRegionalCopy(service.available_regions.join(", ")) ? (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium bg-[#262421] text-[#aaa398] border border-[rgba(239,233,222,0.08)] whitespace-nowrap">
                {service.available_regions.join(", ")}
              </span>
            ) : null}
          </div>
          <p className="text-xs text-[#958e83] mt-1 line-clamp-2 leading-relaxed">{cleanDescription}</p>
        </div>

        <Link
          to={`/services/${service.service_id}`}
          onClick={(e) => e.stopPropagation()}
          className="p-1.5 rounded-lg transition-colors flex-shrink-0 text-[#958e83] hover:text-[#f08243] hover:bg-[#262421] opacity-0 group-hover/service:opacity-100"
          title="View service details"
        >
          <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
        </Link>
      </div>
    </motion.div>
  );
};

const ServiceCategories = ({
  selectedServices,
  onToggle,
  services,
  categories,
  selectedCategory,
}: ServiceCategoriesProps) => {
  const getServicesByCategory = (categoryId: string) => {
    return services.filter((s) => s.category === categoryId);
  };

  const visibleCategories = categories.filter((category) => {
    if (selectedCategory && selectedCategory !== category.category_id) return false;
    return getServicesByCategory(category.category_id).length > 0;
  });

  if (visibleCategories.length === 0) {
    return (
      <section className="py-16 relative">
        <div className="container px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] rounded-2xl p-12 max-w-md mx-auto"
          >
            <p className="text-[#efe9de] text-sm">No services found matching your search.</p>
            <p className="text-[#958e83] text-xs mt-2">Try a different keyword or clear your filters.</p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 relative pb-16">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, catIdx) => {
              const Icon = iconMap[category.icon] || Building2;
              const categoryServices = getServicesByCategory(category.category_id);
              const content = categorySubheadings[category.category_id] || {
                label: resolveGlobalSetting(category.title, category.title),
                sublabel: "Dedicated execution",
              };
              const cleanTitle = resolveGlobalSetting(category.title, category.title);
              const cleanIntro = resolveGlobalSetting(
                category.intro,
                "Core deliverables tailored to modern company setups"
              );

              return (
                <motion.div
                  key={category.category_id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, delay: catIdx * 0.04, ease: EASE_OUT }}
                  className={cn(
                    "rounded-2xl transition-[border-color] duration-150 p-4",
                    "bg-[#1c1a18] border border-[rgba(239,233,222,0.08)]",
                    "flex flex-col hover:border-[rgba(239,233,222,0.16)]"
                  )}
                >
                  <div className="w-full rounded-xl bg-[#12110f] border border-[rgba(239,233,222,0.06)] p-4 mb-3">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#262421] border border-[rgba(239,233,222,0.08)] flex items-center justify-center shrink-0 text-[#f08243]">
                        <Icon className="w-4 h-4 stroke-[1.5]" />
                      </div>
                      <span className="text-[11px] font-mono text-[#958e83] tabular-figures">
                        {categoryServices.length} items
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-medium text-[#efe9de] leading-snug">
                      {cleanTitle}
                    </h2>
                    <p className="text-xs text-[#958e83] mt-1 line-clamp-2 leading-relaxed">
                      {cleanIntro || content.sublabel}
                    </p>
                  </div>

                  <div className="space-y-2 flex-1">
                    <AnimatePresence mode="popLayout">
                      {categoryServices.map((service) => (
                        <ServiceCard
                          key={service.service_id}
                          service={service}
                          isSelected={selectedServices.has(service.service_id)}
                          onToggle={onToggle}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;
