import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Briefcase, 
  Layers, 
  FolderOpen, 
  Mail,
  Menu,
  X
} from "lucide-react";
import elevnLogo from "@/assets/elevn-logo-2.png";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Briefcase },
  { label: "Process", href: "/#process", icon: Layers },
  { label: "Work", href: "/work", icon: FolderOpen },
  { label: "Contact", href: "/contact", icon: Mail },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/" && !location.hash;
    if (href.includes("#")) {
      return location.pathname + location.hash === href;
    }
    return location.pathname === href;
  };

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <nav className="fixed left-0 top-0 h-screen w-20 hover:w-64 transition-all duration-300 glass-nav z-50 hidden lg:flex flex-col group">
        {/* Logo */}
        <div className="h-20 flex items-center px-4 border-b border-border/30">
          <Link to="/" className="flex items-center gap-3 w-full">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <img 
                src={elevnLogo} 
                alt="ELEVN" 
                className="w-8 h-8 object-contain invert"
              />
            </div>
            <span className="font-heading font-bold text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              ELEVN
            </span>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 flex flex-col justify-center px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`relative flex items-center gap-3 h-12 px-3 rounded-xl transition-all duration-300 group/item
                  ${active 
                    ? "nav-item-active text-foreground" 
                    : "hover:bg-secondary/50 text-muted-foreground hover:text-foreground"
                  }`}
              >
                <div className="w-6 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-body text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Tagline */}
        <div className="p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-t border-border/30">
          <p className="text-xs text-muted-foreground font-body">
            Elevate Beyond Limits
          </p>
        </div>
      </nav>

      {/* Mobile Navigation Trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 glass-card rounded-lg"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Panel */}
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-screen w-80 glass-nav z-50 lg:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                  <img 
                    src={elevnLogo} 
                    alt="ELEVN" 
                    className="w-10 h-10 object-contain invert"
                  />
                  <span className="font-heading font-bold text-xl">ELEVN</span>
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-secondary transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 flex flex-col justify-center px-6 space-y-2">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-4 px-4 py-4 rounded-lg transition-all duration-300
                          ${active 
                            ? "bg-primary text-primary-foreground" 
                            : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-body text-base">{item.label}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-border">
                <p className="text-sm text-muted-foreground font-body">
                  Elevate Beyond Limits
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
