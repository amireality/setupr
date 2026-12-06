import { X, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DbService } from "@/hooks/useServices";
import { toGlobalService } from "@/lib/sanitizeGlobalCopy";

interface CompareBarProps {
  compareList: string[];
  services: DbService[];
  onRemove: (serviceId: string) => void;
  onClear: () => void;
  onCompare: () => void;
}

const CompareBar = ({
  compareList,
  services,
  onRemove,
  onClear,
  onCompare,
}: CompareBarProps) => {
  if (compareList.length === 0) return null;

  const getServiceName = (serviceId: string) => {
    const service = services.find((s) => s.service_id === serviceId);
    return service ? toGlobalService(service).service_name : serviceId;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="container max-w-4xl mx-auto">
        <div className="bg-[#FFFFFF] rounded-2xl p-4 flex items-center justify-between gap-4 border-2 border-[#252A30] shadow-[0_8px_24px_rgba(37,42,48,0.16)]">
          <div className="flex items-center gap-3 flex-wrap flex-1">
            <GitCompare className="w-5 h-5 text-[#E96900] flex-shrink-0" />
            <span className="text-sm font-medium text-[#565C64]">Compare:</span>
            {compareList.map((serviceId) => (
              <div
                key={serviceId}
                className="flex items-center gap-2 bg-[#F7F3EA] border border-[#252A30]/12 rounded-lg px-3 py-1.5"
              >
                <span className="text-sm font-medium text-[#252A30] truncate max-w-[160px]">
                  {getServiceName(serviceId)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(serviceId)}
                  aria-label="Remove from comparison"
                  className="text-[#565C64] hover:text-[#252A30]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="ghost" size="sm" onClick={onClear}>
              Clear
            </Button>
            <Button
              variant="hero"
              size="sm"
              onClick={onCompare}
              disabled={compareList.length < 2}
            >
              Compare ({compareList.length})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;
