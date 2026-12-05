import { FileCheck, MessageCircle, Rocket } from "lucide-react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const StepHeader = ({ step, phase }: { step: string; phase: string }) => {
  return (
    <div className="w-full rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center justify-between px-4 py-4">
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-xs text-[#958e83]">Phase {step}</span>
        <span className="text-xs font-medium text-[#f08243]">{phase}</span>
      </div>
      <span className="font-mono text-3xl font-medium text-[rgba(239,233,222,0.14)] select-none tabular-figures">
        {step}
      </span>
    </div>
  );
};

const defaultItems = [
  {
    title: "Share your goals",
    phase: "Scope",
    description:
      "Tell us what you are building, whether you need company formation, a custom site, integrations, or automated workflows.",
    icon: <MessageCircle className="h-4 w-4 stroke-[1.5] text-[#f08243]" />,
  },
  {
    title: "Approve scope and pricing",
    phase: "Blueprint",
    description:
      "Receive a clear technical checklist, delivery timeline, and fixed pricing breakdown with no surprise retainers.",
    icon: <FileCheck className="h-4 w-4 stroke-[1.5] text-[#f08243]" />,
  },
  {
    title: "We ship and verify",
    phase: "Launch",
    description:
      "Our team deploys your website, wires payments and WhatsApp workflows, or completes incorporation with transparent milestones.",
    icon: <Rocket className="h-4 w-4 stroke-[1.5] text-[#f08243]" />,
  },
];

const HowItWorks = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const sectionTitle = resolveGlobalSetting(
    getRawSetting("homepage_how_it_works_title"),
    "How Setupr ships your setup"
  );
  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_how_it_works_subtitle"),
    "Three straightforward stages from initial brief to live company infrastructure."
  );

  const items = [
    {
      title: resolveGlobalSetting(getRawSetting("homepage_step1_title"), defaultItems[0].title),
      description: resolveGlobalSetting(
        getRawSetting("homepage_step1_desc"),
        defaultItems[0].description
      ),
      header: <StepHeader step="01" phase={defaultItems[0].phase} />,
      icon: defaultItems[0].icon,
    },
    {
      title: resolveGlobalSetting(getRawSetting("homepage_step2_title"), defaultItems[1].title),
      description: resolveGlobalSetting(
        getRawSetting("homepage_step2_desc"),
        defaultItems[1].description
      ),
      header: <StepHeader step="02" phase={defaultItems[1].phase} />,
      icon: defaultItems[1].icon,
    },
    {
      title: resolveGlobalSetting(getRawSetting("homepage_step3_title"), defaultItems[2].title),
      description: resolveGlobalSetting(
        getRawSetting("homepage_step3_desc"),
        defaultItems[2].description
      ),
      header: <StepHeader step="03" phase={defaultItems[2].phase} />,
      icon: defaultItems[2].icon,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-16 md:py-24 relative bg-[#161513] border-t border-[rgba(239,233,222,0.08)]"
    >
      <div className="container px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            badge="Delivery process"
            title={sectionTitle}
            subtitle={sectionSubtitle}
            alignment="center"
          />
          <BentoGrid>
            {items.map((item) => (
              <BentoGridItem
                key={item.title}
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
              />
            ))}
          </BentoGrid>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
