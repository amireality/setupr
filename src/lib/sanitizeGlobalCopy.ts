/**
 * Detects legacy region-locked or hype-filled strings from cached database
 * settings so the UI stays globally applicable and consistent.
 */
const LEGACY_INDIA_REGEX =
  /\b(india|indian|gst|gstin|msme|udyam|mca|roc|din|pan|tan|aadhaar|aadhar|spice\+|bangalore|mumbai|delhi|hyderabad|lakh|crore)\b|₹/i;

export function hasLegacyRegionalCopy(value?: string | null): boolean {
  if (!value) return false;
  return LEGACY_INDIA_REGEX.test(value);
}

/**
 * Resolves a site_setting string, preferring the global fallback when the
 * database holds legacy regional overrides or uncleaned hype.
 */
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

export interface GlobalTestimonial {
  id: string;
  client_name: string;
  business_type: string;
  quote: string;
  service_used: string;
  rating: number;
}

const GLOBAL_TESTIMONIAL_REPLACEMENTS: Record<string, { quote: string; service_used: string }> = {
  "Priya Sharma": {
    quote:
      "Setupr handled our entire incorporation, domain setup, and payment checkout in two weeks so we could invoice clients immediately",
    service_used: "Company Setup & Checkout",
  },
  "Rahul Mehta": {
    quote:
      "As a first-time founder, legal formation felt overwhelming. Setupr coordinated every filing, connected our WhatsApp onboarding flow, and kept us updated at every stage",
    service_used: "Entity Formation",
  },
  "Ananya Gupta": {
    quote:
      "Fast, clear pricing, and dependable delivery. Our registration package, website launch, and client notifications went live within days",
    service_used: "Web & Business Setup",
  },
};

export function sanitizeTestimonial(item: GlobalTestimonial): GlobalTestimonial {
  const override = GLOBAL_TESTIMONIAL_REPLACEMENTS[item.client_name];
  const hasRegionalService = /\b(gst|llp|pvt|ltd|opc|msme|india)\b/i.test(item.service_used || "");
  if (override && (hasLegacyRegionalCopy(item.quote) || hasLegacyRegionalCopy(item.service_used) || hasRegionalService)) {
    return {
      ...item,
      quote: hasLegacyRegionalCopy(item.quote) ? override.quote : resolveGlobalSetting(item.quote, override.quote),
      service_used: override.service_used,
    };
  }

  return {
    ...item,
    quote: resolveGlobalSetting(item.quote, item.quote),
    service_used: resolveGlobalSetting(item.service_used, item.service_used),
  };
}
