import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceFaqs } from "@/hooks/useServiceFaqs";
import { sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

interface ServiceFAQProps {
  serviceName: string;
  serviceId: string;
  category?: string;
}

// Default FAQ data based on service categories (globalized)
const faqsByCategory: Record<string, { question: string; answer: string }[]> = {
  registration: [
    { question: "How long does business entity formation take?", answer: "Timelines vary by jurisdiction and structure. After document collection and intake review, most filings complete within 7-15 business days, with proactive updates at each milestone." },
    { question: "What documents do founders need to prepare?", answer: "You will typically provide standard identity verification, proof of registered address, and founder ownership details. We generate a tailored checklist based on your chosen structure and region." },
    { question: "How do I track progress once submitted?", answer: "You receive structured updates via email and your dedicated contact channel. Our team tracks every authority query and coordinates documentation end to end." },
    { question: "What if authorities request clarifications or revisions?", answer: "We review applications thoroughly beforehand and coordinate any required clarifications or refilings until completion." },
  ],
  compliance: [
    { question: "How do you maintain accuracy across filings?", answer: "Experienced specialists review every filing against jurisdiction-specific checklists before submission so nothing gets missed." },
    { question: "What happens if an organization has overdue filings?", answer: "We first audit what is outstanding, help bring statutory or tax records back into good standing, and set up proactive reminders going forward." },
    { question: "Which compliance areas does Setupr coordinate?", answer: "We assist with business tax registrations, ongoing corporate filings, annual returns, and government business certifications depending on your entity location." },
    { question: "Can Setupr manage compliance across multiple entities?", answer: "Yes. Founders running multiple companies or projects can bundle ongoing operational support under one coordinated schedule." },
  ],
  default: [
    { question: "How do I get started?", answer: "Click 'Proceed with this service' to complete a brief intake form. Our team reviews your scope and follows up promptly with next steps." },
    { question: "What is included in the pricing?", answer: "Our scoped quote clearly itemizes documentation, engineering or coordination deliverables, and any official registry or third-party fees." },
    { question: "How do region-specific rules work?", answer: "Because legal and tax requirements depend on your operating jurisdiction, we confirm exact availability and region-specific pricing during scoping." },
    { question: "How can I reach Setupr support?", answer: "You can reach our team through the contact page or email anytime. We support founders globally across time zones." },
  ],
};

const ServiceFAQ = ({ serviceName, serviceId, category = "default" }: ServiceFAQProps) => {
  const { data: dbFaqs = [] } = useServiceFaqs(serviceId);

  // Use database FAQs if available, otherwise fallback to category defaults
  const faqs = dbFaqs.length > 0
    ? dbFaqs.map(f => ({ question: sanitizeTextGlobal(f.question), answer: sanitizeTextGlobal(f.answer) }))
    : (faqsByCategory[category] || faqsByCategory.default);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-2xl p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <HelpCircle className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-display font-semibold">Frequently Asked Questions</h2>
          <p className="text-sm text-muted-foreground">About {serviceName}</p>
        </div>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border/50 rounded-xl px-4 data-[state=open]:bg-secondary/30 transition-colors"
          >
            <AccordionTrigger className="text-left text-sm font-medium py-4 hover:no-underline hover:text-primary transition-colors">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-6 pt-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground">
          Still have questions?{" "}
          <Link to="/contact" className="text-primary hover:underline font-medium">Contact our team</Link>
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceFAQ;
