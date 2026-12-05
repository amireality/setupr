import { Quote } from "lucide-react";
import { useTestimonials } from "@/hooks/useTestimonials";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { resolveGlobalSetting, sanitizeTestimonial } from "@/lib/sanitizeGlobalCopy";

const Testimonials = () => {
  const { data: testimonials, isLoading } = useTestimonials(true);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const title = resolveGlobalSetting(
    getRawSetting("homepage_testimonials_title"),
    "Trusted by founders"
  );
  const subtitle = resolveGlobalSetting(
    getRawSetting("homepage_testimonials_subtitle"),
    "Feedback from founders launching companies, websites, and automations with Setupr."
  );

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
        <div className="container px-4 md:px-6 text-center text-sm text-[#958e83]">
          Loading testimonials...
        </div>
      </section>
    );
  }

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const cleanTestimonials = testimonials.map(sanitizeTestimonial);

  return (
    <section className="py-16 md:py-24 relative bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6">
        <SectionHeader
          badge="Founder stories"
          title={title}
          subtitle={subtitle}
          alignment="center"
        />

        {/* Balanced 3-column grid with full, unclipped quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {cleanTestimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="rounded-2xl p-6 bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Quote className="w-4 h-4 stroke-[1.5] text-[#f08243]" />
                  <span className="text-[11px] font-mono text-[#aaa398]">
                    {testimonial.service_used}
                  </span>
                </div>
                <p className="text-sm text-[#efe9de] leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(239,233,222,0.08)] flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#262421] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#efe9de] text-xs font-medium shrink-0">
                  {testimonial.client_name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-[#efe9de] text-sm leading-snug">
                    {testimonial.client_name}
                  </p>
                  <p className="text-xs text-[#958e83] leading-snug mt-0.5">
                    {testimonial.business_type}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
