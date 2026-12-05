import { Building2, Clock, ShieldCheck, Star } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const defaultStats = [
  {
    icon: Building2,
    value: 500,
    suffix: "+",
    label: "Businesses helped",
    description: "Companies and digital platforms launched",
  },
  {
    icon: Clock,
    value: 15,
    suffix: "",
    label: "Average days",
    description: "To complete registration",
  },
  {
    icon: Star,
    value: 4.9,
    suffix: "/5",
    label: "Client rating",
    description: "Across 200+ founder reviews",
    decimals: 1,
  },
  {
    icon: ShieldCheck,
    value: 100,
    suffix: "%",
    label: "Filing accuracy",
    description: "Reviewed prior to submission",
  },
];

const icons = [Building2, Clock, Star, ShieldCheck];

const TrustStats = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const parseStatValue = (valueStr: string): { value: number; suffix: string; decimals?: number } => {
    if (valueStr.includes("/")) {
      const [num, denom] = valueStr.split("/");
      return { value: parseFloat(num), suffix: `/${denom}`, decimals: 1 };
    }
    const match = valueStr.match(/^([\d.]+)(.*)$/);
    if (match) {
      const num = parseFloat(match[1]);
      const suffix = match[2] || "";
      const hasDecimals = match[1].includes(".");
      return { value: num, suffix, decimals: hasDecimals ? 1 : 0 };
    }
    return { value: 0, suffix: valueStr, decimals: 0 };
  };

  // Preserve numeric stat metrics cleanly while sanitizing India-specific text
  const stats = defaultStats.map((defaultStat, index) => {
    const statNum = index + 1;
    const valueStr = getRawSetting(`homepage_stat_${statNum}_value`) || `${defaultStat.value}${defaultStat.suffix}`;
    const parsed = parseStatValue(valueStr);

    return {
      icon: icons[index],
      value: parsed.value,
      suffix: parsed.suffix,
      label: resolveGlobalSetting(getRawSetting(`homepage_stat_${statNum}_label`), defaultStat.label),
      description: resolveGlobalSetting(
        getRawSetting(`homepage_stat_${statNum}_desc`),
        defaultStat.description
      ),
      decimals: parsed.decimals,
    };
  });

  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_trust_stats_subtitle"),
    "From solo consultants to growing teams, we help founders get incorporated, ship websites, and automate operations anywhere."
  );

  const socialProof = resolveGlobalSetting(
    getRawSetting("homepage_trust_stats_social_proof"),
    "Serving founders across North America, Europe, Asia, and the Middle East"
  );

  return (
    <section className="py-16 md:py-24 relative border-t border-[rgba(239,233,222,0.08)] bg-[#161513]">
      <div className="container px-4 md:px-6">
        <SectionHeader
          badge="Global track record"
          title="Built for founders launching worldwide"
          subtitle={sectionSubtitle}
          alignment="center"
        />

        {/* Uniform 4-column metric cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.16)] p-6 flex flex-col justify-between transition-[border-color] duration-150"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-medium text-[#aaa398]">{stat.label}</span>
                <stat.icon className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
              </div>

              <div>
                <div className="text-3xl md:text-4xl font-display font-medium text-[#efe9de] mb-1 tracking-tight tabular-figures">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                <p className="text-xs text-[#958e83]">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-mono text-[#958e83]">{socialProof}</p>
      </div>
    </section>
  );
};

export default TrustStats;
