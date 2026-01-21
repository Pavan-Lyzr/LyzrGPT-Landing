import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { LeadFormDialog } from "./LeadFormDialog";

import logoUrl from "@assets/Lyzr_logo_Black_(2)_1768997589069.png";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Comparison", href: "#comparison" },
    { label: "Responsible AI and Safeguards", href: "#safeguards" },
  ];

  return (
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-6">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`flex items-center gap-2 md:gap-8 px-4 md:px-8 py-3 rounded-full border border-[#E3D0C2]/50 bg-[#27272A] text-[#F3EFEA] shadow-2xl backdrop-blur-md transition-all duration-500 hover:border-[#71514F]/40`}
      >
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src={logoUrl} alt="Lyzr Logo" className="h-6 md:h-7 w-auto brightness-0 invert" />
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-bold tracking-widest uppercase text-[#F3EFEA]/70 hover:text-[#F3EFEA] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <LeadFormDialog type="contact">
            <Button
              variant="ghost"
              className="h-9 px-4 md:px-6 text-xs font-bold tracking-widest uppercase text-[#F3EFEA] hover:bg-white/10 hover:text-white rounded-full no-default-hover-elevate no-default-active-elevate"
            >
              Contact Sales
            </Button>
          </LeadFormDialog>
          
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-[#F3EFEA]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed top-24 left-6 right-6 bg-[#27272A] border border-[#E3D0C2]/20 rounded-3xl p-6 z-50 md:hidden flex flex-col gap-4 shadow-2xl"
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-lg font-serif text-[#F3EFEA] py-2 border-b border-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <LeadFormDialog type="contact">
                <Button className="w-full bg-[#71514F] hover:bg-[#5a403e] text-white rounded-xl mt-2">
                  Contact Sales
                </Button>
              </LeadFormDialog>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
