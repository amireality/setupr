import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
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
    return publicServices.filter((s) => s.category === categoryId).slice(0, 6);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "relative px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-[color,background-color] duration-150",
      active
        ? "text-[#efe9de] bg-[#262421]"
        : "text-[#aaa398] hover:text-[#efe9de] hover:bg-[#1c1a18]"
    );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#161513]/95 backdrop-blur-md border-b border-[rgba(239,233,222,0.08)]">
      <AnnouncementBanner />
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/setupr-logo-animated.gif"
              alt="Setupr Logo"
              className="h-8 w-auto"
              width={32}
              height={32}
              fetchPriority="high"
            />
            <span className="font-display font-medium text-lg tracking-tight text-[#efe9de]">
              Setupr
            </span>
          </Link>

          {/* Desktop Navigation (lg+ avoids any tablet collision) */}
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
                        "px-1 py-1.5 rounded-lg bg-transparent text-[#aaa398] hover:text-[#efe9de] hover:bg-[#1c1a18] data-[state=open]:bg-[#1c1a18]"
                      )}
                    >
                      <span className="sr-only">Open services menu</span>
                    </NavigationMenuTrigger>
                  </div>
                  <NavigationMenuContent>
                    <div className="w-[600px] p-5 bg-[#1c1a18] border border-[rgba(239,233,222,0.1)] rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
                      <div className="grid grid-cols-3 gap-5">
                        {categories.slice(0, 6).map((category) => (
                          <div key={category.id}>
                            <h4 className="font-medium text-xs text-[#efe9de] mb-2">
                              {category.title}
                            </h4>
                            <ul className="space-y-1">
                              {getServicesByCategory(category.category_id).map((service) => (
                                <li key={service.id}>
                                  <NavigationMenuLink asChild>
                                    <Link
                                      to={`/services/${service.service_id}`}
                                      className="block text-xs text-[#aaa398] hover:text-[#f08243] transition-colors py-1"
                                    >
                                      {service.service_name}
                                    </Link>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-3 border-t border-[rgba(239,233,222,0.08)]">
                        <NavigationMenuLink asChild>
                          <Link
                            to="/services"
                            className="text-xs text-[#f08243] hover:text-[#efe9de] font-medium transition-colors inline-flex items-center gap-1"
                          >
                            View all services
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

            {/* Store link hidden temporarily
            <Link to="/store" className={navLinkClass(location.pathname.startsWith('/store'))}>
              Store
            </Link>
            */}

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

          {/* Right side: quiet Log in link + one primary button */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {!loading &&
              (user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#262421] flex items-center justify-center">
                        <User className="w-4 h-4 text-[#f08243]" />
                      </div>
                      <span className="text-sm max-w-[120px] truncate text-[#efe9de]">
                        {user.user_metadata?.company_name || user.email?.split("@")[0]}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link to="/store/dashboard" className="flex items-center gap-2">
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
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
                    className="text-sm font-medium text-[#aaa398] hover:text-[#efe9de] transition-colors whitespace-nowrap"
                  >
                    Sign in
                  </Link>
                  <Button variant="default" size="sm" asChild>
                    <Link to="/intake">Get started</Link>
                  </Button>
                </>
              ))}
          </div>

          {/* Mobile/Tablet menu button */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 text-[#efe9de] rounded-lg hover:bg-[#262421] transition-colors"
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
              className="lg:hidden overflow-hidden border-t border-[rgba(239,233,222,0.08)]"
            >
              <div className="py-4 flex flex-col gap-1">
                <Link
                  to="/"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/") ? "text-[#efe9de] bg-[#262421]" : "text-[#aaa398] hover:text-[#efe9de]"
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
                      ? "text-[#efe9de] bg-[#262421]"
                      : "text-[#aaa398] hover:text-[#efe9de]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Services
                </Link>
                <Link
                  to="/lab"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/lab") ? "text-[#efe9de] bg-[#262421]" : "text-[#aaa398] hover:text-[#efe9de]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Setupr Lab
                </Link>
                <Link
                  to="/blog"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/blog") ? "text-[#efe9de] bg-[#262421]" : "text-[#aaa398] hover:text-[#efe9de]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Resources
                </Link>
                <Link
                  to="/about"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/about") ? "text-[#efe9de] bg-[#262421]" : "text-[#aaa398] hover:text-[#efe9de]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/team"
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium block",
                    isActive("/team") ? "text-[#efe9de] bg-[#262421]" : "text-[#aaa398] hover:text-[#efe9de]"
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
                      ? "text-[#efe9de] bg-[#262421]"
                      : "text-[#aaa398] hover:text-[#efe9de]"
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
                      ? "text-[#efe9de] bg-[#262421]"
                      : "text-[#aaa398] hover:text-[#efe9de]"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>
                <div className="pt-3 mt-2 border-t border-[rgba(239,233,222,0.08)] flex flex-col gap-2">
                  {!loading &&
                    (user ? (
                      <>
                        <Link
                          to="/store/dashboard"
                          className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#aaa398] hover:text-[#efe9de] flex items-center gap-2"
                          onClick={() => setIsOpen(false)}
                        >
                          <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            handleSignOut();
                            setIsOpen(false);
                          }}
                          className="px-4 py-2.5 rounded-lg text-sm font-medium text-destructive text-left flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" /> Sign out
                        </button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" size="sm" className="w-full" asChild>
                          <Link to="/login" onClick={() => setIsOpen(false)}>
                            Sign in
                          </Link>
                        </Button>
                        <Button variant="default" size="sm" className="w-full" asChild>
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
