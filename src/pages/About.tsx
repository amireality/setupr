import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGridBackground } from "@/components/ui/animated-grid-background";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Target, Heart, Zap, Shield, Users, Clock, MapPin, Building, ArrowRight } from "lucide-react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { SectionHeader } from "@/components/ui/section-header";
import { LinkedInBadge } from "@/components/LinkedInBadge";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const defaultValues = [
  { icon: Target, title: "Clarity First", description: "No jargon, no confusion. We explain everything in plain language so you always know what's happening." },
  { icon: Heart, title: "Founder-Focused", description: "We've been in your shoes. Every decision we make is designed to save you time and stress." },
  { icon: Zap, title: "Speed Matters", description: "Fast turnaround without cutting corners. Your business shouldn't wait for paperwork." },
  { icon: Shield, title: "Trust & Transparency", description: "Upfront pricing, no hidden fees. What you see is what you pay." },
];

const defaultStats = [
  { value: "500+", label: "Businesses Launched" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "48hrs", label: "Avg. Turnaround" },
  { value: "24/7", label: "Support Available" },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://setupr.com/" },
    { "@type": "ListItem", "position": 2, "name": "About", "item": "https://setupr.com/about" }
  ]
};

const About = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("about");
  const getSetting = (key: string, fallback: string) =>
    resolveGlobalSetting(settings.find((s) => s.key === key)?.value, fallback);

  const stats = defaultStats.map((defaultStat, index) => {
    const statNum = index + 1;
    return {
      value: getSetting(`about_stat_${statNum}_value`, defaultStat.value),
      label: getSetting(`about_stat_${statNum}_label`, defaultStat.label),
    };
  });

  const heroTitle = getSetting("about_hero_title", "We help freelancers and startups become legitimate businesses");
  const heroSubtitle = getSetting("about_hero_subtitle", "Setupr is a global business setup platform that helps professionals register their companies, build digital presence, integrate custom AI setups (Agents, Chatbots & Tools), and stay compliant globally without multiple vendors.");
  const missionTitle = getSetting("about_mission_title", "Built for freelancers, consultants & startups");
  const missionContent = getSetting("about_mission_content", "Setupr exists because talented professionals shouldn't struggle with bureaucracy. We help people who ask: \"How do I register a company?\", \"What compliance do I need?\", \"How do I look credible to clients?\"");
  const founderName = getSetting("about_founder_name", "Amir Khan");
  const founderTitle = getSetting("about_founder_title", "Founder, Setupr");
  const founderBio = getSetting("about_founder_bio", "Amir Khan is the founder of Setupr, a platform focused on simplifying business setup, compliance, and digital presence for freelancers, startups, and small teams globally. He works on building systems and resources to help early founders start with clarity.");
  const founderInitials = founderName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#252A30] relative selection:bg-[#E96900]/20 selection:text-[#252A30]">
      <Helmet>
        <title>About Setupr | Global Business &amp; Technology Platform</title>
        <meta name="description" content="Setupr is a global business and technology platform founded by Amir Khan. We build software tools (Setupr Lab), bespoke web engineering, and turnkey business setup worldwide." />
        <link rel="canonical" href="https://setupr.com/about" />
        <meta property="og:title" content="About Setupr | Global Business &amp; Technology Platform" />
        <meta property="og:description" content="Setupr is a global business and technology platform founded by Amir Khan. We help founders establish, operate, and scale globally." />
        <meta property="og:url" content="https://setupr.com/about" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@graph": [
                ${JSON.stringify(breadcrumbSchema)},
                {
                  "@type": "WebPage",
                  "@id": "https://setupr.com/about/#webpage",
                  "url": "https://setupr.com/about",
                  "name": "About Setupr | The Technology Ecosystem for Modern Founders",
                  "description": "Setupr is a technology ecosystem founded by Amir Khan. We build open-source AI tools (Setupr Lab), custom web applications, integrations, and turnkey business setups for global founders.",
                  "isPartOf": { "@id": "https://setupr.com/#website" }
                }
              ]
            }
          `}
        </script>
      </Helmet>
      
      <Navbar />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-28 md:pt-36 pb-16 md:pb-20 overflow-hidden relative bg-[#F7F3EA]">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block px-3.5 py-1 rounded-full bg-[#E9DDC9] border border-[#252A30] text-xs font-semibold text-[#252A30] mb-5"
              >
                About Setupr
              </motion.span>
              
              <motion.h1 
                className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#252A30] mb-6 leading-[1.08] tracking-tight"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {heroTitle.includes("become") ? (
                  <>
                    {heroTitle.split("become")[0]}
                    <span className="text-[#E96900]">become</span>
                    {heroTitle.split("become")[1]}
                  </>
                ) : (
                  heroTitle
                )}
              </motion.h1>
              
              <motion.p 
                className="text-[#252A30]/75 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              >
                {heroSubtitle}
              </motion.p>
            </div>
          </div>
        </section>

        {/* Entity & Stats Grid */}
        <section className="pb-20">
          <div className="container px-4 md:px-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={{
                visible: { transition: { staggerChildren: 0.08 } },
                hidden: {}
              }}
            >
              {/* Primary Entity Box */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                }}
                className="md:col-span-7 lg:col-span-8 bg-[#FFFFFF] rounded-3xl p-8 md:p-12 border-2 border-[#252A30]"
              >
                <div className="flex flex-col h-full justify-between gap-10">
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-[#252A30] mb-4">The Setupr Platform</h2>
                    <p className="text-[#252A30]/75 text-lg max-w-md">
                      A unified operating platform handling engineering, workflow automation, and foundational compliance for founders worldwide.
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-[#252A30]/15">
                    <div className="flex flex-col gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#A9CDE0] border border-[#252A30] flex items-center justify-center">
                        <Building className="w-5 h-5 stroke-[2] text-[#252A30]" />
                      </div>
                      <p className="text-xs text-[#252A30]/65 font-medium">Platform</p>
                      <p className="text-base font-semibold text-[#252A30]">Setupr</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#C9BCEB] border border-[#252A30] flex items-center justify-center">
                        <Users className="w-5 h-5 stroke-[2] text-[#252A30]" />
                      </div>
                      <p className="text-xs text-[#252A30]/65 font-medium">Founder</p>
                      <Link to="/team/amir-khan" className="text-base font-semibold text-[#B84E00] hover:underline underline-offset-4">
                        {founderName}
                      </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#B8C8A8] border border-[#252A30] flex items-center justify-center">
                        <MapPin className="w-5 h-5 stroke-[2] text-[#252A30]" />
                      </div>
                      <p className="text-xs text-[#252A30]/65 font-medium">Coverage</p>
                      <p className="text-base font-semibold text-[#252A30]">Global</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <div className="md:col-span-5 lg:col-span-4 grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => {
                  const swatches = ["bg-[#B8C8A8]", "bg-[#A9CDE0]", "bg-[#C9BCEB]", "bg-[#E9DDC9]"];
                  return (
                    <motion.div
                      key={stat.label}
                      variants={{
                        hidden: { opacity: 0, scale: 0.94 },
                        visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: "easeOut" } }
                      }}
                      className={`${swatches[idx % swatches.length]} rounded-3xl p-6 flex flex-col justify-center text-center border-2 border-[#252A30]`}
                    >
                      <div className="font-display text-3xl md:text-4xl font-bold text-[#252A30] mb-2">
                        {stat.value}
                      </div>
                      <div className="text-xs md:text-sm text-[#252A30]/80 font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 md:py-24 bg-[#F4F3EE] border-y-2 border-[#0D0D0D]">
          <div className="container px-4 md:px-6">
            <SectionHeader 
              icon={<Target />}
              badge="Who We Help"
              title={
                missionTitle.includes("freelancers") ? (
                  <>Built for <span className="text-[#E96900]">freelancers, consultants &amp; startups</span></>
                ) : missionTitle
              }
              subtitle="We simplify business infrastructure and digital operations so you can focus on building your vision."
              alignment="center"
              className="max-w-4xl mx-auto"
            />
            
            <div className="max-w-5xl mx-auto mt-12">
              <div className="grid md:grid-cols-12 gap-6 items-stretch">
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  className="md:col-span-7 bg-[#FFFFFF] rounded-3xl p-8 md:p-10 border-2 border-[#252A30]"
                >
                  <p className="text-[#252A30] text-lg leading-relaxed mb-6 font-medium">
                    {missionContent}
                  </p>
                  <div className="space-y-6 text-[#252A30]/75">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#E96900] flex items-center justify-center flex-shrink-0 mt-1">
                        <ArrowRight className="w-4 h-4 text-[#171B20]" />
                      </div>
                      <p>
                        <strong className="text-[#252A30] font-semibold block mb-1">What we provide:</strong>
                        Setupr Lab open-source software &amp; MCP servers (Blew), bespoke web engineering, payment &amp; messaging integrations, workflow automations, and global company formation.
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#B8C8A8] border border-[#252A30] flex items-center justify-center flex-shrink-0 mt-1">
                        <ArrowRight className="w-4 h-4 text-[#252A30]" />
                      </div>
                      <p>
                        <strong className="text-[#252A30] font-semibold block mb-1">The outcome:</strong>
                        A properly structured business with reliable digital systems, ready to onboard customers globally and scale with confidence.
                      </p>
                    </div>
                  </div>
                </motion.div>
                
                <div className="md:col-span-5">
                  <div className="h-full min-h-[320px] bg-[#222C2E] border-2 border-[#0D0D0D] overflow-hidden relative flex flex-col justify-end p-6 shadow-[4px_4px_0_#0D0D0D]">
                    <img
                      src="/images/editorial/about-studio-architecture.jpg"
                      alt="Sunlit modernist coffered concrete architectural ceiling and skylight"
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-[#0D0D0D]/20 to-transparent" />
                    <div className="relative z-10 bg-[#FFFFFF] p-5 border-2 border-[#0D0D0D] text-center">
                      <p className="font-display text-xl font-bold text-[#0D0D0D] mb-0.5">
                        Built by builders
                      </p>
                      <p className="font-mono uppercase tracking-wider text-[#4A4A48] font-semibold text-[11px]">
                        for founders worldwide
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-20 md:py-24 bg-[#F7F3EA]">
          <div className="container px-4 md:px-6">
            <SectionHeader 
              icon={<Users />}
              badge="Leadership"
              title="The person behind Setupr"
              subtitle="Meet the founder dedicated to simplifying modern business and technology infrastructure."
              alignment="center"
              className="max-w-4xl mx-auto"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-5xl mx-auto mt-14"
            >
              <div className="bg-[#FFFFFF] rounded-3xl p-8 md:p-12 lg:p-14 border-2 border-[#252A30]">
                <div className="grid lg:grid-cols-12 gap-10 items-center">
                  {/* Left: Founder Info & Avatar */}
                  <div className="lg:col-span-7 flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
                    <div className="relative flex-shrink-0">
                      <div className="w-32 h-32 md:w-40 md:h-40 bg-[#F7C600] flex items-center justify-center border-2 border-[#0D0D0D] shadow-[4px_4px_0_#0D0D0D]">
                        <span className="text-5xl md:text-6xl font-display font-bold text-[#0D0D0D] tracking-tight">
                          {founderInitials}
                        </span>
                      </div>
                      <div className="absolute -bottom-3 -right-3 w-11 h-11 bg-[#E96900] border-2 border-[#0D0D0D] flex items-center justify-center">
                        <Shield className="w-5 h-5 text-[#0D0D0D]" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-3xl md:text-4xl font-display font-bold text-[#252A30] mb-2">
                        {founderName}
                      </h3>
                      <p className="text-[#B84E00] font-semibold tracking-wide uppercase text-xs mb-5 flex items-center justify-center md:justify-start gap-2">
                        <span className="w-8 h-[2px] bg-[#E96900] rounded-full" />
                        {founderTitle}
                      </p>
                      <p className="text-[#252A30]/75 text-base md:text-lg leading-relaxed mb-6">
                        {founderBio}
                      </p>
                      
                      <div className="bg-[#F7F3EA] rounded-2xl p-6 border border-[#252A30]/20 mb-8">
                        <p className="text-[#252A30] italic font-medium leading-relaxed">
                          &ldquo;Our mission is to simplify the early founder journey so that talented people can focus on their craft, not paperwork.&rdquo;
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                        <Button asChild size="lg" variant="hero">
                          <Link to="/team/amir-khan">Read Articles</Link>
                        </Button>
                        <Button variant="outline" size="lg" asChild>
                          <Link to="/team">Meet Our Team</Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Right: LinkedIn Profile Badge Widget */}
                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div className="w-full max-w-[320px] rounded-2xl p-2 border-2 border-[#252A30] bg-[#E9DDC9]">
                      <div className="bg-[#FFFFFF] rounded-xl p-4 overflow-hidden min-h-[340px] flex items-center justify-center border border-[#252A30]/15">
                        <LinkedInBadge 
                          vanity="amireality" 
                          name={founderName} 
                          url="https://linkedin.com/in/amireality" 
                          size="large"
                          theme="light"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 md:py-24 bg-[#F7F3EA]">
          <div className="container px-4 md:px-6">
            <SectionHeader 
              icon={<Heart />}
              badge="Our Values"
              title="What we stand for"
              subtitle="The core principles that guide every engagement and product."
              alignment="center"
              className="max-w-4xl mx-auto mb-14"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {defaultValues.map((defaultVal, index) => {
                const num = index + 1;
                const title = getSetting(`about_value_${num}_title`, defaultVal.title);
                const description = getSetting(`about_value_${num}_desc`, defaultVal.description);
                const cardBgs = ["bg-[#FFFFFF]", "bg-[#B8C8A8]", "bg-[#A9CDE0]", "bg-[#C9BCEB]"];
                return (
                  <motion.div
                    key={title}
                    className={`${cardBgs[index % cardBgs.length]} rounded-3xl p-7 border-2 border-[#252A30]`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] border border-[#252A30] flex items-center justify-center mb-5">
                      <defaultVal.icon className="w-6 h-6 text-[#E96900]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#252A30] mb-3">{title}</h3>
                    <p className="text-[#252A30]/80 leading-relaxed text-sm">{description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-24 bg-[#C86B4A] border-t-2 border-[#252A30]">
          <div className="container px-4 md:px-6">
            <motion.div
              className="max-w-3xl mx-auto text-center bg-[#FFFFFF] rounded-3xl p-10 md:p-14 border-2 border-[#252A30]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#252A30] mb-4">
                Ready to make it official?
              </h2>
              <p className="text-base md:text-lg text-[#252A30]/75 mb-8 max-w-xl mx-auto">
                Join founders worldwide launching their businesses and digital platforms with clarity and zero hidden overhead.
              </p>
              
              <Button asChild size="lg" variant="hero" className="group">
                <Link to="/intake">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
