import { Navigation } from "@/components/Navigation";
import { BrainCircuit, Users, Lock, Scale } from "lucide-react";
import { SiOpenai, SiGoogle, SiAmazon, SiPerplexity } from "react-icons/si";

import productPreviewUrl from "@assets/image_1768999357435.png";

const vendors = [
  { name: "OpenAI", icon: SiOpenai },
  { name: "Google", icon: SiGoogle },
  { name: "Amazon Bedrock", icon: SiAmazon },
  { name: "Groq", icon: () => <span className="font-bold text-sm" style={{ fontFamily: "'Noto Sans', sans-serif" }}>G</span> },
  { name: "Perplexity", icon: SiPerplexity },
  { name: "Anthropic", icon: () => <span className="font-bold text-sm" style={{ fontFamily: "'Noto Sans', sans-serif" }}>A</span> },
];

const valueBlocks = [
  { title: "Model Agnostic", icon: BrainCircuit },
  { title: "Agent Registry", icon: Users },
  { title: "Data Sovereignty", icon: Lock },
  { title: "Responsible AI", icon: Scale },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F3EFEA] text-[#27272A]">
      <Navigation />
      <main className="px-8 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* TWO COLUMN HERO SECTION */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* LEFT COLUMN */}
            <div className="flex-1 flex flex-col gap-10">
              
              {/* A. HERO TEXT BLOCK */}
              <div className="pt-4">
                <p 
                  className="text-[#71514F] text-sm font-bold tracking-widest uppercase mb-4"
                  style={{ fontFamily: "'Noto Sans', sans-serif" }}
                >
                  LyzrGPT
                </p>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-[#27272A]">
                  Model Agnostic and<br />
                  Secure Enterprise AI
                </h1>
              </div>

              {/* B. VENDOR LOGO STRIP - ICON ONLY */}
              <div>
                <div className="flex items-center gap-6">
                  {vendors.map((vendor) => (
                    <div
                      key={vendor.name}
                      className="flex flex-col items-center gap-1 opacity-50 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                    >
                      <vendor.icon className="w-4 h-4 text-[#71514F]" />
                      <span 
                        className="text-[8px] font-bold tracking-wide uppercase text-[#27272A]/60"
                        style={{ fontFamily: "'Noto Sans', sans-serif" }}
                      >
                        {vendor.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - PRODUCT UI PREVIEW */}
            <div className="flex-1 lg:flex-[1.8] flex justify-end">
              <div className="w-full">
                <div className="rounded-2xl border border-[#E3D0C2]/50 overflow-hidden bg-white shadow-sm">
                  <img 
                    src={productPreviewUrl} 
                    alt="Lyzr Product Interface Preview" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* C. VALUE PROPOSITION BLOCKS - FULL WIDTH 4-COLUMN ROW */}
          <div id="features" className="w-full">
            <div 
              className="grid gap-4"
              style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
            >
              {valueBlocks.map((block) => (
                <div
                  key={block.title}
                  className="flex items-center gap-3 p-5 bg-white border border-[#E3D0C2]/50 rounded-xl h-full"
                >
                  <div className="p-2 bg-[#F3EFEA] rounded-lg shrink-0">
                    <block.icon className="w-4 h-4 text-[#71514F]" />
                  </div>
                  <span 
                    className="text-sm font-medium text-[#27272A] leading-snug"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  >
                    {block.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
      {/* FOOTER */}
      <footer className="bg-[#27272A] text-[#F3EFEA]/60 py-12 px-8 mt-24 border-t border-[#E3D0C2]/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="font-serif text-xl font-bold text-[#F3EFEA]">Lyzr</span>
            <p className="text-sm mt-2 max-w-xs">
              Building model-agnostic, privacy-first enterprise AI agents.
            </p>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-[#F3EFEA] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#F3EFEA] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#F3EFEA] transition-colors">Contact</a>
          </div>
          <p className="text-xs">© 2026 Lyzr AI Inc.</p>
        </div>
      </footer>
    </div>
  );
}
