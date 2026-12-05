import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { hasLegacyRegionalCopy, resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const defaultFaqGroups: Record<
  string,
  { label: string; faqs: { question: string; answer: string }[] }
> = {
  "getting-started": {
    label: "Getting started",
    faqs: [
      {
        question: "What does Setupr actually do?",
        answer:
          "Setupr helps founders build credible businesses. We handle company formation, custom websites, payment and WhatsApp integrations, and workflow automations with one accountable team.",
      },
      {
        question: "Do you work with founders globally?",
        answer:
          "Yes. Our websites, product integrations, and AI automation pipelines are delivered worldwide, and we support entity registration across major startup jurisdictions.",
      },
      {
        question: "Can I start without an in-house technical team?",
        answer:
          "Yes. You bring the business context and goals, and we handle the architecture, codebase, payment connections, and documentation.",
      },
    ],
  },
  "pricing-process": {
    label: "Pricing & timeline",
    faqs: [
      {
        question: "How does pricing work?",
        answer:
          "Every package shows Setupr fees clearly alongside external domain, hosting, or government registry costs at actuals. There are no hidden markups.",
      },
      {
        question: "How long does a typical launch take?",
        answer:
          "Custom websites typically ship in 2 to 4 weeks. Feature integrations and automations launch in 1 to 3 weeks, while company formation depends on your chosen jurisdiction.",
      },
      {
        question: "What do you need from me to begin?",
        answer:
          "The intake brief takes about 5 minutes. From there we share a concrete roadmap, timeline, and fixed quote before kicking off.",
      },
    ],
  },
  "after-setup": {
    label: "After launch",
    faqs: [
      {
        question: "Can Setupr handle legal setup and digital build together?",
        answer:
          "Yes. Handling entity setup alongside domain, email, web engineering, payments, and WhatsApp bots eliminates coordination overhead across multiple agencies.",
      },
      {
        question: "Do you provide ongoing maintenance after launch?",
        answer:
          "Yes. We support ongoing updates, workflow monitoring, compliance renewals, and feature expansions as your team grows.",
      },
      {
        question: "Do I own the website code and brand assets?",
        answer:
          "Yes. All repositories, domains, accounts, and registration records stay in your name from day one.",
      },
    ],
  },
};

const FAQ = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const faqTitle = resolveGlobalSetting(
    getRawSetting("homepage_faq_title"),
    "Frequently asked questions"
  );

  const faqGroups: Record<
    string,
    { label: string; faqs: { question: string; answer: string }[] }
  > = {};

  for (const [groupKey, defaultGroup] of Object.entries(defaultFaqGroups)) {
    const dbKey = `homepage_faq_${groupKey.replace("-", "_")}`;
    const dbValue = getRawSetting(dbKey);

    let faqs = defaultGroup.faqs;
    if (dbValue && !hasLegacyRegionalCopy(dbValue)) {
      try {
        const parsed = JSON.parse(dbValue);
        if (Array.isArray(parsed) && parsed.length > 0) faqs = parsed;
      } catch {
        // use clean global defaults
      }
    }

    faqGroups[groupKey] = { label: defaultGroup.label, faqs };
  }

  return (
    <section className="py-16 md:py-24 relative bg-[#161513] border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6">
        <SectionHeader
          badge="FAQ"
          title={faqTitle}
          subtitle="Clear answers on scope, timelines, pricing, and ongoing ownership."
          alignment="center"
        />

        <div className="max-w-3xl mx-auto">
          <Tabs defaultValue="getting-started" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-[#12110f] border border-[rgba(239,233,222,0.08)] p-1 rounded-xl h-auto">
              {Object.entries(faqGroups).map(([key, group]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="py-2 text-xs sm:text-sm text-[#958e83] data-[state=active]:bg-[#262421] data-[state=active]:text-[#efe9de] data-[state=active]:shadow-[inset_0_1px_0_rgba(239,233,222,0.08)] rounded-lg transition-[background-color,color] duration-150"
                >
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(faqGroups).map(([key, group]) => (
              <TabsContent key={key} value={key}>
                <Accordion type="single" collapsible className="space-y-3">
                  {group.faqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.question}
                      value={`item-${index}`}
                      className="rounded-xl px-5 bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] data-[state=open]:border-[rgba(239,233,222,0.18)] transition-[border-color] duration-150"
                    >
                      <AccordionTrigger className="text-left text-sm md:text-base font-medium text-[#efe9de] py-4 hover:no-underline hover:text-[#f08243] transition-colors">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-[#aaa398] pb-4 text-sm leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
