import { useState } from "react";
import { Building2, ChevronDown, ChevronRight, Globe, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useDbCategories, useDbServices } from "@/hooks/useServices";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { hasLegacyRegionalCopy, resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Globe,
  Shield,
  Users,
};

const defaultCategoryHighlights: Record<string, { title: string; description: string }> = {
  "business-formation": {
    title: "Business formation & identity",
    description: "Incorporate your legal entity cleanly with founding charters and tax registration.",
  },
  "digital-presence": {
    title: "Websites & digital presence",
    description: "Production websites, custom domains, SSL, and professional business email.",
  },
  "trust-compliance": {
    title: "Automations & workflows",
    description: "Custom AI agents, invoicing workflows, WhatsApp assistants, and payment webhooks.",
  },
  visibility: {
    title: "Search & discoverability",
    description: "Technical SEO, schema markup, and verified listings so buyers can find you.",
  },
  operations: {
    title: "Business operations",
    description: "CRM pipelines, team permissions, and essential tools to run daily operations.",
  },
  ai: {
    title: "AI tools & systems",
    description: "Practical AI workflows, MCP connectors, and customer support automation.",
  },
};

const CollapsibleServices = () => {
  const { data: categories = [], isLoading: categoriesLoading } = useDbCategories();
  const { data: services = [], isLoading: servicesLoading } = useDbServices();
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const sectionTitle = resolveGlobalSetting(
    getRawSetting("homepage_collapsible_title"),
    "Setup and engineering services"
  );
  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_collapsible_subtitle"),
    "Everything required to incorporate, launch on the web, and automate operations."
  );

  const highlightsJson = getRawSetting("homepage_category_highlights");
  const categoryHighlights: Record<string, { title: string; description: string }> = (() => {
    if (!highlightsJson || hasLegacyRegionalCopy(highlightsJson)) return defaultCategoryHighlights;
    try {
      return JSON.parse(highlightsJson);
    } catch {
      return defaultCategoryHighlights;
    }
  })();

  if (categoriesLoading || servicesLoading) {
    return (
      <section className="py-16 md:py-24 relative bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
        <div className="container px-4 md:px-6 text-center text-sm text-[#958e83]">
          Loading services catalog...
        </div>
      </section>
    );
  }

  const publicServices = services.filter((s) => s.visibility === "public");

  const getServicesByCategory = (categoryId: string) => {
    return publicServices.filter((s) => s.category === categoryId);
  };

  const toggleCategory = (categoryId: string) => {
    setOpenCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  const leftCategories = categories.filter((_, i) => i % 2 === 0);
  const rightCategories = categories.filter((_, i) => i % 2 === 1);

  const renderCard = (category: (typeof categories)[0]) => {
    const Icon = iconMap[category.icon] || Building2;
    const categoryServices = getServicesByCategory(category.category_id);
    const fallbackHighlight = defaultCategoryHighlights[category.category_id] || {
      title: resolveGlobalSetting(category.title, category.title),
      description: resolveGlobalSetting(category.intro, category.intro),
    };
    const highlight = categoryHighlights[category.category_id] || fallbackHighlight;
    const cleanTitle = resolveGlobalSetting(highlight.title, fallbackHighlight.title);
    const cleanDescription = resolveGlobalSetting(highlight.description, fallbackHighlight.description);
    const isOpen = openCategory === category.category_id;

    return (
      <div
        key={category.id}
        className={cn(
          "rounded-xl border bg-[#1c1a18] transition-[border-color,background-color] duration-150 overflow-hidden",
          isOpen
            ? "border-[rgba(239,233,222,0.2)]"
            : "border-[rgba(239,233,222,0.08)] hover:border-[rgba(239,233,222,0.16)]"
        )}
      >
        <button
          type="button"
          onClick={() => toggleCategory(category.category_id)}
          aria-expanded={isOpen}
          className="w-full text-left p-5 min-h-[92px] flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div
            className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors",
              isOpen
                ? "bg-[#262421] border-[#f08243]/40 text-[#f08243]"
                : "bg-[#161513] border-[rgba(239,233,222,0.08)] text-[#958e83]"
            )}
          >
            <Icon className="w-4 h-4 stroke-[1.5]" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-base font-medium text-[#efe9de]">{cleanTitle}</h3>
            <p className="text-xs text-[#aaa398] line-clamp-2 mt-1 leading-relaxed">
              {cleanDescription}
            </p>
          </div>
          <ChevronDown
            className={cn(
              "w-4 h-4 stroke-[1.5] text-[#958e83] transition-transform duration-200 shrink-0",
              isOpen && "rotate-180 text-[#efe9de]"
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-1 border-t border-[rgba(239,233,222,0.08)]">
                <div className="grid grid-cols-1 gap-2 pt-3">
                  {categoryServices.slice(0, 6).map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.service_id}`}
                      className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[#161513] hover:bg-[#262421] border border-[rgba(239,233,222,0.06)] hover:border-[rgba(239,233,222,0.14)] transition-[background-color,border-color] duration-150 group"
                    >
                      <span className="text-sm text-[#efe9de]">
                        {resolveGlobalSetting(service.service_name, service.service_name)}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#958e83] group-hover:text-[#f08243] transition-colors shrink-0" />
                    </Link>
                  ))}
                  {categoryServices.length === 0 && (
                    <p className="text-xs text-[#958e83] py-2">No public services in this group yet.</p>
                  )}
                </div>
                <div className="pt-3 mt-3 border-t border-[rgba(239,233,222,0.06)]">
                  <Link
                    to={`/services?category=${category.category_id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f08243] hover:text-[#efe9de] transition-colors"
                  >
                    <span>View full category</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section className="py-16 md:py-24 relative bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            badge="Full catalog"
            title={sectionTitle}
            subtitle={sectionSubtitle}
            alignment="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <div className="flex flex-col gap-4">
              {leftCategories.map((cat) => renderCard(cat))}
            </div>
            <div className="flex flex-col gap-4">
              {rightCategories.map((cat) => renderCard(cat))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm text-[#f08243] hover:text-[#efe9de] font-medium transition-colors"
            >
              <span>Compare all services</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollapsibleServices;
