import { motion } from "framer-motion";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";
import { Shield, Zap, FileCheck, TrendingUp } from "lucide-react";

const trustSignals = [
  { icon: Shield, label: "Done Right" },
  { icon: Zap, label: "Fast Turnaround" },
  { icon: FileCheck, label: "Expert-Led" },
  { icon: TrendingUp, label: "1,200+ Delivered" },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const ServiceIntro = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("services");

  const getSetting = (key: string, fallback: string) =>
    resolveGlobalSetting(settings.find((s) => s.key === key)?.value, fallback);

  const introTitle = getSetting("services_intro_title", "Launch and Scale Your Digital Business");
  const introSubtitle = getSetting(
    "services_intro_subtitle",
    "Business formation, custom websites, feature integrations, and automations for founders worldwide."
  );
  const introNote = getSetting(
    "services_intro_note",
    "Pick individual solutions or choose a comprehensive setup bundle."
  );

  return (
    <section className="relative py-20 md:py-28 border-b border-[rgba(239,233,222,0.08)] bg-[#161513]">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-xs font-medium text-[#f08243] mb-4"
          >
            Digital infrastructure &amp; engineering services
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-[#efe9de] mb-5 text-balance"
          >
            {introTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
            className="text-base md:text-lg text-[#aaa398] mb-3 max-w-2xl mx-auto leading-relaxed"
          >
            {introSubtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT }}
            className="text-sm text-[#958e83] mb-10"
          >
            {introNote}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT }}
            className="flex flex-wrap items-center justify-center gap-6 md:gap-8"
          >
            {trustSignals.map((signal) => (
              <div key={signal.label} className="flex items-center gap-2 text-[#958e83]">
                <signal.icon className="w-4 h-4 stroke-[1.5] text-[#f08243]" />
                <span className="text-xs font-medium text-[#efe9de]/90">{signal.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceIntro;
