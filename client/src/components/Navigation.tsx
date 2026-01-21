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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#F3EFEA]/80 backdrop-blur-md border-b border-[#E3D0C2]/50 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50">
          <img src={logoUrl} alt="Lyzr Logo" className="h-8 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {["Platform", "Solutions", "Developers", "Pricing"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-foreground/70 hover:text-[#71514F] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <LeadFormDialog type="contact">
            <Button variant="ghost" className="hover:text-[#71514F] hover:bg-[#71514F]/5">
              Contact Sales
            </Button>
          </LeadFormDialog>
          <LeadFormDialog type="demo">
            <Button className="bg-[#71514F] hover:bg-[#5a403e] text-white shadow-lg shadow-[#71514F]/20">
              Schedule Demo
            </Button>
          </LeadFormDialog>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#71514F]" /> : <Menu className="w-6 h-6 text-[#71514F]" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#F3EFEA] z-40 pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            {["Platform", "Solutions", "Developers", "Pricing"].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-2xl font-serif font-medium text-[#27272A]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="h-px bg-[#E3D0C2] w-full my-4" />
            <LeadFormDialog type="contact">
              <Button variant="outline" className="w-full justify-center border-[#71514F] text-[#71514F]">
                Contact Sales
              </Button>
            </LeadFormDialog>
            <LeadFormDialog type="demo">
              <Button className="w-full justify-center bg-[#71514F] text-white">
                Schedule Demo
              </Button>
            </LeadFormDialog>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
