import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGridBackground } from "@/components/ui/animated-grid-background";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Bot, 
  Terminal, 
  Share2, 
  ExternalLink, 
  CheckCircle2, 
  Chrome, 
  ArrowRight, 
  Copy, 
  Check, 
  Cpu, 
  Layers, 
  Code2, 
  Globe, 
  ShieldCheck, 
  Workflow, 
  Zap,
  Boxes
} from "lucide-react";
import { useSeoSettings } from "@/hooks/useSeoSettings";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://setupr.com/" },
    { "@type": "ListItem", "position": 2, "name": "Setupr Lab", "item": "https://setupr.com/lab" }
  ]
};

const blewSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Blew by Setupr",
  "operatingSystem": "All (Claude Desktop, Cursor, Antigravity, Chrome)",
  "applicationCategory": "DeveloperApplication",
  "description": "Zero-dashboard social media autopilot for AI agents. Model Context Protocol (MCP) server and browser extension enabling direct publishing to X (Twitter) and LinkedIn from AI chat interfaces.",
  "url": "https://github.com/amireality/blew-by-setupr",
  "publisher": {
    "@type": "Organization",
    "name": "Setupr",
    "url": "https://setupr.com"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
};

const Lab = () => {
  const { data: seo } = useSeoSettings("lab");
  const [copiedCode, setCopiedCode] = useState(false);

  const mcpConfigCode = `{
  "mcpServers": {
    "blew-by-setupr": {
      "command": "npx",
      "args": ["-y", "@setupr/blew"]
    }
  }
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(mcpConfigCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/20 selection:text-primary">
      <Helmet>
        <title>{seo?.title || "Setupr Lab | Open-Source AI Tools, MCP Servers & Extensions"}</title>
        <meta 
          name="description" 
          content={seo?.description || "Explore Setupr Lab: creator of Blew by Setupr (social media autopilot for AI agents), Model Context Protocol (MCP) servers, and developer toolkits."} 
        />
        <link rel="canonical" href="https://setupr.com/lab" />
        <meta property="og:title" content={seo?.ogTitle || seo?.title || "Setupr Lab | Autonomous AI Tools & Developer Products"} />
        <meta property="og:description" content={seo?.ogDescription || seo?.description || "Engineering open-source AI tools, MCP servers, and autonomous browser extensions for founders."} />
        <meta property="og:url" content="https://setupr.com/lab" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(blewSoftwareSchema)}
        </script>
      </Helmet>

      <AnimatedGridBackground className="opacity-20" />
      
      <Navbar />

      <main className="relative z-10 pt-24 md:pt-32 pb-24">
        {/* Hero Section */}
        <div className="container px-4 md:px-6 mb-20 md:mb-24">
          <div className="max-w-3xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-medium text-[#f08243] mb-4"
            >
              Setupr Lab · Product &amp; R&amp;D Hub
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#efe9de] leading-[1.1] mb-6 text-balance"
            >
              Where AI Agents &amp; Modern Software Are <span className="text-[#f08243]">Engineered</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
            >
              Setupr is an ecosystem. Beyond our bespoke digital solutions, <strong className="text-foreground font-semibold">Setupr Lab</strong> builds open-source developer infrastructure, autonomous AI tools, Model Context Protocol (MCP) servers, and browser extensions for modern founders.
            </motion.p>

            {/* Quick Stats/Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-muted-foreground"
            >
              <span className="px-3 py-1.5 rounded-lg bg-card/60 border border-border/60 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-primary" /> Open Source First
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-card/60 border border-border/60 flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-primary" /> MCP Native
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-card/60 border border-border/60 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-primary" /> Zero Dashboard Overhead
              </span>
            </motion.div>
          </div>
        </div>

        {/* Flagship Product: Blew by Setupr */}
        <section className="container px-4 md:px-6 mb-24 md:mb-28">
          <div className="max-w-5xl mx-auto">
            <div className="relative rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] p-6 sm:p-8 md:p-12 overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-xs font-medium text-[#f08243]">
                    Flagship Product
                  </p>

                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#efe9de]">
                    Blew by Setupr
                  </h2>

                  <p className="text-lg font-medium text-[#efe9de]/90 leading-snug">
                    The zero-dashboard social media autopilot for AI agents &amp; founders.
                  </p>

                  <p className="text-sm md:text-base text-[#aaa398] leading-relaxed">
                    Skip clunky schedulers, rotated API tokens, and extra dashboards. <strong className="text-[#efe9de] font-medium">Blew</strong> lets AI agents in Cursor, Claude Desktop, Antigravity, or ChatGPT publish and syndicate posts directly to <strong className="text-[#efe9de] font-medium">X (Twitter)</strong> and <strong className="text-[#efe9de] font-medium">LinkedIn</strong> via your authenticated browser session.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="flex items-start gap-2 text-sm text-[#efe9de]/90">
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#f08243] shrink-0 mt-0.5" />
                      <span>Model Context Protocol (MCP) native</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#efe9de]/90">
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#f08243] shrink-0 mt-0.5" />
                      <span>Zero SaaS dashboards to log into</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#efe9de]/90">
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#f08243] shrink-0 mt-0.5" />
                      <span>Multi-platform: X &amp; LinkedIn</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#efe9de]/90">
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#f08243] shrink-0 mt-0.5" />
                      <span>Free &amp; open-source on GitHub</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4">
                    <Button variant="hero" size="lg" asChild>
                      <a
                        href="https://github.com/amireality/blew-by-setupr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View on GitHub
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link to="/contact" className="inline-flex items-center gap-2">
                        Request Enterprise Setup
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-[rgba(239,233,222,0.08)] bg-[#12110f] p-5 font-mono text-xs relative">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(239,233,222,0.08)] mb-4">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#f08243]" />
                        <span className="text-[11px] text-[#958e83]">claude_desktop_config.json</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="text-[#958e83] hover:text-[#efe9de] transition-colors px-1.5 py-1 rounded inline-flex items-center gap-1 text-[11px] font-sans"
                        title="Copy configuration"
                        aria-label={copiedCode ? "Copied configuration" : "Copy configuration"}
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#f08243]" />
                            <span className="text-[#f08243]">Copied</span>
                          </>
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <pre className="text-[#efe9de]/85 overflow-x-auto leading-relaxed text-[11px] mb-4">
                      <code>{mcpConfigCode}</code>
                    </pre>

                    <div className="pt-3 border-t border-[rgba(239,233,222,0.08)] text-[11px] space-y-1.5">
                      <div className="text-[#958e83]">MCP call trace</div>
                      <div className="text-[#efe9de] font-medium">
                        blew publish --x &quot;Launching Blew by Setupr&quot; --linkedin
                      </div>
                      <div className="text-[#f08243]">Published to X (@amireality)</div>
                      <div className="text-[#f08243]">Distributed to LinkedIn Post #8492</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Setupr Ecosystem: 3 Pillars */}
        <section className="container px-4 md:px-6 mb-24 md:mb-28">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs font-medium text-[#f08243] mb-3">
                Architecture &amp; divisions
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#efe9de] mb-4">
                The Setupr Technology Ecosystem
              </h2>
              <p className="text-[#aaa398] max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Setupr operates distinct engineering, delivery, and automation lines under one accountable team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:bg-[#22201d] hover:border-[rgba(239,233,222,0.16)] p-6 sm:p-8 flex flex-col justify-between transition-[border-color,background-color] duration-150">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#f08243] mb-5">
                    <Cpu className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <p className="text-xs font-mono text-[#958e83] mb-2">Division 01 · R&amp;D</p>
                  <h3 className="font-display text-xl font-medium text-[#efe9de] mb-2">
                    Setupr Lab
                  </h3>
                  <p className="text-sm text-[#aaa398] leading-relaxed mb-4">
                    Open-source software, Model Context Protocol (MCP) servers, browser extensions (Blew), and autonomous AI agent toolkits.
                  </p>
                </div>
                <div className="pt-4 border-t border-[rgba(239,233,222,0.08)] text-xs text-[#f08243] font-medium flex items-center gap-1">
                  Active Innovation Hub <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:bg-[#22201d] hover:border-[rgba(239,233,222,0.16)] p-6 sm:p-8 flex flex-col justify-between transition-[border-color,background-color] duration-150">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#f08243] mb-5">
                    <Layers className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <p className="text-xs font-mono text-[#958e83] mb-2">Division 02 · Solutions</p>
                  <h3 className="font-display text-xl font-medium text-[#efe9de] mb-2">
                    Setupr Services
                  </h3>
                  <p className="text-sm text-[#aaa398] leading-relaxed mb-4">
                    Bespoke web engineering, WhatsApp &amp; payment gateway integrations, custom CRM automations, and turnkey business formation.
                  </p>
                </div>
                <div className="pt-4 border-t border-[rgba(239,233,222,0.08)]">
                  <Link to="/services" className="text-xs text-[#aaa398] hover:text-[#f08243] transition-colors flex items-center gap-1">
                    Explore Services Catalog <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:bg-[#22201d] hover:border-[rgba(239,233,222,0.16)] p-6 sm:p-8 flex flex-col justify-between transition-[border-color,background-color] duration-150">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#f08243] mb-5">
                    <Workflow className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <p className="text-xs font-mono text-[#958e83] mb-2">Division 03 · Automations</p>
                  <h3 className="font-display text-xl font-medium text-[#efe9de] mb-2">
                    Setupr Automations
                  </h3>
                  <p className="text-sm text-[#aaa398] leading-relaxed mb-4">
                    Autonomous operations for modern scale. Custom WhatsApp bots, automated payment reconciliation, multi-app CRM sync, and AI assistants.
                  </p>
                </div>
                <div className="pt-4 border-t border-[rgba(239,233,222,0.08)]">
                  <Link to="/services" className="text-xs text-[#aaa398] hover:text-[#f08243] transition-colors flex items-center gap-1">
                    Explore Automations Catalog <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future Lab Initiatives */}
        <section className="container px-4 md:px-6 mb-20">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] p-8 md:p-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#f08243] mb-3">
                  What&apos;s next at Setupr Lab
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#efe9de] mb-4">
                  Building infrastructure for autonomous solo &amp; small-team companies.
                </h3>
                <p className="text-[#aaa398] text-sm sm:text-base leading-relaxed mb-6">
                  Setupr Lab builds open protocols, connectors, and browser tooling that bridge autonomous reasoning with real-world company execution.
                </p>
                
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="hero" asChild>
                    <a 
                      href="https://github.com/amireality" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Follow on GitHub
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/contact">Collaborate with Us</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Lab;
