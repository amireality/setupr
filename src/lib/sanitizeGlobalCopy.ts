/**
 * Global copy and taxonomy normalization engine for Setupr.
 * Ensures neutral global positioning across all homepage, catalog, FAQ,
 * guide, and secondary views without country-specific assumptions.
 */

const LEGACY_INDIA_REGEX =
  /\b(india|indian|gst|gstin|msme|udyam|mca|roc|din|pan|tan|aadhaar|aadhar|spice\+|bangalore|mumbai|delhi|hyderabad|lakh|crore|rupee|whatsapp|llp|pvt|opc)\b|₹/i;

export function hasLegacyRegionalCopy(value?: string | null): boolean {
  if (!value) return false;
  return LEGACY_INDIA_REGEX.test(value);
}

export function resolveGlobalSetting(
  dbValue: string | undefined,
  fallback: string,
  options?: { allowExclamation?: boolean }
): string {
  if (!dbValue || !dbValue.trim()) return fallback;
  if (hasLegacyRegionalCopy(dbValue)) return fallback;

  let cleaned = dbValue
    .replace(/\bseamless(ly)?\b/gi, "straightforward")
    .replace(/\b100%\s+guaranteed\b/gi, "transparent from day one")
    .replace(/\bguaranteed\b/gi, "reliable")
    .replace(/\s*—\s*/g, ", ");

  if (!options?.allowExclamation) {
    cleaned = cleaned.replace(/!+/g, "");
  }

  return cleaned.trim();
}

export const GLOBAL_CATEGORY_MAP: Record<
  string,
  { title: string; intro: string; tag: string; surfaceColor: string }
> = {
  "business-formation": {
    title: "Business Formation & Identity",
    intro: "Structured entity formation, founding charters, and clean legal identity setup.",
    tag: "01 · Formation",
    surfaceColor: "#E9DDC9",
  },
  "trust-compliance": {
    title: "Compliance & Administration",
    intro: "Tax registration workflows, statutory governance, banking readiness, and documentation.",
    tag: "02 · Compliance",
    surfaceColor: "#B8C8A8",
  },
  operations: {
    title: "Business Operations",
    intro: "Client onboarding flows, documented SOPs, CRM pipelines, and internal runbooks.",
    tag: "03 · Operations",
    surfaceColor: "#A9CDE0",
  },
  "digital-presence": {
    title: "Digital Presence",
    intro: "Custom production websites, domains, business email, security, and payment setup.",
    tag: "04 · Web & Brand",
    surfaceColor: "#FFFFFF",
  },
  visibility: {
    title: "Software & Cloud",
    intro: "Search profiles, cloud messaging tools, publishing tooling, and cohesive brand kits.",
    tag: "05 · Cloud & Reach",
    surfaceColor: "#C9BCEB",
  },
  "ai-business": {
    title: "AI, Integrations & Automation",
    intro: "Custom AI assistants, webhook workflows, and connected business tools without manual handoffs.",
    tag: "06 · Automation",
    surfaceColor: "#E9DDC9",
  },
};

export function toGlobalCategory(category: {
  category_id: string;
  title: string;
  intro: string;
}): { title: string; intro: string; tag: string; surfaceColor: string } {
  const mapped = GLOBAL_CATEGORY_MAP[category.category_id];
  if (mapped) return mapped;

  return {
    title: resolveGlobalSetting(category.title, category.title),
    intro: resolveGlobalSetting(category.intro, category.intro),
    tag: "Platform Line",
    surfaceColor: "#FFFFFF",
  };
}

export const GLOBAL_SERVICE_MAP: Record<
  string,
  { name: string; description: string; who: string; feeNote: string }
