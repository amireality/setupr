import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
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

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQ_GROUPS: Record<string, { label: string; faqs: FaqItem[] }> = {
  "getting-started": {
    label: "Platform",
    faqs: [
      {
        question: "What does Setupr help businesses with?",
        answer:
          "Setupr is an integrated technology and business launch platform. We build production websites, automations, and AI workflows through Setupr Lab while organizing business formation, entity compliance, and operational runbooks cleanly.",
      },
      {
        question: "Can freelancers and solo founders use Setupr?",
        answer:
          "Yes. Independent consultants, solo developers, and small teams regularly start with either a standalone web/automation build or a structured sole-operator entity setup and expand later.",
      },
      {
        question: "What services are available in my country?",
        answer:
          "All digital infrastructure, custom web engineering, API automations, and Setupr Lab tools are available globally. Legal registration and tax compliance packages specify supported jurisdictions transparently during your scoping step.",
      },
    ],
  },
  capabilities: {
    label: "Capabilities",
    faqs: [
      {
        question: "Can Setupr help establish my digital presence?",
        answer:
          "Yes. We design, engineer, and deploy production React/Next.js web applications, domain DNS configuration, transactional business email, analytics telemetry, and integrated payment gateways.",
      },
      {
        question: "Does Setupr provide software and cloud solutions?",
        answer:
          "Setupr builds custom client portals, internal dashboards, Blew MCP server tooling, and containerized developer workflows with zero vendor lock-in.",
      },
      {
        question: "Can Setupr help automate business workflows?",
        answer:
          "Yes. We wire CRM routing, webhook handlers, AI support agents, invoicing triggers, and documented SOP workflows so teams eliminate manual copy-pasting across tools.",
      },
    ],
  },
  pricing: {
    label: "Pricing & Ownership",
    faqs: [
      {
        question: "How does region-aware pricing work?",
        answer:
          "Platform engineering and digital builds use fixed scope milestones before kickoff. Government or registry filing fees are separated clearly and quoted by your entity's jurisdiction.",
      },
      {
        question: "Do I own the website codebase, domain, and business records?",
        answer:
          "Yes, 100%. All Git repositories, domain registrar controls, cloud deployments, and corporate formation documents remain registered directly under your company's ownership.",
      },
    ],
  },
};

export const FAQ = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const faqTitle = resolveGlobalSetting(
    getRawSetting("homepage_faq_title"),
    "Questions covered upfront."
  );

  const faqGroups: Record<string, { label: string; faqs: FaqItem[] }> = {};
  Object.entries(DEFAULT_FAQ_GROUPS).forEach(([groupKey, defaultGroup]) => {
    const dbKey = `homepage_faq_${groupKey.replace("-", "_")}`;
    const rawJson = getRawSetting(dbKey);
    let parsedFaqs = defaultGroup.faqs;

    if (rawJson) {
      try {
        const parsed = JSON.parse(rawJson);
        if (Array.isArray(parsed) && parsed.length > 0) {
          parsedFaqs = parsed.map((entry: FaqItem, i: number) => {
            const defFaq = defaultGroup.faqs[i % defaultGroup.faqs.length];
            const q = hasLegacyRegionalCopy(entry.question)
              ? defFaq.question
              : resolveGlobalSetting(entry.question, defFaq.question);
            const a = hasLegacyRegionalCopy(entry.answer)
              ? defFaq.answer
              : resolveGlobalSetting(entry.answer, defFaq.answer);
            return { question: q, answer: a };
          });
        }
      } catch {
        parsedFaqs = defaultGroup.faqs;
      }
    }

    faqGroups[groupKey] = { label: defaultGroup.label, faqs: parsedFaqs };
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".faq-accordion-col", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-16 md:py-24 bg-[#F4F3EE] border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          badge="Frequently Asked"
          title={
            <>
              {faqTitle}{" "}
              <span className="poster-highlight">No guesswork.</span>
            </>
          }
          subtitle="Clear answers covering global service availability, technical ownership, delivery timelines, and region-aware execution."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Atmospheric Editorial Photo Card Continuing Clarity Theme */}
          <div className="lg:col-span-5">
            <div className="border-2 border-[#0D0D0D] bg-[#FFFFFF] overflow-hidden shadow-[4px_4px_0_#0D0D0D]">
              <div className="aspect-[16/10] overflow-hidden border-b-2 border-[#0D0D0D] bg-[#EDEDEB]">
                <img
                  src="/images/reference/sky-clouds-figure.jpg"
                  alt="Standalone figure looking out above clear open clouds"
                  className="w-full h-full object-cover object-bottom"
                  loading="eager"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-[#0D0D0D]">
                  Still deciding what fits your launch stage?
                </h3>
                <p className="text-sm text-[#4A4A48] leading-relaxed">
                  Browse the complete question index or reach out directly for a custom technical and registration breakdown tailored to your business.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#0D0D0D]/15">
                  <Link
                    to="/faq"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] hover:text-[#E96900]"
                  >
                    <span>Full FAQ index</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 bg-[#F7C600] border-2 border-[#0D0D0D] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] hover:bg-[#E96900] transition-colors"
                  >
                    Ask directly
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Tabbed FAQ Accordion */}
          <div className="lg:col-span-7 faq-accordion-col">
            <Tabs defaultValue="getting-started" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6 border-2 border-[#0D0D0D] bg-[#FFFFFF] p-1 rounded-none h-auto gap-1">
                {Object.entries(faqGroups).map(([key, group]) => (
                  <TabsTrigger
                    key={key}
                    value={key}
                    className="py-2.5 px-2 text-xs font-bold uppercase tracking-wider text-[#4A4A48] data-[state=active]:bg-[#0D0D0D] data-[state=active]:text-[#F7C600] rounded-none transition-colors duration-150"
                  >
                    {group.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.entries(faqGroups).map(([key, group]) => (
                <TabsContent key={key} value={key} className="mt-0">
                  <Accordion type="single" collapsible className="space-y-3">
                    {group.faqs.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`${key}-item-${index}`}
                        className="border-2 border-[#0D0D0D] bg-[#FFFFFF] px-5 sm:px-6 data-[state=open]:bg-[#F7C600]/15 transition-colors duration-150"
                      >
                        <AccordionTrigger className="text-left font-display font-bold text-sm sm:text-base text-[#0D0D0D] hover:text-[#E96900] py-4 hover:no-underline">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-[#4A4A48] pb-5 leading-relaxed">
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
      </div>
    </section>
  );
};

export default FAQ;
