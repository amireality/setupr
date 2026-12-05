import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type LenisRef, ReactLenis, useLenis } from "lenis/react";

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
}

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handlePopState = () => {
      lenisRef.current?.lenis?.reset();
    };
    window.addEventListener("popstate", handlePopState);

    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.09,
        smoothWheel: true,
        anchors: { offset: -72 },
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      }}
    >
      <ScrollTriggerSync />
    </ReactLenis>
  );
}

export default SmoothScroll;