> = {
  proprietorship: {
    name: "Sole Proprietorship Formation",
    description:
      "Streamlined individual operator setup for independent consultants and solo founders ready to operate officially.",
    who: "Freelancers and independent founders launching a solo practice",
    feeNote: "Region-specific registry fees depend on your jurisdiction",
  },
  partnership: {
    name: "Business Partnership Formation",
    description:
      "Structured partnership agreements, registration coordination, and founder role charters for multi-partner ventures.",
    who: "Co-founders forming an agency, consultancy, or studio partnership",
    feeNote: "Region-specific filing fees billed transparently at actuals",
  },
  llp: {
    name: "Business Structure Selection",
    description:
      "Limited-liability partnership and flexible hybrid entity setup combining partner protection with lean administration.",
    who: "Professional firms and growing teams seeking limited liability",
    feeNote: "Jurisdiction-based filing costs shared clearly upfront",
  },
  "pvt-ltd": {
    name: "Business Entity Formation",
    description:
      "Corporate entity incorporation built for scalable ventures, clean equity structures, and enterprise credibility.",
    who: "Startups and tech teams planning long-term scale or investment",
    feeNote: "Regional statutory fees confirmed on your discovery call",
  },
  opc: {
    name: "Solo Corporate Entity Setup",
    description:
      "Incorporated limited-liability corporate structure designed for single founders scaling independently.",
    who: "Solo founders requiring corporate separation and formal status",
    feeNote: "Jurisdiction filing costs scoped transparently",
  },
  msme: {
    name: "Business Certification & Programs",
    description:
      "Official small-business accreditation and public program eligibility filings where applicable in your region.",
    who: "Qualifying small and growing businesses seeking verified vendor status",
    feeNote: "Official accreditation fees handled at actuals",
  },
  "trade-license": {
    name: "Commercial Operating Licensing",
    description:
      "Coordinated local authority permits and commercial operating authorizations based on business activity.",
    who: "Service studios, commerce teams, and local operating ventures",
    feeNote: "Jurisdiction permit fees quoted clearly before kickoff",
  },
  "shop-establishment": {
    name: "Premises & Operations Registration",
    description:
      "Regional operating premises compliance and statutory workplace documentation for active offices and teams.",
    who: "Businesses establishing an operating hub or hiring staff",
    feeNote: "Local regulatory filing fees quoted at actuals",
  },
  gst: {
    name: "Tax Registration & Compliance",
    description:
      "Indirect tax, sales tax, or VAT registration and compliant invoicing workflow setup tailored to your region.",
    who: "Businesses selling across borders or surpassing regional tax thresholds",
    feeNote: "Jurisdiction tax registration guidance scoped transparently",
  },
  "pan-tan": {
    name: "Business Tax Identification",
    description:
      "Entity tax ID issuance, withholding setup, and official fiscal onboarding documents prepared accurately.",
    who: "Newly formed companies opening commercial banking and billing",
    feeNote: "Standard statutory processing billed at actuals",
  },
  "current-account": {
    name: "Business Financial Onboarding",
    description:
      "Complete KYC compliance packets, board resolutions, and financial readiness checklists for business banking.",
    who: "Founders preparing documentation for commercial accounts and processors",
    feeNote: "Documentation & coordination scope shared upfront",
  },
  "compliance-support": {
    name: "Corporate Compliance & Filings",
    description:
      "Ongoing statutory calendars, annual governance filings, and structured compliance reminders throughout the year.",
    who: "Incorporated businesses keeping records clean year-round",
    feeNote: "Transparent recurring or per-filing structure",
  },
  "legal-docs": {
    name: "Commercial Legal Documentation",
    description:
      "Foundational client service agreements, NDAs, terms, and privacy policies structured cleanly for modern commerce.",
    who: "Agencies, SaaS products, and service businesses closing enterprise clients",
    feeNote: "Scoped by agreement complexity",
  },
  "whatsapp-business": {
    name: "Customer Messaging & Support Channels",
    description:
      "Official messaging API onboarding, branded support templates, and automated routing across customer touchpoints.",
    who: "Teams delivering responsive client onboarding and support",
    feeNote: "Channel verification & integration scoped upfront",
  },
  "payment-gateway": {
    name: "Global Payment Gateway Integration",
    description:
      "Checkout integration with international and regional processors, webhook verification, and automated receipt triggers.",
    who: "Digital businesses collecting online payments worldwide",
    feeNote: "Scoped cleanly per stack and processor",
  },
};

export function toGlobalService<
  T extends {
    service_id: string;
    service_name: string;
    description_short: string;
    who_its_for?: string;
  }
