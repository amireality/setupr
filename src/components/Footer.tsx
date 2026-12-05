import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting } from "@/lib/sanitizeGlobalCopy";

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer = () => {
  const { data: settings = [] } = useSiteSettingsByCategory("footer");

  const getRawSetting = (key: string) => settings.find((s) => s.key === key)?.value;

  const tagline = resolveGlobalSetting(
    getRawSetting("footer_tagline"),
    "Autonomous AI tools, custom web engineering, and global business setup."
  );
  const ownership = getRawSetting("footer_ownership") || "Owned and operated by Altered.";
  const email = getRawSetting("footer_email") || "info@setupr.com";
  const instagram = getRawSetting("footer_instagram") || "https://www.instagram.com/setuprhq";
  const twitter = getRawSetting("footer_twitter") || "https://x.com/setuprhq";
  const linkedin = getRawSetting("footer_linkedin") || "https://linkedin.com/company/setupr";

  return (
    <footer className="bg-[#12110f] py-12 md:py-16 relative z-20 border-t border-[rgba(239,233,222,0.08)]">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mb-12">
          {/* Logo & Tagline */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <img
                src="/setupr-logo-animated.gif"
                alt="Setupr"
                className="h-8 w-auto"
                width={32}
                height={32}
              />
              <span className="font-display font-medium text-base text-[#efe9de]">Setupr</span>
            </Link>
            <p className="text-sm text-[#958e83] leading-relaxed">{tagline}</p>
          </div>

          {/* Setupr Lab Links */}
          <div>
            <h4 className="font-display font-medium text-sm text-[#efe9de] mb-4">Setupr Lab</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/lab"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Lab overview
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/amireality/blew-by-setupr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Blew (Social MCP)
                </a>
              </li>
              <li>
                <Link
                  to="/lab"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  MCP Servers Hub
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/amireality"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  GitHub @amireality
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-medium text-sm text-[#efe9de] mb-4">Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/services"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  All services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/website"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Websites &amp; apps
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-workflow"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  AI &amp; automations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pvt-ltd"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Business setup
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-medium text-sm text-[#efe9de] mb-4">Company</h4>
            <ul className="space-y-2.5">
              {/* Store hidden temporarily
              <li>
                <Link to="/store" className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors">
                  Cloud Marketplace
                </Link>
              </li>
              */}
              <li>
                <Link
                  to="/about"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  About Setupr
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  to="/career"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-display font-medium text-sm text-[#efe9de] mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Terms &amp; conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  to="/refund"
                  className="text-sm text-[#958e83] hover:text-[#efe9de] transition-colors"
                >
                  Refund policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[rgba(239,233,222,0.08)] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-[#aaa398]">
              © {new Date().getFullYear()} Setupr. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-1">
              <p className="text-xs text-[#958e83]">{ownership}</p>
              <span className="hidden sm:inline text-[#8a847a]" aria-hidden="true">
                ·
              </span>
              <p className="text-xs text-[#958e83]">Serving founders worldwide</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${email}`}
              className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#aaa398] hover:text-[#efe9de] hover:border-[rgba(239,233,222,0.18)] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 stroke-[1.5]" />
            </a>
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#aaa398] hover:text-[#efe9de] hover:border-[rgba(239,233,222,0.18)] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 stroke-[1.5]" />
            </a>
            <a
              href={twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#aaa398] hover:text-[#efe9de] hover:border-[rgba(239,233,222,0.18)] transition-colors"
              aria-label="Twitter"
            >
              <XIcon />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#1c1a18] border border-[rgba(239,233,222,0.08)] flex items-center justify-center text-[#aaa398] hover:text-[#efe9de] hover:border-[rgba(239,233,222,0.18)] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
