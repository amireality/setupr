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
  FileCode2,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Cpu,
  Layers,
  Code2,
  Globe,
  Workflow,
} from "lucide-react";
import { useSeoSettings } from "@/hooks/useSeoSettings";
import { HairlineExploded, HairlineRelay } from "@/components/ui/hairline";
import { SetuprBlocks } from "@/components/ui/SetuprBlocks";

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
    <div className="min-h-screen bg-[#F7F3EA] text-[#252A30] relative selection:bg-[#E96900]/20 selection:text-[#252A30]">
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

      <Navbar />

      <main className="relative z-10 pt-24 md:pt-32 pb-20">
        {/* Hero Section */}
        <div className="container px-4 md:px-6 mb-16 md:mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E6EDF7] border-2 border-[#0D0D0D] font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-6">
              Setupr Lab · Product &amp; R&amp;D Hub
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#0D0D0D] leading-[1.06] mb-6 text-balance">
              Where AI Agents &amp; Modern Software Are{" "}
              <span className="poster-highlight mt-1">Engineered</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-[#4A4A48] leading-relaxed mb-8 max-w-2xl mx-auto">
              Setupr is a global technology platform. Alongside our digital delivery and business infrastructure,{" "}
              <strong className="text-[#0D0D0D] font-semibold">Setupr Lab</strong> builds open-source developer tools, Model Context Protocol (MCP) servers, and browser extensions for modern founders worldwide.
            </p>

            {/* Quick Stats/Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#0D0D0D]">
              <span className="px-3.5 py-2 bg-[#FFFFFF] border-2 border-[#0D0D0D] flex items-center gap-1.5 font-semibold shadow-[2px_2px_0_#0D0D0D]">
                <Code2 className="w-3.5 h-3.5 text-[#E96900]" /> Open Source First
              </span>
              <span className="px-3.5 py-2 bg-[#FFFFFF] border-2 border-[#0D0D0D] flex items-center gap-1.5 font-semibold shadow-[2px_2px_0_#0D0D0D]">
                <Bot className="w-3.5 h-3.5 text-[#E96900]" /> MCP Native
              </span>
              <span className="px-3.5 py-2 bg-[#FFFFFF] border-2 border-[#0D0D0D] flex items-center gap-1.5 font-semibold shadow-[2px_2px_0_#0D0D0D]">
                <Globe className="w-3.5 h-3.5 text-[#E96900]" /> Zero Dashboard Overhead
              </span>
            </div>
          </div>
        </div>

        {/* Flagship Product: Blew by Setupr */}
        <section className="container px-4 md:px-6 mb-20 md:mb-24">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl border-2 border-[#252A30] bg-[#FFFFFF] p-6 sm:p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C9BCEB] border border-[#252A30] text-xs font-semibold text-[#252A30]">
                    Flagship Product
                  </span>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#252A30]">
                    Blew by Setupr
                  </h2>

                  <p className="text-lg font-semibold text-[#252A30] leading-snug">
                    The zero-dashboard social media autopilot for AI agents &amp; founders.
                  </p>

                  <p className="text-sm md:text-base text-[#252A30]/75 leading-relaxed">
                    Skip clunky schedulers, rotated API tokens, and extra dashboards.{" "}
                    <strong className="text-[#252A30] font-semibold">Blew</strong> lets AI agents in Cursor, Claude Desktop, Antigravity, or ChatGPT publish and syndicate posts directly to{" "}
                    <strong className="text-[#252A30] font-semibold">X (Twitter)</strong> and{" "}
                    <strong className="text-[#252A30] font-semibold">LinkedIn</strong> via your authenticated browser session.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="flex items-start gap-2 text-sm text-[#252A30]">
                      <CheckCircle2 className="w-4 h-4 stroke-[2] text-[#E96900] shrink-0 mt-0.5" />
                      <span>Model Context Protocol (MCP) native</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#252A30]">
                      <CheckCircle2 className="w-4 h-4 stroke-[2] text-[#E96900] shrink-0 mt-0.5" />
                      <span>Zero SaaS dashboards to log into</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#252A30]">
                      <CheckCircle2 className="w-4 h-4 stroke-[2] text-[#E96900] shrink-0 mt-0.5" />
                      <span>Multi-platform: X &amp; LinkedIn</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-[#252A30]">
                      <CheckCircle2 className="w-4 h-4 stroke-[2] text-[#E96900] shrink-0 mt-0.5" />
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
                        Request Custom Integration
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border-2 border-[#252A30] bg-[#E9DDC9] p-5 font-mono text-xs relative">
                    <div className="flex items-center justify-between pb-3 border-b border-[#252A30]/20 mb-4">
                      <div className="flex items-center gap-2">
                        <FileCode2 className="w-4 h-4 stroke-[2] text-[#B84E00]" />
                        <span className="text-[11px] font-semibold text-[#252A30]">claude_desktop_config.json</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="text-[#252A30] hover:bg-[#FFFFFF]/80 transition-colors px-2 py-1 rounded-md border border-[#252A30]/20 bg-[#FFFFFF] inline-flex items-center gap-1 text-[11px] font-sans font-semibold"
                        title="Copy configuration"
                        aria-label={copiedCode ? "Copied configuration" : "Copy configuration"}
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#B84E00]" />
                            <span className="text-[#B84E00]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl border border-[#252A30]/20 bg-[#FFFFFF] p-4 mb-4 overflow-x-auto">
                      <pre className="text-[#252A30] leading-relaxed text-[11px]">
                        <code>{mcpConfigCode}</code>
                      </pre>
                    </div>

                    <div className="pt-3 border-t border-[#252A30]/20 text-[11px] space-y-1.5">
                      <div className="text-[#252A30]/70 font-sans font-medium">MCP call trace</div>
                      <div className="text-[#252A30] font-semibold break-all">
                        blew publish --x &quot;Launching Blew by Setupr&quot; --linkedin
                      </div>
                      <div className="text-[#B84E00] font-semibold">Published to X (@amireality)</div>
                      <div className="text-[#B84E00] font-semibold">Distributed to LinkedIn Post #8492</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Setupr Ecosystem: 3 Pillars on Sand Beige */}
        <section className="bg-[#E9DDC9] border-y-2 border-[#252A30] py-16 md:py-24 mb-20">
          <div className="container px-4 md:px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12 md:mb-14">
                <p className="text-xs font-semibold text-[#B84E00] uppercase tracking-wider mb-3">
                  Architecture &amp; divisions
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-[#252A30] mb-4">
                  The Setupr Technology Ecosystem
                </h2>
                <p className="text-[#252A30]/75 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                  Setupr operates distinct engineering, delivery, and automation lines under one accountable team.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border-2 border-[#0D0D0D] bg-[#E6EDF7] p-6 sm:p-8 flex flex-col justify-between shadow-[4px_4px_0_#0D0D0D]">
                  <div>
                    <div className="mb-4 border-2 border-[#0D0D0D] overflow-hidden bg-[#0D0D0D]">
                      <img
                        src="/images/editorial/art-perspective-grid.jpg"
                        alt="Deep 3D digital grid corridor representing Setupr Lab developer architecture"
                        className="w-full h-40 object-cover object-center"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-xs font-mono font-semibold text-[#252A30]/70 mb-2">Division 01 · R&amp;D</p>
                    <h3 className="font-display text-xl font-bold text-[#252A30] mb-2">
                      Setupr Lab
                    </h3>
                    <p className="text-sm text-[#252A30]/80 leading-relaxed mb-4">
                      Open-source software, Model Context Protocol (MCP) servers, browser extensions (Blew), and autonomous AI agent toolkits.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#252A30]/20 text-xs text-[#252A30] font-semibold flex items-center gap-1">
                    Active Innovation Hub <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#252A30] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="mb-4 border-2 border-[#0D0D0D] bg-[#F7F3EA] p-2">
                      <HairlineExploded plateColor="#F7F3EA" play intensity={0.6} />
                    </div>
                    <p className="text-xs font-mono font-semibold text-[#252A30]/70 mb-2">Division 02 · Solutions</p>
                    <h3 className="font-display text-xl font-bold text-[#252A30] mb-2">
                      Setupr Services
                    </h3>
                    <p className="text-sm text-[#252A30]/75 leading-relaxed mb-4">
                      Bespoke web engineering, messaging &amp; payment gateway integrations, custom CRM workflows, and global business formation.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#252A30]/15">
                    <Link to="/services" className="text-xs font-semibold text-[#B84E00] hover:underline flex items-center gap-1">
                      Explore Services Catalog <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#252A30] bg-[#C9BCEB] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="mb-4 border-2 border-[#0D0D0D] bg-[#FFFFFF] p-2">
                      <HairlineRelay plateColor="#FFFFFF" play intensity={0.6} />
                    </div>
                    <p className="text-xs font-mono font-semibold text-[#252A30]/70 mb-2">Division 03 · Automations</p>
                    <h3 className="font-display text-xl font-bold text-[#252A30] mb-2">
                      Setupr Automations
                    </h3>
                    <p className="text-sm text-[#252A30]/80 leading-relaxed mb-4">
                      Autonomous operations for modern scale. Custom messaging workflows, payment reconciliation, multi-app CRM sync, and AI assistants.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#252A30]/20">
                    <Link to="/services" className="text-xs font-semibold text-[#252A30] hover:underline flex items-center gap-1">
                      Explore Automations Catalog <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future Lab Initiatives */}
        <section className="container px-4 md:px-6 mb-12">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl border-2 border-[#252A30] bg-[#B8C8A8] p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#252A30]/75 mb-3">
                  What&apos;s next at Setupr Lab
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#252A30] mb-4">
                  Building infrastructure for autonomous solo &amp; small-team companies.
                </h3>
                <p className="text-[#252A30]/80 text-sm sm:text-base leading-relaxed mb-6">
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

              <div className="md:col-span-4 flex justify-center">
                <div className="w-full max-w-[260px] border-2 border-[#0D0D0D] bg-[#FFFFFF] p-3 shadow-[4px_4px_0_#0D0D0D]">
                  <SetuprBlocks plateColor="#FFFFFF" highlightColor="#E96900" play />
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
