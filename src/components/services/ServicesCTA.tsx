import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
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
          <div className="rounded-2xl border-2 border-[#252A30] bg-[#FFFFFF] px-6 py-4 flex items-center justify-between gap-4 shadow-[0_8px_24px_rgba(37,42,48,0.16)]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#E9DDC9] border border-[#252A30]/15 flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-4 h-4 stroke-[2] text-[#E96900]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#252A30] tabular-figures">
                  {selectedCount} solution{selectedCount !== 1 ? "s" : ""} selected
                </p>
                <p className="text-xs text-[#565C64] truncate">
                  Region-aware transparent scope shared after discovery call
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
