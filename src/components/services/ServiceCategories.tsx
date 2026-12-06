import { Check, Building2, Globe, Eye, Shield, Settings, ArrowUpRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { DbService, DbCategory } from "@/hooks/useServices";
import { toGlobalCategory, toGlobalService } from "@/lib/sanitizeGlobalCopy";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Globe,
  Eye,
  Shield,
  Settings,
  Zap,
};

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

const ServiceCard = ({
  service,
  isSelected,
  onToggle,
}: {
  service: DbService;
  isSelected: boolean;
  onToggle: (id: string) => void;
}) => {
  const globalService = toGlobalService(service);

  return (
    <div
      className={cn(
        "w-full p-3.5 rounded-xl text-left transition-colors duration-150 cursor-pointer group/service border",
        isSelected
          ? "border-[#252A30] bg-[#E96900]/15"
          : "bg-[#FFFFFF] border-[#252A30]/12 hover:border-[#252A30]/35 hover:bg-[#F7F3EA]/70"
      )}
      onClick={() => onToggle(service.service_id)}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-150",
            isSelected
              ? "border-[#252A30] bg-[#E96900] text-[#171B20]"
              : "border-[#252A30]/30 bg-[#FFFFFF] group-hover/service:border-[#252A30]"
          )}
        >
          {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#252A30] text-sm leading-snug">
            {globalService.service_name}
          </h3>
          <p className="text-xs text-[#565C64] mt-1 line-clamp-2 leading-relaxed">
            {globalService.description_short}
          </p>
        </div>

        <Link
          to={`/services/${service.service_id}`}
          onClick={(e) => e.stopPropagation()}
          className="p-1.5 rounded-lg transition-colors flex-shrink-0 text-[#565C64] hover:text-[#252A30] hover:bg-[#E9DDC9]"
          title="View service details"
          aria-label={`View details for ${globalService.service_name}`}
        >
          <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
        </Link>
      </div>
    </div>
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
          <div className="bg-[#FFFFFF] border-2 border-[#252A30] rounded-2xl p-12 max-w-md mx-auto">
            <p className="text-[#252A30] font-semibold text-sm">
              No solutions found matching your filter.
            </p>
            <p className="text-[#565C64] text-xs mt-2">
              Try a broader term or reset the category pills above.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 relative pb-16">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {visibleCategories.map((category) => {
            const Icon = iconMap[category.icon] || Building2;
            const categoryServices = getServicesByCategory(category.category_id);
            const globalCat = toGlobalCategory(category);

            return (
              <div
                key={category.category_id}
                className="rounded-2xl p-4 bg-[#FFFFFF] border-2 border-[#252A30] flex flex-col shadow-[0_4px_0_rgba(37,42,48,0.06)]"
              >
                <div
                  className="w-full rounded-xl border border-[#252A30]/12 p-4 mb-4"
                  style={{ backgroundColor: globalCat.surfaceColor }}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#252A30]/15 flex items-center justify-center shrink-0 text-[#E96900]">
                      <Icon className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#252A30] tabular-figures">
                      {categoryServices.length} {categoryServices.length === 1 ? "solution" : "solutions"}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-[#252A30] leading-snug">
                    {globalCat.title}
                  </h2>
                  <p className="text-xs text-[#252A30]/80 mt-1 leading-relaxed">
                    {globalCat.intro}
                  </p>
                </div>

                <div className="space-y-2 flex-1">
                  {categoryServices.map((service) => (
                    <ServiceCard
                      key={service.service_id}
                      service={service}
                      isSelected={selectedServices.has(service.service_id)}
                      onToggle={onToggle}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;
