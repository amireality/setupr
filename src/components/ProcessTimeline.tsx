import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useSiteSetting } from "@/hooks/useSiteSettings";
import { sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

interface TimelineStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

interface ProcessTimelineProps {
  steps?: TimelineStep[];
  serviceId?: string;
}

const defaultSteps: TimelineStep[] = [
  { step: 1, title: "Submit Details", description: "Fill a simple form with your business information. Takes just 5 minutes.", duration: "5 min" },
  { step: 2, title: "Document Review", description: "Our experts review your documents and prepare the filing. We handle all the paperwork.", duration: "1-2 days" },
  { step: 3, title: "Filing & Processing", description: "We file with the relevant authorities and track progress. You get regular updates.", duration: "5-10 days" },
  { step: 4, title: "Completion", description: "Receive your certificates and documents. We'll guide you on next steps.", duration: "Final" },
];

const ProcessTimeline = ({ steps: propSteps, serviceId }: ProcessTimelineProps) => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const timelineKey = serviceId ? `service_${serviceId}_timeline` : "";
  const processingTimeKey = serviceId ? `service_${serviceId}_processing_time` : "";
  const { data: timelineSetting } = useSiteSetting(timelineKey);
  const { data: processingTimeSetting } = useSiteSetting(processingTimeKey);

  // Priority: props > DB JSON > AI Defaults > defaults
  let steps = propSteps || defaultSteps;
  
  if (!propSteps && serviceId && serviceId.startsWith('ai-')) {
    steps = [
      { step: 1, title: "Discovery & Scoping", description: "We analyze your specific needs and define the project scope.", duration: "1 day" },
      { step: 2, title: "Setup & Configuration", description: "We build, integrate, and configure the tools for your use case.", duration: "3-7 days" },
      { step: 3, title: "Testing & Refinement", description: "We test everything rigorously against real scenarios.", duration: "1-3 days" },
      { step: 4, title: "Handover & Support", description: "Training and ongoing support to ensure you get value.", duration: "Ongoing" }
    ];
  }

  if (!propSteps && timelineSetting?.value) {
    try {
      const parsed = JSON.parse(timelineSetting.value);
      if (Array.isArray(parsed) && parsed.length > 0) steps = parsed;
    } catch { /* fallback */ }
  }

  const totalTime = sanitizeTextGlobal(processingTimeSetting?.value || "7-15 business days");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-2xl p-6 md:p-8"
    >
      <h2 className="text-xl md:text-2xl font-display font-bold mb-2">Our Process</h2>
      <p className="text-muted-foreground mb-8">Simple, transparent, structured delivery</p>

      {/* Horizontal Timeline - Desktop */}
      <div className="hidden md:block relative pb-20">
        <div className="absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-[#252A30]/20">
          <motion.div 
            className="h-full bg-[#E96900] relative" 
            initial={{ width: "0%" }} 
            whileInView={{ width: "100%" }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.2, delay: 0.3, ease: "linear" }} 
          >
            <motion.div
              className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#E96900] rounded-full border border-[#252A30]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            />
          </motion.div>
        </div>
        <div className="relative flex justify-between">
          {steps.map((item, index) => {
            const delay = 0.3 + (index * (1.2 / (steps.length - 1)));
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: delay, duration: 0.45 }}
                className="flex flex-col items-center w-1/4 group cursor-pointer"
                onMouseEnter={() => setActiveStep(item.step)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-200 z-10 border-2 border-[#252A30]",
                    activeStep === item.step
                      ? "bg-[#E96900] text-[#171B20] scale-105"
                      : "bg-[#FFFFFF] text-[#252A30] group-hover:bg-[#E9DDC9]"
                  )}
                >
                  {item.step}
                </div>
                <span className="mt-2 text-xs font-semibold text-[#252A30] bg-[#E9DDC9] border border-[#252A30]/20 px-2.5 py-0.5 rounded-full">{item.duration}</span>
                <h3 className="mt-3 text-sm font-semibold text-[#252A30] text-center">{sanitizeTextGlobal(item.title)}</h3>
                <motion.p 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: activeStep === item.step ? 1 : 0, height: activeStep === item.step ? "auto" : 0 }} 
                  className="mt-2 text-xs text-[#252A30]/75 text-center px-2 overflow-hidden absolute top-28 left-0 right-0"
                >
                  {sanitizeTextGlobal(item.description)}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline - Mobile */}
      <div className="md:hidden relative space-y-6">
        <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-[#252A30]/20 z-0">
          <motion.div 
            className="w-full bg-[#E96900] relative" 
            initial={{ height: "0%" }} 
            whileInView={{ height: "100%" }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.2, delay: 0.3, ease: "linear" }}
          >
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#E96900] rounded-full border border-[#252A30]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            />
          </motion.div>
        </div>
        {steps.map((item, index) => {
          const delay = 0.2 + (index * 0.12);
          return (
            <motion.div key={item.step} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: delay, duration: 0.45 }} className="flex gap-4 relative z-10">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#FFFFFF] border-2 border-[#252A30] flex items-center justify-center text-sm font-bold text-[#252A30]">
                  {item.step}
                </div>
              </div>
              <div className="pb-2 pt-1.5">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-[#252A30]">{sanitizeTextGlobal(item.title)}</h3>
                  <span className="text-xs font-semibold text-[#252A30] bg-[#E9DDC9] px-2 py-0.5 rounded-full">{item.duration}</span>
                </div>
                <p className="text-sm text-[#252A30]/75">{sanitizeTextGlobal(item.description)}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-border flex items-center justify-center gap-2">
        <span className="text-sm text-muted-foreground">Total estimated time:</span>
        <span className="text-sm font-semibold text-[#B84E00]">{totalTime}</span>
      </div>
    </motion.div>
  );
};

export default ProcessTimeline;
