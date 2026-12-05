import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  CreditCard,
  Heart,
  MessageSquare,
  Repeat,
  Share2,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

gsap.registerPlugin(useGSAP);

export const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { data: settings = [] } = useSiteSettingsByCategory("homepage");
  const [activeTab, setActiveTab] = useState<"blew" | "commerce" | "formation">("blew");

  // Interactive state for Tab 1 (Blew Publishing Studio)
  const [blewStatus, setBlewStatus] = useState<"idle" | "dispatching" | "dispatched">("idle");
  const [likes, setLikes] = useState<number>(342);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [reposts, setReposts] = useState<number>(68);
  const [hasReposted, setHasReposted] = useState<boolean>(false);

  // Interactive state for Tab 2 (Web & WhatsApp Commerce)
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "processing" | "confirmed">("idle");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-enter", {
          y: 10,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        });
      });
    },
    { scope: heroRef }
  );

  const handleDispatchBlew = () => {
    setBlewStatus("dispatching");
    setTimeout(() => {
      setBlewStatus("dispatched");
      setTimeout(() => setBlewStatus("idle"), 4500);
    }, 900);
  };

  const handleSimulateCheckout = () => {
    setCheckoutStatus("processing");
    setTimeout(() => {
      setCheckoutStatus("confirmed");
      setTimeout(() => setCheckoutStatus("idle"), 5000);
    }, 1000);
  };

  const handleLike = () => {
    setLikes((l) => (hasLiked ? l - 1 : l + 1));
    setHasLiked((prev) => !prev);
  };

  const handleRepost = () => {
    setReposts((r) => (hasReposted ? r - 1 : r + 1));
    setHasReposted((prev) => !prev);
  };

  const rawHeroSubtitle = settings.find((s) => s.key === "homepage_hero_subtitle")?.value;
  const heroSubtitle = resolveGlobalSetting(
    rawHeroSubtitle,
    "From AI publishing tools like Blew at Setupr Lab to custom websites, WhatsApp automations, and global company setup under one roof."
  );

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col items-center justify-start overflow-hidden pt-28 md:pt-32 pb-16 md:pb-24 bg-[#161513]"
    >
      {/* Quiet architectural 3-block marquee blended cleanly into the warm charcoal base */}
      <div className="absolute inset-0 overflow-hidden opacity-60 pointer-events-none z-0">
        <ThreeDMarquee />
      </div>

      {/* Smooth warm radial mask so the headline sits on calm charcoal space */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_22%,rgba(22,21,19,0.55)_0%,#161513_92%)] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#161513] to-transparent pointer-events-none z-0" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
          <p className="hero-enter text-xs font-mono text-[#aaa398] mb-4">
            Setupr Ecosystem · Tools, Web Systems &amp; Global Setup
          </p>

          {/* Concise solid cream H1 designed to keep Setupr Studio inside 1440x900 fold */}
          <h1 className="hero-enter font-display text-4xl sm:text-5xl md:text-[54px] font-medium text-[#efe9de] leading-[1.06] tracking-[-0.025em] mb-4 text-balance">
            Build your company, website, and AI tools in one place
          </h1>

          {/* Subheadline */}
          <p className="hero-enter text-base md:text-lg text-[#aaa398] max-w-[36rem] mx-auto mb-7 leading-relaxed text-balance">
            {heroSubtitle}
          </p>

          {/* Max two actions: 1 primary, 1 secondary */}
          <div className="hero-enter flex flex-wrap items-center justify-center gap-3">
            <Button variant="hero" size="lg" asChild>
              <Link to="/intake" className="inline-flex items-center gap-2">
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </Link>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <Link to="/lab" className="inline-flex items-center gap-2">
                <Cpu className="w-4 h-4 stroke-[1.5] text-[#f08243]" />
                <span>Explore Setupr Lab</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Hero Product Preview: Setupr Studio */}
        <div className="hero-enter max-w-4xl mx-auto">
          <div className="rounded-2xl border border-[rgba(239,233,222,0.1)] bg-[#1c1a18] shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden">
            {/* Studio Header Bar */}
            <div className="px-4 md:px-5 py-3 border-b border-[rgba(239,233,222,0.08)] bg-[#12110f] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {/* 3-stepped brand signature indicator */}
                <div className="flex items-end gap-1" aria-hidden="true">
                  <span className="w-1.5 h-2 rounded-[2px] bg-[#f06e24]" />
                  <span className="w-1.5 h-3 rounded-[2px] bg-[#f06e24]/75" />
                  <span className="w-1.5 h-2 rounded-[2px] bg-[#f06e24]/50" />
                </div>
                <span className="text-xs font-medium text-[#efe9de]">Setupr Studio</span>
                <span className="text-[11px] font-mono text-[#958e83] tabular-figures">v3.2</span>
              </div>

              <div className="grid grid-cols-3 w-full sm:w-auto sm:inline-flex items-center gap-1 bg-[#161513] p-1 rounded-lg border border-[rgba(239,233,222,0.08)]">
                <button
                  type="button"
                  onClick={() => setActiveTab("blew")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 flex items-center justify-center gap-1.5 ${
                    activeTab === "blew"
                      ? "bg-[#262421] text-[#efe9de] shadow-[inset_0_1px_0_rgba(239,233,222,0.1)]"
                      : "text-[#958e83] hover:text-[#efe9de]"
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5 stroke-[1.5] text-[#f08243] shrink-0" />
                  <span className="sm:hidden">Blew</span>
                  <span className="hidden sm:inline">Blew Publishing</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("commerce")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 flex items-center justify-center gap-1.5 ${
                    activeTab === "commerce"
                      ? "bg-[#262421] text-[#efe9de] shadow-[inset_0_1px_0_rgba(239,233,222,0.1)]"
                      : "text-[#958e83] hover:text-[#efe9de]"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 stroke-[1.5] text-[#4cc38a] shrink-0" />
                  <span className="sm:hidden">Web &amp; Ops</span>
                  <span className="hidden sm:inline">Web &amp; WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("formation")}
                  className={`px-2 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-medium whitespace-nowrap transition-[background-color,color] duration-150 flex items-center justify-center gap-1.5 ${
                    activeTab === "formation"
                      ? "bg-[#262421] text-[#efe9de] shadow-[inset_0_1px_0_rgba(239,233,222,0.1)]"
                      : "text-[#958e83] hover:text-[#efe9de]"
                  }`}
                >
                  <Shield className="w-3.5 h-3.5 stroke-[1.5] text-[#f08243] shrink-0" />
                  <span className="sm:hidden">Launch</span>
                  <span className="hidden sm:inline">Company Launch</span>
                </button>
              </div>
            </div>

            {/* Studio Canvas */}
            <div className="p-5 md:p-6 min-h-[280px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {/* TAB 1: Blew Social Publishing */}
                {activeTab === "blew" && (
                  <motion.div
                    key="blew"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
                  >
                    {/* Left: Visual Content Composer */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-[#aaa398] flex items-center justify-between">
                          <span>Connected channels</span>
                          <span className="text-[#4cc38a] font-mono text-xs tabular-figures">
                            3 active
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-2.5 py-1 rounded-md text-xs bg-[#262421] border border-[rgba(239,233,222,0.08)] text-[#efe9de]">
                            X / Twitter
                          </span>
                          <span className="px-2.5 py-1 rounded-md text-xs bg-[#262421] border border-[rgba(239,233,222,0.08)] text-[#efe9de]">
                            LinkedIn
                          </span>
                          <span className="px-2.5 py-1 rounded-md text-xs bg-[#262421] border border-[rgba(239,233,222,0.08)] text-[#efe9de]">
                            Threads
                          </span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] space-y-2">
                        <div className="flex items-center justify-between text-xs text-[#958e83]">
                          <span>Campaign brief</span>
                          <span className="font-mono">Founder announcement</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#efe9de] leading-relaxed">
                          &ldquo;Autonomous agents now syndicate release notes across our channels directly from the workspace with zero dashboard logins.&rdquo;
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleDispatchBlew}
                          disabled={blewStatus !== "idle"}
                          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                            blewStatus === "dispatched"
                              ? "bg-[#4cc38a]/15 text-[#4cc38a] border border-[#4cc38a]/30"
                              : "bg-[#f06e24] text-[#12110f] hover:bg-[#df611b]"
                          }`}
                        >
                          {blewStatus === "dispatching" ? (
                            <span>Syndicating across 3 networks...</span>
                          ) : blewStatus === "dispatched" ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Published in 340 ms</span>
                            </>
                          ) : (
                            <>
                              <Zap className="w-3.5 h-3.5" />
                              <span>Run syndication test</span>
                            </>
                          )}
                        </button>
                        <span className="text-xs text-[#958e83]">Direct session routing</span>
                      </div>
                    </div>

                    {/* Right: Crisp Live Social Card Preview */}
                    <div className="lg:col-span-6">
                      <div className="rounded-xl border border-[rgba(239,233,222,0.08)] bg-[#161513] p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(239,233,222,0.08)] mb-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-[#262421] border border-[rgba(239,233,222,0.1)] flex items-center justify-center text-[#f08243] font-semibold text-xs shrink-0">
                              S
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-[#efe9de] flex items-center gap-1.5">
                                <span className="truncate">Setupr Lab</span>
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#4cc38a] shrink-0" />
                              </div>
                              <div className="text-xs text-[#958e83] truncate">@setuprhq · Just now</div>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#262421] text-[#aaa398] border border-[rgba(239,233,222,0.08)] shrink-0">
                            Synced
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-[#efe9de] leading-relaxed mb-3">
                          Shipped the new Blew MCP connector today. Product updates publish across X, LinkedIn, and Threads from a single approval step.
                        </p>

                        <div className="rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] p-2.5 mb-3 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-md bg-[#262421] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#f08243] shrink-0">
                            <Cpu className="w-4 h-4 stroke-[1.5]" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-[#efe9de] truncate">
                              blew.setupr.com · Open Source
                            </div>
                            <div className="text-xs text-[#958e83] truncate">
                              Zero-dashboard channel publishing
                            </div>
                          </div>
                        </div>

                        {/* Metrics bar cleanly padded so 14.2k views never clips */}
                        <div className="pt-2.5 border-t border-[rgba(239,233,222,0.08)] flex items-center justify-between gap-2 text-xs text-[#958e83] tabular-figures">
                          <button
                            type="button"
                            onClick={handleLike}
                            className={`flex items-center gap-1.5 transition-colors ${
                              hasLiked ? "text-[#f08243]" : "hover:text-[#efe9de]"
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 stroke-[1.5] ${hasLiked ? "fill-current" : ""}`} />
                            <span>{likes}</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleRepost}
                            className={`flex items-center gap-1.5 transition-colors ${
                              hasReposted ? "text-[#4cc38a]" : "hover:text-[#efe9de]"
                            }`}
                          >
                            <Repeat className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>{reposts}</span>
                          </button>
                          <span className="flex items-center gap-1.5">
                            <MessageSquare className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>24</span>
                          </span>
                          <span className="font-mono text-[#958e83] shrink-0">14,200 views</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: Web & WhatsApp Commerce */}
                {activeTab === "commerce" && (
                  <motion.div
                    key="commerce"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
                  >
                    <div className="lg:col-span-6 space-y-4">
                      <div className="rounded-xl border border-[rgba(239,233,222,0.08)] bg-[#161513] p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[rgba(239,233,222,0.08)]">
                          <span className="font-medium text-[#efe9de]">Client order flow</span>
                          <span className="text-[#4cc38a] font-mono">TLS 1.3</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-[#efe9de]">Digital Presence Pack</div>
                            <div className="text-xs text-[#958e83]">Custom site + WhatsApp notifications</div>
                          </div>
                          <div className="text-right tabular-figures">
                            <span className="text-base font-medium text-[#efe9de]">$49</span>
                            <span className="text-xs text-[#958e83] block">fixed</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleSimulateCheckout}
                          disabled={checkoutStatus !== "idle"}
                          className={`w-full py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                            checkoutStatus === "confirmed"
                              ? "bg-[#4cc38a]/15 text-[#4cc38a] border border-[#4cc38a]/30"
                              : "bg-[#f06e24] text-[#12110f] hover:bg-[#df611b]"
                          }`}
                        >
                          {checkoutStatus === "processing" ? (
                            <span>Sending payment webhook...</span>
                          ) : checkoutStatus === "confirmed" ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Order settled &amp; WhatsApp sent</span>
                            </>
                          ) : (
                            <>
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>Simulate order ($49)</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#aaa398]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]" aria-hidden="true" />
                        <span>Stripe webhook triggers automated WhatsApp onboarding in 120 ms</span>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="rounded-xl border border-[rgba(239,233,222,0.08)] bg-[#161513] p-4 max-w-md mx-auto">
                        <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(239,233,222,0.08)] mb-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-[#262421] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#4cc38a]">
                              <Smartphone className="w-4 h-4 stroke-[1.5]" />
                            </div>
                            <div>
                              <div className="text-xs font-medium text-[#efe9de]">Setupr Concierge</div>
                              <div className="text-xs text-[#4cc38a]">Verified WhatsApp Business</div>
                            </div>
                          </div>
                          <span className="text-xs font-mono text-[#958e83] tabular-figures">10:42 AM</span>
                        </div>

                        <div className="space-y-2.5 text-xs">
                          <div className="bg-[#262421] p-3 rounded-xl border border-[rgba(239,233,222,0.06)] text-[#efe9de] leading-relaxed">
                            Hi Alex, order #SET-0142 is confirmed. Your domain and production site are live at{" "}
                            <span className="text-[#4cc38a] font-mono">alex.setupr.app</span>.
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-2.5 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)]">
                              <span className="text-xs text-[#958e83] block">Payment</span>
                              <span className="text-xs font-medium text-[#efe9de]">Stripe Webhook OK</span>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)]">
                              <span className="text-xs text-[#958e83] block">Deployment</span>
                              <span className="text-xs font-medium text-[#efe9de]">Edge Active</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: Global Company Launch */}
                {activeTab === "formation" && (
                  <motion.div
                    key="formation"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
                  >
                    <div className="lg:col-span-7">
                      <div className="rounded-xl border border-[rgba(239,233,222,0.1)] bg-[#161513] p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[rgba(239,233,222,0.08)] mb-3.5">
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#efe9de]">
                              Corporate Formation Record
                            </div>
                            <div className="text-xs font-mono text-[#958e83]">
                              Entity #SET-2026 · US / UK / SG / Global
                            </div>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#4cc38a]/15 text-[#4cc38a] border border-[#4cc38a]/25 shrink-0">
                            Filed
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs mb-3.5">
                          <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)]">
                            <span className="text-xs text-[#958e83] block mb-0.5">Structure</span>
                            <span className="font-medium text-[#efe9de]">Registered Legal Entity</span>
                          </div>
                          <div className="p-3 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)]">
                            <span className="text-xs text-[#958e83] block mb-0.5">Documentation</span>
                            <span className="font-medium text-[#efe9de]">Charter &amp; Tax ID Ready</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-[#aaa398] pt-2.5 border-t border-[rgba(239,233,222,0.08)]">
                          <span>Incorporation articles, tax filings, and banking packet</span>
                          <span className="text-[#f08243] font-medium">Managed end-to-end</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-2.5 text-xs">
                      <div className="p-3 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#4cc38a] shrink-0" />
                        <div>
                          <div className="font-medium text-[#efe9de]">Name clearance check</div>
                          <div className="text-[#958e83]">Registry reservation submitted</div>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#4cc38a] shrink-0" />
                        <div>
                          <div className="font-medium text-[#efe9de]">Articles &amp; tax registration</div>
                          <div className="text-[#958e83]">Jurisdiction filings completed</div>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#161513] border border-[rgba(239,233,222,0.08)] flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 stroke-[1.5] text-[#4cc38a] shrink-0" />
                        <div>
                          <div className="font-medium text-[#efe9de]">Business banking readiness</div>
                          <div className="text-[#958e83]">Account &amp; payment onboarding</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quiet Studio Footer */}
              <div className="pt-4 mt-4 border-t border-[rgba(239,233,222,0.08)] flex items-center justify-between text-xs text-[#958e83]">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]" aria-hidden="true" />
                  <span>Serving founders worldwide</span>
                </span>
                <Link
                  to="/services"
                  className="text-[#f08243] hover:text-[#efe9de] transition-colors inline-flex items-center gap-1 font-medium"
                >
                  <span>View all services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
