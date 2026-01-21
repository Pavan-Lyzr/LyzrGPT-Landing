import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { LeadFormDialog } from "./LeadFormDialog";

import logoUrl from "@assets/Lyzr_logo_Black_(2)_1768997589069.png";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Comparison", href: "#comparison" },
    { label: "Responsible AI and Safeguards", href: "#safeguards" },
  ];

  return (
    <>
      {/* Logo positioned top-left outside the navbar */}
      <div className="fixed top-8 left-8 z-[60]">
        <Link href="/" className="flex items-center">
          <img src={logoUrl} alt="Lyzr Logo" className="h-8 w-auto" />
        </Link>
      </div>
      <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-6 md:gap-8 px-6 md:px-10 py-3 rounded-full border border-[#E3D0C2]/30 text-[#F3EFEA] shadow-2xl backdrop-blur-md transition-all duration-500 hover:border-[#71514F]/40 pointer-events-auto bg-[#4A2F2D]"
        >
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#F3EFEA]/60 hover:text-[#F3EFEA] transition-colors whitespace-nowrap"
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <LeadFormDialog type="contact">
              <Button
                variant="ghost"
                className="h-10 px-6 text-[10px] font-bold tracking-[0.2em] uppercase text-[#F3EFEA] hover:bg-[#71514F] hover:text-[#F3EFEA] rounded-full transition-all duration-300 no-default-hover-elevate no-default-active-elevate"
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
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
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden pointer-events-auto"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="fixed top-24 left-6 right-6 bg-[#27272A] border border-[#E3D0C2]/20 rounded-3xl p-6 z-50 md:hidden flex flex-col gap-4 shadow-2xl pointer-events-auto"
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
                  <Button className="w-full bg-[#71514F] hover:bg-[#5a403e] text-white rounded-xl mt-2 font-sans font-bold uppercase tracking-widest text-xs">
                    Contact Sales
                  </Button>
                </LeadFormDialog>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
