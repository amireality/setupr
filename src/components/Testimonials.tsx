import { useRef } from "react";
import { Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useTestimonials } from "@/hooks/useTestimonials";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "./ui/section-header";
import { GlobalTestimonial, resolveGlobalSetting, sanitizeTestimonial } from "@/lib/sanitizeGlobalCopy";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FALLBACK_TESTIMONIALS: GlobalTestimonial[] = [
  {
    id: "f1",
    client_name: "Priya Sharma",
    business_type: "SaaS Studio Founder",
    service_used: "Company Setup & Checkout",
    quote:
      "Setupr handled our entire incorporation, domain setup, and payment checkout in two weeks so we could invoice clients immediately.",
    rating: 5,
  },
  {
    id: "f2",
    client_name: "Rahul Mehta",
    business_type: "Hardware Systems Lead",
    service_used: "Business Entity Formation",
    quote:
      "Legal formation felt overwhelming at the start. Setupr coordinated every filing, connected our client onboarding flow, and kept us updated at every milestone.",
    rating: 5,
  },
  {
    id: "f3",
    client_name: "Ananya Gupta",
    business_type: "Digital Consultancy Director",
    service_used: "Web & Business Setup",
    quote:
      "Fast turnaround, clear pricing, and dependable engineering. Our web platform, entity package, and client notifications went live ahead of schedule.",
    rating: 5,
  },
];

export const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { data: dbTestimonials = [] } = useTestimonials(true);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const sectionTitle = resolveGlobalSetting(
    getRawSetting("homepage_testimonials_title"),
    "Trusted by founders who ship."
  );

  const sectionSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_testimonials_subtitle"),
    "Real operators using Setupr to launch software systems, automated workflows, and formal entities without operational drag."
  );

  const items: GlobalTestimonial[] = (
    dbTestimonials.length > 0 ? dbTestimonials : FALLBACK_TESTIMONIALS
  )
    .slice(0, 3)
    .map((item) => sanitizeTestimonial(item));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".testimonial-poster-card", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".testimonials-poster-grid",
            start: "top 82%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [items.length] }
  );

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-[#F4F3EE] border-b-2 border-[#0D0D0D] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeader
          badge="Founder Stories"
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />

        <div className="testimonials-poster-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="testimonial-poster-card border-2 border-[#0D0D0D] bg-[#FFFFFF] flex flex-col justify-between shadow-[4px_4px_0_#0D0D0D]"
            >
              <div>
                <div className="px-5 py-3 border-b-2 border-[#0D0D0D] bg-[#F7C600]/25 flex items-center justify-between">
                  <span className="inline-block border border-[#0D0D0D] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#0D0D0D]">
                    {item.service_used}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating || 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#E96900] text-[#0D0D0D]"
                      />
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <blockquote className="text-sm sm:text-base text-[#0D0D0D] leading-relaxed font-medium">
                    "{item.quote}"
                  </blockquote>
                </div>
              </div>

              <div className="px-6 py-4 border-t-2 border-[#0D0D0D] bg-[#F4F3EE]">
                <div className="font-display font-bold text-base text-[#0D0D0D]">
                  {item.client_name}
                </div>
                <div className="text-xs font-medium text-[#4A4A48] mt-0.5">
                  {item.business_type}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
