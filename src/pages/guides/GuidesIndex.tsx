import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGridBackground } from "@/components/ui/animated-grid-background";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";

import { sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

const GUIDE_VISUALS = [
  {
    src: "/images/editorial/art-orange-silhouettes.jpg",
    alt: "High-contrast black furniture silhouettes on vivid Setupr orange backdrop",
  },
  {
    src: "/images/editorial/art-bauhaus-matrix.jpg",
    alt: "Swiss Bauhaus halftone dot and cross pattern composition",
  },
  {
    src: "/images/editorial/art-circuit-network.jpg",
    alt: "Architectural routing lines and multicolor square node matrix",
  },
  {
    src: "/images/editorial/art-perspective-grid.jpg",
    alt: "Deep architectural perspective grid corridor",
  },
];

const defaultGuides = [
  { icon: "FileText", title: "Complete Guide to Starting a Business", description: "A step-by-step guide covering business entity formation, compliance, and digital presence for freelancers, startups, and growing teams globally.", link: "/guides/starting-a-business", readTime: "15 min read" },
  { icon: "Building2", title: "Business Structures Explained: Sole Prop vs LLC vs Corporation", description: "Understand the differences between business structures to choose the right foundation for your stage.", link: "/guides/business-types", readTime: "10 min read" },
  { icon: "Shield", title: "Compliance Checklist for New Businesses", description: "What to prioritize after formation: corporate filings, tax compliance, and ongoing governance.", link: "/blog/compliance-checklist-after-company-registration", readTime: "8 min read" },
  { icon: "Globe", title: "Digital Presence Checklist for Startups", description: "Essential steps to establish online credibility: domain, email, web platform, and more.", link: "/blog", readTime: "6 min read" },
];

const GuidesIndex = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("guides");

  const getSetting = (key: string, fallback: string) =>
    settings.find((s) => s.key === key)?.value || fallback;

  const pageTitle = sanitizeTextGlobal(getSetting("guides_page_title", "Practical Guides for Early-Stage Founders"));
  const pageSubtitle = sanitizeTextGlobal(getSetting("guides_page_subtitle", "Comprehensive, educational resources on business formation, compliance, and digital infrastructure. Written for freelancers, consultants, and founders worldwide."));
  const ctaTitle = sanitizeTextGlobal(getSetting("guides_cta_title", "Need hands-on help?"));
  const ctaDesc = sanitizeTextGlobal(getSetting("guides_cta_desc", "These guides give you the knowledge. Setupr gives you the execution — handling setup, digital systems, and ongoing operations so you can focus on your work."));

  const guides = (() => {
    try {
      const raw = getSetting("guides_cards", "");
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((g: any) => ({
          ...g,
          title: sanitizeTextGlobal(g.title),
          description: sanitizeTextGlobal(g.description),
          link: g.link === "/guides/starting-business-india" ? "/guides/starting-a-business" : g.link,
        }));
      }
    } catch {}
    return defaultGuides;
  })();

  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>Business Guides for Startups & Freelancers | Setupr</title>
        <meta name="description" content="Practical guides on business registration, compliance, and digital presence for freelancers, startups, and small businesses." />
        <link rel="canonical" href="https://setupr.com/guides" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://setupr.com/guides/#webpage",
              "url": "https://setupr.com/guides",
              "name": "Business Guides for Startups & Freelancers | Setupr",
              "description": "Practical guides on business registration, compliance, and digital presence for freelancers, startups, and small businesses.",
              "isPartOf": { "@id": "https://setupr.com/#website" }
            }
          `}
        </script>
      </Helmet>
      
      <AnimatedGridBackground />
      <Navbar />
      
      <main className="pt-32 md:pt-36 pb-16 relative z-10">
        <div className="container px-4 md:px-6 max-w-4xl">
          <motion.div initial={false} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
              <BookOpen className="w-3.5 h-3.5" />
              CORNERSTONE GUIDES
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
              {pageTitle.includes("Early-Stage Founders") ? (
                <>Practical Guides for <span className="gradient-text">Early-Stage Founders</span></>
              ) : pageTitle}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{pageSubtitle}</p>
          </motion.div>

          <div className="space-y-6">
            {guides.map((guide: any, index: number) => {
              const visual = GUIDE_VISUALS[index % GUIDE_VISUALS.length];
              return (
                <div key={index}>
                  <Link to={guide.link} className="group block bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 border-2 border-[#252A30]/20 hover:border-[#0D0D0D] hover:shadow-[4px_4px_0_#0D0D0D] transition-all duration-200">
                    <div className="flex flex-col sm:flex-row items-start gap-5">
                      <div className="w-full sm:w-28 aspect-[4/3] sm:aspect-square border-2 border-[#0D0D0D] overflow-hidden flex-shrink-0 bg-[#F4F3EE]">
                        <img
                          src={visual.src}
                          alt={visual.alt}
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-2">{guide.title}</h2>
                        <p className="text-muted-foreground mb-3">{guide.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground/60">{guide.readTime}</span>
                          <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                            Read guide <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-[#FFFFFF] rounded-2xl p-8 border-2 border-[#252A30]">
              <h2 className="text-2xl font-bold font-display mb-4">{ctaTitle}</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">{ctaDesc}</p>
              <Link to="/services" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                Explore our services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default GuidesIndex;
