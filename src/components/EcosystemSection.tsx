import { Link } from "react-router-dom";
import { ArrowRight, Bot, Code2, Cpu, ExternalLink, Globe, Layers, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

export const EcosystemSection = () => {
  return (
    <section className="py-16 md:py-24 relative border-t border-[rgba(239,233,222,0.08)] bg-[#161513]">
      <div className="container px-4 md:px-6">
        <SectionHeader
          badge="The Setupr ecosystem"
          title="Three divisions built to work together"
          subtitle="We combine open-source AI software, bespoke web engineering, and global business operations so founders work with one team instead of five vendors."
          alignment="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Division 1: Setupr Lab */}
          <div
            className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.16)] p-6 sm:p-7 flex flex-col justify-between transition-[border-color] duration-150"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-[#f08243]">Division 01 · Products</span>
                <Cpu className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
              </div>

              <h3 className="font-display text-xl font-medium text-[#efe9de] mb-2.5">
                Setupr Lab
              </h3>

              <p className="text-sm text-[#aaa398] leading-relaxed mb-5">
                Our software lab. Home to <strong className="font-medium text-[#efe9de]">Blew by Setupr</strong>, Model Context Protocol servers, and browser utilities for founders.
              </p>

              <div className="p-3.5 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] text-xs mb-5 space-y-1">
                <div className="flex items-center justify-between text-[#958e83]">
                  <span>Flagship product</span>
                  <span className="text-[#4cc38a] font-mono">Open source</span>
                </div>
                <div className="text-[#efe9de] font-medium pt-0.5">
                  Blew Publishing &amp; MCP Hub
                </div>
                <div className="text-[#958e83]">Direct publishing across X, LinkedIn, and Threads</div>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-[#aaa398]">
                <li className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Blew MCP Server &amp; Chrome extension</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Persistent agent memory server</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Open-source founder tooling</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[rgba(239,233,222,0.08)] flex items-center justify-between gap-3">
              <Button variant="outline" size="sm" asChild className="flex-1">
                <Link to="/lab" className="inline-flex items-center justify-center gap-1.5">
                  <span>Explore Setupr Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
              <a
                href="https://github.com/amireality/blew-by-setupr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#958e83] hover:text-[#efe9de] inline-flex items-center gap-1 transition-colors shrink-0"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Division 2: Setupr Services */}
          <div
            className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.16)] p-6 sm:p-7 flex flex-col justify-between transition-[border-color] duration-150"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-[#958e83]">Division 02 · Engineering &amp; Setup</span>
                <Layers className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
              </div>

              <h3 className="font-display text-xl font-medium text-[#efe9de] mb-2.5">
                Setupr Services
              </h3>

              <p className="text-sm text-[#aaa398] leading-relaxed mb-5">
                Turnkey company formation and production websites built with integrated payments, authentication, and analytics ready on launch day.
              </p>

              <div className="p-3.5 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] text-xs mb-5 space-y-1">
                <div className="flex items-center justify-between text-[#958e83]">
                  <span>Web &amp; registration stack</span>
                  <span className="text-[#f08243] font-mono tabular-figures">22 ms TTFB</span>
                </div>
                <div className="text-[#efe9de] font-medium pt-0.5">
                  Entity Formation + React Storefront
                </div>
                <div className="text-[#958e83]">Connected to Stripe, custom domains &amp; email</div>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-[#aaa398]">
                <li className="flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Custom React and Next.js websites</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Payment gateways, auth, and CRM sync</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Global business formation and compliance</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[rgba(239,233,222,0.08)]">
              <Button variant="outline" size="sm" asChild className="w-full">
                <Link to="/services" className="inline-flex items-center justify-center gap-1.5">
                  <span>Browse services catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Division 3: Setupr Automations */}
          <div
            className="rounded-2xl border border-[rgba(239,233,222,0.08)] bg-[#1c1a18] hover:border-[rgba(239,233,222,0.16)] p-6 sm:p-7 flex flex-col justify-between transition-[border-color] duration-150"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-[#958e83]">Division 03 · Operations</span>
                <Workflow className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
              </div>

              <h3 className="font-display text-xl font-medium text-[#efe9de] mb-2.5">
                Setupr Automations
              </h3>

              <p className="text-sm text-[#aaa398] leading-relaxed mb-5">
                Automated client workflows that eliminate manual copy-pasting across WhatsApp Business, payment alerts, invoices, and lead capture.
              </p>

              <div className="p-3.5 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] text-xs mb-5 space-y-1">
                <div className="flex items-center justify-between text-[#958e83]">
                  <span>Workflow runtime</span>
                  <span className="text-[#4cc38a] font-mono">24/7 active</span>
                </div>
                <div className="text-[#efe9de] font-medium pt-0.5">
                  Webhook → AI Triage → WhatsApp
                </div>
                <div className="text-[#958e83]">Reliable execution across connected apps</div>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-[#aaa398]">
                <li className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>WhatsApp Cloud customer assistants</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Workflow className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Automated payment reconciliation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 stroke-[1.5] text-[#958e83] shrink-0" />
                  <span>Lead routing and CRM ingestion</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[rgba(239,233,222,0.08)]">
              <Button variant="outline" size="sm" asChild className="w-full">
                <Link to="/services" className="inline-flex items-center justify-center gap-1.5">
                  <span>Explore automations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
