import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const FinalCTA = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const ctaTitle = resolveGlobalSetting(
    getRawSetting("homepage_final_cta_title"),
    "Ready to get your business built and live?"
  );
  const ctaSubtitle = resolveGlobalSetting(
    getRawSetting("homepage_final_cta_subtitle"),
    "Registration, websites, payment integrations, and workflow automations from one accountable team."
  );
  const ctaButtonText = resolveGlobalSetting(
    getRawSetting("homepage_cta_primary"),
    "Start a project"
  );

  return (
    <section className="py-16 md:py-20 bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto rounded-2xl border border-[rgba(239,233,222,0.1)] bg-[#1c1a18] p-8 md:p-12 text-center">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-medium text-[#efe9de] mb-3 tracking-[-0.02em] text-balance">
            {ctaTitle}
          </h2>
          <p className="text-sm md:text-base text-[#aaa398] mb-7 leading-relaxed max-w-xl mx-auto text-balance">
            {ctaSubtitle}
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/intake" className="inline-flex items-center gap-2">
              <span>{ctaButtonText}</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75]" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
