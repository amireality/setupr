import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDbCategories, useDbServices } from "@/hooks/useServices";
import { useStoreAuth } from "@/hooks/useStoreAuth";
import { cn } from "@/lib/utils";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import { toGlobalCategory, toGlobalService } from "@/lib/sanitizeGlobalCopy";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { data: categories = [] } = useDbCategories();
  const { data: services = [] } = useDbServices();
  const { user, loading, signOut } = useStoreAuth();

  const isActive = (path: string) => location.pathname === path;

  const publicServices = services.filter((s) => s.visibility === "public");

  const getServicesByCategory = (categoryId: string) => {
    return publicServices.filter((s) => s.category === categoryId).slice(0, 5);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "relative px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-[color,background-color] duration-150",
      active
        ? "text-[#FFFFFF] bg-white/15"
        : "text-[#D4CEC3] hover:text-[#FFFFFF] hover:bg-white/10"
    );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#000000] text-[#F7F3EA] border-b border-white/12">
      <AnnouncementBanner />
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Preserved Setupr Brand Logo seamlessly embedded on #000000 */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/setupr-logo-animated.gif"
              alt="Setupr Logo"
              className="h-9 w-auto"
              width={36}
              height={36}
              fetchPriority="high"
            />
            <span className="font-display font-semibold text-lg tracking-tight text-[#FFFFFF]">
              Setupr
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <div className="flex items-center">
                    <Link
                      to="/services"
                      className={navLinkClass(
                        isActive("/services") || location.pathname.startsWith("/services/")
                      )}
                    >
                      Services
                    </Link>
                    <NavigationMenuTrigger
                      className={cn(
                        "px-1 py-1.5 rounded-lg bg-transparent text-[#D4CEC3] hover:text-[#FFFFFF] hover:bg-white/10 data-[state=open]:bg-white/15 data-[state=open]:text-[#FFFFFF]"
                      )}
                    >
                      <span className="sr-only">Open services menu</span>
                    </NavigationMenuTrigger>
                  </div>
                  <NavigationMenuContent>
                    <div className="w-[620px] p-5 bg-[#FFFFFF] border-2 border-[#252A30] rounded-2xl shadow-[0_12px_32px_rgba(37,42,48,0.18)]">
                      <div className="grid grid-cols-3 gap-5">
                        {categories.slice(0, 6).map((category) => {
                          const globalCategory = toGlobalCategory(category);
                          return (
                            <div key={category.id}>
                              <h4 className="font-display font-semibold text-xs text-[#252A30] mb-2">
                                {globalCategory.title}
                              </h4>
                              <ul className="space-y-1">
                                {getServicesByCategory(category.category_id).map((service) => {
                                  const globalService = toGlobalService(service);
                                  return (
                                    <li key={service.id}>
                                      <NavigationMenuLink asChild>
                                        <Link
                                          to={`/services/${service.service_id}`}
                                          className="block text-xs text-[#565C64] hover:text-[#B84E00] transition-colors py-1"
                                        >
                                          {globalService.service_name}
                                        </Link>
                                      </NavigationMenuLink>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#252A30]/12 flex items-center justify-between">
                        <span className="text-xs text-[#565C64]">
                          Global formation, websites, software, and automations
                        </span>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/services"
                            className="text-xs text-[#B84E00] hover:text-[#252A30] font-semibold transition-colors inline-flex items-center gap-1"
                          >
                            View all services
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link
              to="/lab"
              className={navLinkClass(isActive("/lab") || location.pathname.startsWith("/lab"))}
            >
              Lab
            </Link>

            <Link
              to="/blog"
              className={navLinkClass(isActive("/blog") || location.pathname.startsWith("/blog/"))}
            >
              Resources
            </Link>

            <Link to="/about" className={navLinkClass(isActive("/about"))}>
              About
            </Link>

            <Link
              to="/team"
              className={navLinkClass(isActive("/team") || location.pathname.startsWith("/team/"))}
            >
              Team
            </Link>

            <Link to="/career" className={navLinkClass(isActive("/career"))}>
              Careers
            </Link>

            <Link to="/contact" className={navLinkClass(isActive("/contact"))}>
              Contact
            </Link>
          </div>

          {/* Right side CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {!loading &&
              (user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-white/10 text-[#F7F3EA]">
                      <div className="w-7 h-7 rounded-full bg-white/15 border border-white/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-[#FFFFFF]" />
                      </div>
                      <span className="text-sm max-w-[120px] truncate text-[#FFFFFF]">
                        {user.user_metadata?.company_name || user.email?.split("@")[0]}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-[#FFFFFF] border-2 border-[#252A30]">
                    <DropdownMenuItem asChild>
                      <Link to="/services" className="flex items-center gap-2 text-[#252A30]">
                        Services Catalog
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="flex items-center gap-2 text-destructive"
                    >
                      <LogOut className="w-4 h-4" /> Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-medium text-[#D4CEC3] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    Sign in
                  </Link>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/intake">Get started</Link>
                  </Button>
                </>
              ))}
          </div>

          {/* Mobile/Tablet menu button */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 text-[#F7F3EA] rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile/Tablet Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-white/12 bg-[#000000]"
            >
              <div className="py-4 flex flex-col gap-1">
                <Link
                  to="/"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/") ? "text-[#FFFFFF] bg-white/15" : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/services"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/services")
                      ? "text-[#FFFFFF] bg-white/15"
                      : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Services
                </Link>
                <Link
                  to="/lab"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/lab") ? "text-[#FFFFFF] bg-white/15" : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Setupr Lab
                </Link>
                <Link
                  to="/blog"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/blog") ? "text-[#FFFFFF] bg-white/15" : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Resources
                </Link>
                <Link
                  to="/about"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/about") ? "text-[#FFFFFF] bg-white/15" : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/team"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/team") ? "text-[#FFFFFF] bg-white/15" : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Team
                </Link>
                <Link
                  to="/career"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/career")
                      ? "text-[#FFFFFF] bg-white/15"
                      : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Careers
                </Link>
                <Link
                  to="/contact"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/contact")
                      ? "text-[#FFFFFF] bg-white/15"
                      : "text-[#D4CEC3] hover:text-[#FFFFFF]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>
                <div className="pt-3 mt-2 border-t border-white/12 flex flex-col gap-2">
                  {!loading &&
                    (user ? (
                      <>
                        <Link
                          to="/services"
                          className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#FFFFFF] hover:bg-white/10 flex items-center gap-2"
                          onClick={() => setIsOpen(false)}
                        >
                          Services Catalog
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            handleSignOut();
                            setIsOpen(false);
                          }}
                          className="px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 text-left flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" /> Sign out
                        </button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-transparent text-[#F7F3EA] border-white/25 hover:bg-white/10 hover:text-[#FFFFFF]"
                          asChild
                        >
                          <Link to="/login" onClick={() => setIsOpen(false)}>
                            Sign in
                          </Link>
                        </Button>
                        <Button variant="hero" size="sm" className="w-full" asChild>
                          <Link to="/intake" onClick={() => setIsOpen(false)}>
                            Get started
                          </Link>
                        </Button>
                      </>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
