import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

interface ServiceSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  categories: Array<{ category_id: string; title: string }>;
}

const ServiceSearch = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}: ServiceSearchProps) => {
  const allCategories = [
    { category_id: "__all__", title: "All" },
    ...categories,
  ];

  return (
    <div className="sticky top-[72px] z-30 py-4 -mx-4 px-4 md:-mx-6 md:px-6">
      <div className="max-w-4xl mx-auto bg-[#1c1a18] border border-[rgba(239,233,222,0.1)] rounded-2xl p-3">
        {/* Search input */}
        <div className="relative mb-3">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 stroke-[1.5] text-[#958e83]" />
          <Input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-10 bg-[#161513] border-[rgba(239,233,222,0.08)] focus:border-[#f08243]/60 rounded-xl h-10 text-sm text-[#efe9de] placeholder:text-[#958e83]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#958e83] hover:text-[#efe9de] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {allCategories.map((cat) => {
            const isActive =
              cat.category_id === "__all__"
                ? !selectedCategory
                : selectedCategory === cat.category_id;

            const label =
              cat.category_id === "__all__"
                ? "All"
                : resolveGlobalSetting(cat.title, cat.title).split("&")[0].trim();

            return (
              <button
                type="button"
                key={cat.category_id}
                onClick={() =>
                  onCategoryChange(
                    cat.category_id === "__all__" ? null : cat.category_id
                  )
                }
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                  isActive
                    ? "text-[#12110f]"
                    : "text-[#aaa398] hover:text-[#efe9de] hover:bg-[#262421]"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-category-pill"
                    className="absolute inset-0 bg-[#f06e24] rounded-lg"
                    transition={{
                      duration: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServiceSearch;
