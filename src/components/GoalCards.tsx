import { Link } from "react-router-dom";
import { ArrowUpRight, FileCheck, Lightbulb, TrendingUp } from "lucide-react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const defaultItems = [
  {
    title: "Thinking of starting a business?",
    description:
      "Exploring how to turn an early idea into a real company? We help you pick the right structure, set up your domain, and launch cleanly.",
    link: "/intake?stage=thinking",
    stageLabel: "01 · Idea to launch",
    icon: Lightbulb,
  },
  {
    title: "Ready to register your company?",
    description:
      "Get your company legally formed with clean incorporation documents, tax registration, and core brand assets handled in one workflow.",
    link: "/intake?stage=legal",
    stageLabel: "02 · Formation",
    icon: FileCheck,
  },
  {
    title: "Registered and ready to scale?",
    description:
      "Already operating? Add a fast website, Stripe checkout, WhatsApp bots, and workflow automations to cut repetitive manual work.",
    link: "/intake?stage=scale",
    stageLabel: "03 · Growth systems",
    icon: TrendingUp,
  },
];

const GoalCards = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_goal_section_subtitle"),
    "Pick where you are right now. We will map the exact setup, website, or automation work required to move forward."
  );

  const items = defaultItems.map((def, i) => {
    const num = i + 1;
    return {
      title: resolveGlobalSetting(getRawSetting(`homepage_goal_${num}_title`), def.title, {
        allowExclamation: false,
      }),
      description: resolveGlobalSetting(getRawSetting(`homepage_goal_${num}_desc`), def.description),
      link: getRawSetting(`homepage_goal_${num}_link`) || def.link,
      stageLabel: def.stageLabel,
      icon: def.icon,
    };
  });

  return (
    <section
      id="journey-cards"
      className="py-16 md:py-24 relative bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]"
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            badge="Where you are"
            title="Whether you are starting out, incorporating, or scaling"
            subtitle={sectionSubtitle}
            alignment="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.stageLabel}>
                <Link
                  to={item.link}
                  className="group rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.18)] p-6 flex flex-col justify-between h-full transition-[border-color,background-color] duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono text-[#958e83]">{item.stageLabel}</span>
                      <item.icon className="w-4 h-4 stroke-[1.5] text-[#f08243]" />
                    </div>
                    <h3 className="font-display text-lg font-medium text-[#efe9de] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#aaa398] leading-relaxed">{item.description}</p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-[rgba(239,233,222,0.08)] flex items-center justify-between text-xs font-medium text-[#efe9de]">
                    <span>Choose this path</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[1.5] text-[#f08243] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoalCards;