>(service: T): {
  service_name: string;
  description_short: string;
  who_its_for: string;
} {
  const mapped = GLOBAL_SERVICE_MAP[service.service_id];
  if (mapped) {
    return {
      service_name: mapped.name,
      description_short: mapped.description,
      who_its_for: mapped.who,
    };
  }

  return {
    service_name: sanitizeTextGlobal(service.service_name),
    description_short: sanitizeTextGlobal(service.description_short),
    who_its_for: sanitizeTextGlobal(
      service.who_its_for || "Founders and modern teams worldwide"
    ),
  };
}

export function sanitizeTextGlobal(text: string): string {
  if (!text) return "";
  return text
    .replace(/\bPrivate Limited Company Registration\b/gi, "Business Entity Formation")
    .replace(/\bPrivate Limited Company\b/gi, "Business Entity")
    .replace(/\bPvt\s*Ltd\b/gi, "Corporate Entity")
    .replace(/\bLLP Registration\b/gi, "Business Structure Selection")
    .replace(/\bLLP\b/g, "Limited Liability Entity")
    .replace(/\bOne Person Company \(OPC\) Registration\b/gi, "Solo Corporate Entity Setup")
    .replace(/\bOPC\b/g, "Solo Entity")
    .replace(/\bGST Registration\b/gi, "Tax Registration & Compliance")
    .replace(/\bGST\b/g, "Tax / VAT")
    .replace(/\bMSME\s*\/\s*Udyam Registration\b/gi, "Business Certification & Programs")
    .replace(/\bMSME\b|\bUdyam\b/gi, "Business Certification")
    .replace(/\bMCA\b/g, "Corporate Registry")
    .replace(/\bPAN\s*[–-]\s*TAN\b/gi, "Business Tax ID")
    .replace(/\bvia WhatsApp\b/gi, "via direct messaging")
    .replace(/\bWhatsApp\b/gi, "messaging")
    .replace(/\b(?:in|across)\s+India\b/gi, "globally")
    .replace(/\bIndian founders(?:\s+and\s+SMBs)?\b/gi, "global founders and growing teams")
    .replace(/\bIndian\s+/gi, "")
    .replace(/\bIndia\b/gi, "your jurisdiction")
    .replace(/₹[\d,.]+\s*(?:lakh|crore)s?/gi, "applicable regional threshold")
    .replace(/\b\d+(?:\.\d+)?\s*(?:lakh|crore)s?\b/gi, "applicable threshold")
    .replace(/₹[\d,.]+L\b/gi, "applicable threshold")
    .replace(/₹[\d,]+/g, "Scoped Quote")
    .replace(/\ba rupee\b/gi, "anything")
    .replace(/\s*—\s*/g, ", ")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export interface GlobalTestimonial {
  id: string;
  client_name: string;
  business_type: string;
  quote: string;
  service_used: string;
  rating: number;
}

const GLOBAL_TESTIMONIAL_REPLACEMENTS: Record<
  string,
  { quote: string; service_used: string }
> = {
  "Priya Sharma": {
    quote:
      "Setupr handled our entire incorporation, domain setup, and payment checkout in two weeks so we could invoice clients immediately.",
    service_used: "Company Setup & Checkout",
  },
  "Rahul Mehta": {
    quote:
      "As a first-time founder, legal formation felt overwhelming. Setupr coordinated every filing, connected our client onboarding flow, and kept us updated at every stage.",
    service_used: "Business Entity Formation",
  },
  "Ananya Gupta": {
    quote:
      "Fast, clear pricing, and dependable delivery. Our registration package, website launch, and client notifications went live within days.",
    service_used: "Web & Business Setup",
  },
};

export function sanitizeTestimonial(item: GlobalTestimonial): GlobalTestimonial {
  const override = GLOBAL_TESTIMONIAL_REPLACEMENTS[item.client_name];
  const hasRegionalService = /\b(gst|llp|pvt|ltd|opc|msme|india)\b/i.test(
    item.service_used || ""
  );
  if (
    override &&
    (hasLegacyRegionalCopy(item.quote) ||
      hasLegacyRegionalCopy(item.service_used) ||
      hasRegionalService)
  ) {
    return {
      ...item,
      quote: hasLegacyRegionalCopy(item.quote)
        ? override.quote
        : sanitizeTextGlobal(item.quote),
      service_used: override.service_used,
    };
  }

  return {
    ...item,
    quote: sanitizeTextGlobal(item.quote),
    service_used: sanitizeTextGlobal(item.service_used),
  };
}
