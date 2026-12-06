import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F3EA] text-[#252A30] px-4">
      <Helmet>
        <title>Page Not Found | Setupr</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="text-center flex flex-col items-center">
        <img 
          src="/setupr-logo-animated.gif" 
          alt="Setupr Logo" 
          className="w-32 h-32 object-contain opacity-90 mb-6" 
        />
        <h1 className="mb-2 font-display text-4xl font-bold text-[#252A30]">404</h1>
        <p className="mb-2 text-xl font-semibold text-[#252A30]">Looks like this page isn&apos;t registered yet.</p>
        <p className="mb-8 text-[#252A30]/75">Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <a 
          href="/" 
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#E96900] border-2 border-[#252A30] px-8 text-sm font-semibold text-[#171B20] transition-colors hover:bg-[#d45f00]"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
