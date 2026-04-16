import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Menu, X, Sun, Moon, Globe, Phone, LogIn, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const EMERGENCY_NUMBER = "9449549615";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const handleEmergencyCall = () => {
    setIsCalling(true);
    
    // Show notification that call is being initiated
    toast.success(`🚨 Calling Emergency: ${EMERGENCY_NUMBER}`, {
      description: "Your emergency call is being connected...",
      duration: 5000,
    });

    // Open the phone dialer with the emergency number
    // This will work on mobile devices and VoIP apps
    window.location.href = `tel:${EMERGENCY_NUMBER}`;

    // Log the emergency call attempt
    console.log(`[EMERGENCY] Call initiated to ${EMERGENCY_NUMBER} at ${new Date().toISOString()}`);

    // Reset calling state after 2 seconds
    setTimeout(() => {
      setIsCalling(false);
    }, 2000);
  };

  const navLinks = [
    { path: "/", label: t("nav.home") },
    { path: "/patient", label: t("nav.patient") },
    { path: "/student", label: t("nav.student") },
    { path: "/admin", label: t("nav.admin") },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">RC</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-foreground">RRDCH</span>
              <span className="text-xs block text-muted-foreground leading-tight">SmartCare</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === "en" ? "ಕನ್ನಡ" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <Link
              to="/patient/book"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {t("nav.bookAppointment")}
            </Link>
            <button
              onClick={handleEmergencyCall}
              disabled={isCalling}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity disabled:opacity-75 disabled:cursor-wait"
              aria-label="Emergency call"
              title={`Emergency: ${EMERGENCY_NUMBER}`}
            >
              <span className={`w-2 h-2 rounded-full bg-destructive-foreground ${!isCalling ? 'pulse-emergency' : 'animate-pulse'}`} />
              <Phone className="w-3 h-3" />
            </button>
            
            {/* Login Button */}
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground hover:opacity-90 transition-opacity"
            >
              <LogIn className="w-3 h-3" />
              {lang === "en" ? "Login" : "ಲಾಗಿನ್"}
            </Link>


            
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-muted-foreground"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border overflow-hidden bg-card"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium ${
                    isActive(link.path)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-2">
                <Link
                  to="/patient/book"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-3 py-2 rounded-md text-sm font-semibold gradient-primary text-primary-foreground"
                >
                  {t("nav.bookAppointment")}
                </Link>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    handleEmergencyCall();
                  }}
                  disabled={isCalling}
                  className="flex items-center justify-center gap-1 px-3 py-2 rounded-md text-sm font-semibold bg-destructive text-destructive-foreground hover:opacity-90 disabled:opacity-75 disabled:cursor-wait"
                  title={`Emergency: ${EMERGENCY_NUMBER}`}
                >
                  <Phone className="w-4 h-4" />
                </button>
              </div>
              
              {/* Mobile Login Option */}
              <div className="border-t border-border pt-3 mt-3 space-y-1">
                <p className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  {lang === "en" ? "Access" : "ಪ್ರವೇಶ"}
                </p>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground"
                >
                  <LogIn className="w-4 h-4" />
                  {lang === "en" ? "All Login Options" : "ಎಲ್ಲಾ ಲಾಗಿನ್ ಆಯ್ಕೆಗಳು"}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
