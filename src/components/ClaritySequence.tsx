import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const ClaritySequence = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const beatOneRef = useRef<HTMLDivElement>(null);
  const beatTwoRef = useRef<HTMLDivElement>(null);
  const cloudImgRef = useRef<HTMLImageElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeBeat, setActiveBeat] = useState<1 | 2>(1);
  const lenis = useLenis();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!desktopStageRef.current || !beatOneRef.current || !beatTwoRef.current) return;

        const reduceMotion =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        gsap.set(beatTwoRef.current, {
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          opacity: 0,
          y: reduceMotion ? 0 : 32,
          pointerEvents: "none",
        });
        gsap.set(beatOneRef.current, { opacity: 1, y: 0, pointerEvents: "auto" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1000",
            pin: sectionRef.current,
            pinSpacing: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              stRef.current = self;
            },
            onUpdate: (self) => {
              stRef.current = self;
              const beat = self.progress >= 0.45 ? 2 : 1;
              setActiveBeat((prev) => (prev === beat ? prev : beat));
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        stRef.current = tl.scrollTrigger || null;

        tl.to(beatOneRef.current, { duration: 0.22 })
          .to(
            beatOneRef.current,
            {
              opacity: 0,
              y: reduceMotion ? 0 : -28,
              duration: 0.25,
              ease: "power2.inOut",
              onComplete: () => {
                if (beatOneRef.current) beatOneRef.current.style.pointerEvents = "none";
                if (beatTwoRef.current) beatTwoRef.current.style.pointerEvents = "auto";
              },
              onReverseComplete: () => {
                if (beatOneRef.current) beatOneRef.current.style.pointerEvents = "auto";
                if (beatTwoRef.current) beatTwoRef.current.style.pointerEvents = "none";
              },
            },
            0.22
          )
          .fromTo(
            beatTwoRef.current,
            {
              opacity: 0,
              y: reduceMotion ? 0 : 28,
              clipPath: reduceMotion ? "inset(0% 0% 0% 0%)" : "inset(12% 0% 0% 0%)",
            },
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.3,
              ease: "power2.out",
            },
            0.38
          )
          .fromTo(
            cloudImgRef.current,
            { x: reduceMotion ? 0 : -44, scale: reduceMotion ? 1 : 0.94 },
            { x: reduceMotion ? 0 : 18, scale: reduceMotion ? 1 : 1.04, duration: 0.56, ease: "none" },
            0.38
          )
          .to(beatTwoRef.current, { duration: 0.25 });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      });

      return () => {
        stRef.current = null;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  const jumpToBeat = (targetBeat: 1 | 2) => {
    if (!stRef.current) return;
    const st = stRef.current;
    const targetScroll =
      targetBeat === 1
        ? st.start + 40
        : st.start + (st.end - st.start) * 0.72;
    if (lenis) {
      lenis.scrollTo(targetScroll);
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const scrollToFaq = () => {
    const faqEl = document.getElementById("faq");
    if (!faqEl) return;
    if (lenis) {
      lenis.scrollTo(faqEl, { offset: -72 });
    } else {
      faqEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-[#F7C600] text-[#0D0D0D] border-b-2 border-[#0D0D0D]"
    >
      {/* DESKTOP PINNED 2-BEAT NARRATIVE STAGE */}
      <div
        ref={desktopStageRef}
        className="hidden lg:flex flex-col justify-between min-h-screen pt-24 pb-10 bg-[#F7C600] w-full"
      >
        <div className="container mx-auto px-6 max-w-7xl w-full flex-1 flex flex-col justify-between">
          {/* Clean Narrative Switch Header & Progress Meter */}
          <div className="w-full">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]/80">
                Clarity First
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToBeat(1)}
                  className={`px-3 py-1 border-2 border-[#0D0D0D] text-xs font-semibold transition-colors ${
                    activeBeat === 1
                      ? "bg-[#0D0D0D] text-[#F7C600]"
                      : "bg-[#F7C600] text-[#0D0D0D] hover:bg-[#FFFFFF]"
                  }`}
                >
                  A call away
                </button>
                <button
                  type="button"
                  onClick={() => jumpToBeat(2)}
                  className={`px-3 py-1 border-2 border-[#0D0D0D] text-xs font-semibold transition-colors ${
                    activeBeat === 2
                      ? "bg-[#0D0D0D] text-[#F7C600]"
                      : "bg-[#F7C600] text-[#0D0D0D] hover:bg-[#FFFFFF]"
                  }`}
                >
                  Clear the clouds
                </button>
              </div>
            </div>
            <div className="mt-3 h-1 w-full bg-[#0D0D0D]/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-[#0D0D0D] origin-left scale-x-0"
              />
            </div>
          </div>

          {/* Stacked Overlapping Beats inside Pinned Viewport */}
          <div className="relative flex-1 flex flex-col justify-center gap-16 py-6 min-h-[500px]">
            {/* BEAT 1: SILVER TELEPHONE ON YELLOW WALL */}
            <div
              ref={beatOneRef}
              className="w-full grid grid-cols-12 gap-12 items-center"
            >
              <div className="col-span-5">
                <div className="border-2 border-[#0D0D0D] bg-[#0D0D0D] p-2 shadow-[6px_6px_0_#0D0D0D]">
                  <div className="aspect-[4/5] max-h-[450px] w-full overflow-hidden bg-[#DEAF01]">
                    <img
                      src="/images/reference/telephone-yellow.jpg"
                      alt="Silver rotary payphone mounted on yellow wall symbolizing direct human guidance"
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

              <div className="col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#0D0D0D]">
                  <Phone className="w-3.5 h-3.5 text-[#E96900]" />
                  <span>Direct human support</span>
                </div>

                <h2 className="font-display text-5xl xl:text-6xl font-bold tracking-[-0.04em] leading-[1.03] text-[#0D0D0D]">
                  Having doubts?
                  <br />
                  <span className="poster-highlight-yellow mt-2">
                    We're a call away.
                  </span>
                </h2>

                <p className="text-lg text-[#0D0D0D]/85 max-w-xl leading-relaxed font-medium">
                  No scripted support loops or generic ticket queues. Speak straight with a setup specialist or engineer about entity structure, stack choices, or regional compliance before committing.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#0D0D0D] text-[#F7C600] px-6 py-3.5 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0_#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0D0D0D] transition-colors"
                  >
                    <span>Book a clarity call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/intake"
                    className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#FFFFFF] text-[#0D0D0D] px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#E96900] transition-colors"
                  >
                    <span>Start project brief</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* BEAT 2: LONE WHITE CLOUD WITH SHADOW ON MATCHED SIGNAL YELLOW */}
            <div
              ref={beatTwoRef}
              className="w-full flex items-center"
            >
              <div className="w-full grid grid-cols-12 gap-12 items-center">
                <div className="col-span-6 flex items-center justify-center">
                  <div className="relative w-full max-w-[460px] aspect-[3/4] max-h-[460px] bg-[#F7C600] flex items-center justify-center overflow-hidden">
                    <img
                      ref={cloudImgRef}
                      src="/images/reference/cloud-yellow.jpg"
                      alt="White cumulus cloud against Signal Yellow background"
                      className="relative z-10 w-full h-full object-contain select-none"
                      style={{
                        maskImage:
                          "radial-gradient(ellipse 58% 40% at 50% 27%, #000 38%, transparent 72%)",
                        WebkitMaskImage:
                          "radial-gradient(ellipse 58% 40% at 50% 27%, #000 38%, transparent 72%)",
                      }}
                      loading="eager"
                    />
                  </div>
                </div>

                <div className="col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#0D0D0D]">
                    <span>Complete upfront clarity</span>
                  </div>

                  <h2 className="font-display text-5xl xl:text-6xl font-bold tracking-[-0.04em] leading-[1.03] text-[#0D0D0D]">
                    Don't worry.
                    <br />
                    <span className="poster-highlight-yellow mt-2">
                      We'll clear the clouds.
                    </span>
                  </h2>

                  <p className="text-lg text-[#0D0D0D]/85 max-w-xl leading-relaxed font-medium">
                    Every grey area gets documented upfront — code repository ownership, jurisdiction rules, delivery dates, and exact third-party registry costs. Zero guesswork after kickoff.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={scrollToFaq}
                      className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#0D0D0D] text-[#F7C600] px-6 py-3.5 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0_#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0D0D0D] transition-colors"
                    >
                      <span>Jump to answers</span>
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <Link
                      to="/intake"
                      className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#FFFFFF] text-[#0D0D0D] px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#E96900] transition-colors"
                    >
                      <span>Scope your setup</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <span className="text-xs font-medium text-[#0D0D0D]/70">
              Scroll to continue ↓
            </span>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET CLEANLY STACKED FALLBACK (< 1024px) */}
      <div className="lg:hidden py-14 px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="space-y-5">
            <div className="border-2 border-[#0D0D0D] bg-[#0D0D0D] p-1.5 shadow-[4px_4px_0_#0D0D0D] max-w-sm">
              <img
                src="/images/reference/telephone-yellow.jpg"
                alt="Silver rotary payphone mounted on yellow wall"
                className="w-full h-64 object-cover object-center"
                loading="eager"
              />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.05]">
              Having doubts?{" "}
              <span className="poster-highlight-yellow mt-1">We're a call away.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#0D0D0D]/85 leading-relaxed font-medium">
              Speak directly with an engineer or setup specialist about company structure, stack architecture, or regional requirements before committing.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#0D0D0D] text-[#F7C600] px-5 py-3 text-xs font-bold uppercase tracking-wider"
            >
              <span>Book a call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="pt-8 border-t-2 border-[#0D0D0D]/30 space-y-5">
            <div className="relative max-w-xs mx-auto bg-[#F7C600] overflow-hidden">
              <img
                src="/images/reference/cloud-yellow.jpg"
                alt="White cumulus cloud on bright yellow sky"
                className="relative z-10 w-full h-72 object-contain"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 58% 40% at 50% 27%, #000 38%, transparent 72%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 58% 40% at 50% 27%, #000 38%, transparent 72%)",
                }}
                loading="eager"
              />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[1.05]">
              Don't worry.{" "}
              <span className="poster-highlight-yellow mt-1">We'll clear the clouds.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#0D0D0D]/85 leading-relaxed font-medium">
              Every milestone, compliance checklist, and source repository handover is documented cleanly upfront before kickoff.
            </p>
            <button
              type="button"
              onClick={scrollToFaq}
              className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] bg-[#FFFFFF] text-[#0D0D0D] px-5 py-3 text-xs font-bold uppercase tracking-wider"
            >
              <span>Read FAQ answers</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClaritySequence;
