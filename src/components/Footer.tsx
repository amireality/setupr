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
    "Global business formation, custom web systems, software, and workflow automations."
  );
  const ownership = getRawSetting("footer_ownership") || "Owned and operated by Altered.";
  const email = getRawSetting("footer_email") || "info@setupr.com";
  const instagram = getRawSetting("footer_instagram") || "https://www.instagram.com/setuprhq";
  const twitter = getRawSetting("footer_twitter") || "https://x.com/setuprhq";
  const linkedin = getRawSetting("footer_linkedin") || "https://linkedin.com/company/setupr";

  return (
    <footer className="bg-[#E9DDC9] relative z-20 border-t-2 border-[#0D0D0D]">
      {/* Full-width Thin Black Brand Bar */}
      <div className="bg-[#0D0D0D] text-[#F4F3EE] border-b border-[#0D0D0D]">
        <div className="container px-4 md:px-6 py-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <Link to="/" className="inline-flex items-center gap-2.5 shrink-0">
            <img
              src="/setupr-logo-animated.gif"
              alt="Setupr"
              className="h-7 w-auto"
              width={28}
              height={28}
            />
            <span className="font-display font-bold text-base text-[#FFFFFF] tracking-tight">
              Setupr
            </span>
          </Link>
          <p className="text-xs text-[#F4F3EE]/80 max-w-xl sm:text-right leading-snug">
            {tagline}
          </p>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Setupr Lab Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-[#252A30] mb-4">Setupr Lab</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/lab"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Lab overview
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/amireality/blew-by-setupr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Blew (Social MCP)
                </a>
              </li>
              <li>
                <Link
                  to="/lab"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  MCP Servers Hub
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-[#252A30] mb-4">Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/services"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  All services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/website"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Websites &amp; apps
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ai-workflow"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  AI &amp; automations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pvt-ltd"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Business setup
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-[#252A30] mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  About Setupr
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  to="/career"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-[#252A30] mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Terms &amp; conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  to="/refund"
                  className="text-sm text-[#4A5058] hover:text-[#252A30] transition-colors"
                >
                  Refund policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#252A30]/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-[#252A30]">
              © {new Date().getFullYear()} Setupr. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-1">
              <p className="text-xs text-[#4A5058]">{ownership}</p>
              <span className="hidden sm:inline text-[#565C64]" aria-hidden="true">
                ·
              </span>
              <p className="text-xs text-[#4A5058]">Serving founders worldwide</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${email}`}
              className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#252A30]/15 flex items-center justify-center text-[#252A30] hover:bg-[#F7F3EA] hover:border-[#252A30]/35 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 stroke-[1.75]" />
            </a>
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#252A30]/15 flex items-center justify-center text-[#252A30] hover:bg-[#F7F3EA] hover:border-[#252A30]/35 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 stroke-[1.75]" />
            </a>
            <a
              href={twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#252A30]/15 flex items-center justify-center text-[#252A30] hover:bg-[#F7F3EA] hover:border-[#252A30]/35 transition-colors"
              aria-label="Twitter"
            >
              <XIcon />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#252A30]/15 flex items-center justify-center text-[#252A30] hover:bg-[#F7F3EA] hover:border-[#252A30]/35 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 stroke-[1.75]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
