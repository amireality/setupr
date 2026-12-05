import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.reset();
    window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return null;
};

export default ScrollToTop;
