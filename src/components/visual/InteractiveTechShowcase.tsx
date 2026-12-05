import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  Globe,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export const InteractiveTechShowcase = () => {
  const [activeFlow, setActiveFlow] = useState<"commerce-sync" | "blew-sync" | "entity-flow">(
    "commerce-sync"
  );
  const [step, setStep] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const runWorkflow = () => {
    setIsRunning(true);
    setStep(1);
    setTimeout(() => {
      setStep(2);
      setTimeout(() => {
        setStep(3);
        setTimeout(() => {
          setIsRunning(false);
        }, 900);
      }, 650);
    }, 650);
  };

  return (
    <section className="py-16 md:py-24 relative bg-[#12110f] border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            badge="System Architecture"
            title="How your operations run together"
            subtitle="See how customer actions on your website trigger billing webhooks, WhatsApp onboarding, and automated publishing without manual handoffs."
            alignment="center"
          />

          {/* Quiet Segmented Selector */}
          <div className="flex items-center justify-center mb-8">
            <div className="inline-flex items-center gap-1 bg-[#1c1a18] p-1 rounded-xl border border-[rgba(239,233,222,0.08)] overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => {
                  setActiveFlow("commerce-sync");
                  setStep(0);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 flex items-center gap-2 ${
                  activeFlow === "commerce-sync"
                    ? "bg-[#262421] text-[#efe9de] shadow-[inset_0_1px_0_rgba(239,233,222,0.1)]"
                    : "text-[#958e83] hover:text-[#efe9de]"
                }`}
              >
                <Layers className="w-3.5 h-3.5 stroke-[1.5] text-[#f08243]" />
                <span>Website + WhatsApp Flow</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveFlow("blew-sync");
                  setStep(0);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 flex items-center gap-2 ${
                  activeFlow === "blew-sync"
                    ? "bg-[#262421] text-[#efe9de] shadow-[inset_0_1px_0_rgba(239,233,222,0.1)]"
                    : "text-[#958e83] hover:text-[#efe9de]"
                }`}
              >
                <Bot className="w-3.5 h-3.5 stroke-[1.5] text-[#f08243]" />
                <span>Blew Channel Sync</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveFlow("entity-flow");
                  setStep(0);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 flex items-center gap-2 ${
                  activeFlow === "entity-flow"
                    ? "bg-[#262421] text-[#efe9de] shadow-[inset_0_1px_0_rgba(239,233,222,0.1)]"
                    : "text-[#958e83] hover:text-[#efe9de]"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5] text-[#4cc38a]" />
                <span>Global Formation Timeline</span>
              </button>
            </div>
          </div>

          {/* Interactive Architecture Panel */}
          <div className="rounded-2xl border border-[rgba(239,233,222,0.1)] bg-[#1c1a18] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[rgba(239,233,222,0.08)] mb-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#958e83]">
                  {activeFlow === "commerce-sync" && "Pipeline 01 · Client Checkout to WhatsApp"}
                  {activeFlow === "blew-sync" && "Pipeline 02 · Workspace Draft to Social Distribution"}
                  {activeFlow === "entity-flow" && "Pipeline 03 · Intake to Incorporated Entity"}
                </span>
              </div>

              <button
                type="button"
                onClick={runWorkflow}
                disabled={isRunning}
                className="px-3.5 py-2 rounded-lg bg-[#262421] hover:bg-[#2e2b27] border border-[rgba(239,233,222,0.12)] text-[#efe9de] text-xs font-medium flex items-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#f08243]" />
                    <span>Running sequence...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#f08243]" />
                    <span>Run workflow preview</span>
                  </>
                )}
              </button>
            </div>

            {/* FLOW 1: Website -> Stripe -> WhatsApp */}
            {activeFlow === "commerce-sync" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <motion.div
                  animate={{ borderColor: step >= 1 ? "rgba(240, 110, 36, 0.45)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#958e83] tabular-figures">01</span>
                      <Globe className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Web storefront
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed mb-4">
                      Customer submits order details on your production web application.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] text-xs font-mono space-y-1 tabular-figures">
                    <div className="text-[#958e83]">Order #SET-8821</div>
                    <div className="text-[#efe9de]">Total: $149.00</div>
                    <div className="text-[#4cc38a]">Edge response: 24 ms</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ borderColor: step >= 2 ? "rgba(240, 110, 36, 0.45)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#958e83] tabular-figures">02</span>
                      <CreditCard className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Payment verification
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed mb-4">
                      Webhook verifies payment signature and updates your CRM record.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] text-xs font-mono space-y-1">
                    <div className="text-[#f08243]">payment_intent.succeeded</div>
                    <div className="text-[#4cc38a]">Signature verified</div>
                    <div className="text-[#958e83]">CRM status: Confirmed</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ borderColor: step >= 3 ? "rgba(76, 195, 138, 0.5)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#4cc38a] tabular-figures">03</span>
                      <Smartphone className="w-4 h-4 stroke-[1.5] text-[#4cc38a]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      WhatsApp notification
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed mb-4">
                      Automated receipt and onboarding link sent directly to the customer.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] text-xs space-y-1">
                    <div className="font-medium text-[#4cc38a]">WhatsApp Business</div>
                    <div className="text-[#efe9de] leading-relaxed">
                      &ldquo;Hi Sam, order #SET-8821 is confirmed. Your project workspace is ready.&rdquo;
                    </div>
                  </div>
                </motion.div>
              </div>
            )}

            {/* FLOW 2: Blew Publishing (Zero Terminal UI) */}
            {activeFlow === "blew-sync" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <motion.div
                  animate={{ borderColor: step >= 1 ? "rgba(240, 110, 36, 0.45)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#958e83] tabular-figures">01</span>
                      <Bot className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Workspace draft
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed mb-4">
                      Write your announcement or hand the topic to your AI assistant.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] text-xs text-[#efe9de]">
                    Draft: &ldquo;Shipping automated publishing with zero manual logins today.&rdquo;
                  </div>
                </motion.div>

                <motion.div
                  animate={{ borderColor: step >= 2 ? "rgba(240, 110, 36, 0.45)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#958e83] tabular-figures">02</span>
                      <Layers className="w-4 h-4 stroke-[1.5] text-[#958e83]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Blew session relay
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed mb-4">
                      Validates formatting and routes via authenticated browser session.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] text-xs font-mono space-y-1">
                    <div className="text-[#f08243]">Queue: X, LinkedIn, Threads</div>
                    <div className="text-[#4cc38a]">Session check: Active</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ borderColor: step >= 3 ? "rgba(76, 195, 138, 0.5)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#4cc38a] tabular-figures">03</span>
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#4cc38a]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Published everywhere
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed mb-4">
                      Posts go live in parallel with clean formatting and confirmation receipts.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] text-xs font-mono flex items-center justify-between tabular-figures">
                    <span className="text-[#efe9de]">3 channels synced</span>
                    <span className="text-[#4cc38a]">320 ms</span>
                  </div>
                </motion.div>
              </div>
            )}

            {/* FLOW 3: Global Entity Formation */}
            {activeFlow === "entity-flow" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <motion.div
                  animate={{ borderColor: step >= 1 ? "rgba(240, 110, 36, 0.45)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#958e83] tabular-figures">Day 1</span>
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#4cc38a]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Structure &amp; name check
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed">
                      Confirm entity type for your market, verify name availability, and prepare founder KYC.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ borderColor: step >= 2 ? "rgba(240, 110, 36, 0.45)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#958e83] tabular-figures">Day 4</span>
                      <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#4cc38a]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Filing &amp; tax numbers
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed">
                      Incorporation documents drafted, submitted to the registry, and tax identifiers issued.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ borderColor: step >= 3 ? "rgba(76, 195, 138, 0.5)" : "rgba(239, 233, 222, 0.08)" }}
                  className="rounded-xl border bg-[#161513] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#4cc38a] tabular-figures">Day 7</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#f08243]" />
                    </div>
                    <h4 className="font-display font-medium text-sm text-[#efe9de] mb-1">
                      Banking &amp; digital launch
                    </h4>
                    <p className="text-xs text-[#aaa398] leading-relaxed">
                      Incorporation certificate, corporate banking packet, domain, email, and live site handed over.
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
