import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { DbService } from "@/hooks/useServices";

interface ServicesCTAProps {
  selectedServices: Set<string>;
  services: DbService[];
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const ServicesCTA = ({ selectedServices }: ServicesCTAProps) => {
  const navigate = useNavigate();
  const selectedCount = selectedServices.size;

  const handleContinue = () => {
    const servicesParam = Array.from(selectedServices).join(",");
    navigate(`/intake${servicesParam ? `?services=${servicesParam}` : ""}`);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{
          y: selectedCount > 0 ? 0 : 100,
          opacity: selectedCount > 0 ? 1 : 0,
        }}
        transition={{
          duration: 0.25,
          ease: EASE_OUT,
        }}
        className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none"
      >
        <div className="container max-w-2xl mx-auto pointer-events-auto">
          <div
            className={cn(
              "floating-island rounded-2xl px-6 py-4 flex items-center justify-between gap-4",
              selectedCount > 0 && "active"
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#262421] border border-[rgba(239,233,222,0.08)] flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-4 h-4 stroke-[1.5] text-[#f08243]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#efe9de] tabular-figures">
                  {selectedCount} service{selectedCount !== 1 ? "s" : ""} selected
                </p>
                <p className="text-xs text-[#958e83] truncate">
                  Scoped transparent quote shared on your discovery call
                </p>
              </div>
            </div>

            <Button
              variant="hero"
              size="lg"
              onClick={handleContinue}
              disabled={selectedCount === 0}
              className="flex-shrink-0"
            >
              Continue
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ServicesCTA;
