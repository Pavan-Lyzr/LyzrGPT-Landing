import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadFormDialog } from "./LeadFormDialog";

import logoUrl from "@assets/Lyzr_logo_Black_(2)_1768997589069.png";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Comparison", href: "#comparison" },
    { label: "Safeguards", href: "#safeguards" },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#F3EFEA] border-b border-[#E3D0C2]/30">
      <div className="flex items-center">
        <Link href="/" className="flex items-center">
          <img src={logoUrl} alt="Lyzr Logo" className="h-7 w-auto" />
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-3">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="px-5 py-2 rounded-full border border-[#E3D0C2]/50 bg-white text-xs font-bold tracking-widest uppercase text-[#27272A] hover:border-[#71514F]/30 hover:bg-[#F3EFEA] transition-colors"
            style={{ fontFamily: "'Noto Sans', sans-serif" }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <LeadFormDialog type="contact">
          <Button
            className="h-10 px-6 text-xs font-bold tracking-widest uppercase bg-[#71514F] hover:bg-[#5a403e] text-white rounded-full"
            style={{ fontFamily: "'Noto Sans', sans-serif" }}
          >
            Contact Sales
          </Button>
        </LeadFormDialog>
        
        <button
          className="md:hidden p-2 text-[#27272A]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#F3EFEA] border-b border-[#E3D0C2] p-6 md:hidden flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-base font-medium text-[#27272A] py-2 border-b border-[#E3D0C2]/30"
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
        </div>
      )}
    </header>
  );
}
