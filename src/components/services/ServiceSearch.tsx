import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toGlobalCategory } from "@/lib/sanitizeGlobalCopy";

interface ServiceSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  categories: Array<{ category_id: string; title: string; intro?: string }>;
}

const ServiceSearch = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
}: ServiceSearchProps) => {
  const allCategories = [
    { category_id: "__all__", title: "All Solutions" },
    ...categories.map((cat) => ({
      category_id: cat.category_id,
      title: toGlobalCategory({
        category_id: cat.category_id,
        title: cat.title,
        intro: cat.intro || "",
      }).title,
    })),
  ];

  return (
    <div className="sticky top-[108px] z-30 py-4 -mx-4 px-4 md:-mx-6 md:px-6">
      <div className="max-w-5xl mx-auto bg-[#FFFFFF] border-2 border-[#252A30] rounded-2xl p-3.5 shadow-[0_4px_0_rgba(37,42,48,0.08)]">
        {/* Search input */}
        <div className="relative mb-3">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 stroke-[1.75] text-[#565C64]" />
          <Input
            type="text"
            placeholder="Search formation, websites, compliance, or automation solutions..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-10 bg-[#F7F3EA] border-[#252A30]/15 focus:border-[#E96900] rounded-xl h-10 text-sm text-[#252A30] placeholder:text-[#565C64]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#565C64] hover:text-[#252A30] transition-colors"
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

            const shortTitle =
              cat.category_id === "__all__"
                ? "All"
                : cat.title.split("&")[0].trim();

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
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap border",
                  isActive
                    ? "bg-[#E96900] text-[#171B20] border-[#252A30]/20"
                    : "bg-[#F7F3EA] text-[#4A5058] border-[#252A30]/10 hover:text-[#252A30] hover:bg-[#E9DDC9]"
                )}
              >
                {shortTitle}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServiceSearch;
