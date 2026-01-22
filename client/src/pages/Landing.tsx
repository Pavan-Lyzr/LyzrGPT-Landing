import { Navigation } from "@/components/Navigation";
import { BrainCircuit, Users, Lock, Scale, Check, X } from "lucide-react";
import { SiNvidia, SiAccenture, SiAmazon, SiOpenai, SiGoogle } from "react-icons/si";
import { useState, useEffect } from "react";

import productPreviewUrl from "@assets/image_1768999357435.png";
import agentGalleryUrl from "@assets/image_1769067900153.png";
import modelSelectorUrl from "@assets/image_1769067862723.png";
import memoryPocketUrl from "@assets/image_1769067892391.png";
import radarChartUrl from "@assets/image_1769067879352.png";

const customers = [
  { name: "NVIDIA", icon: SiNvidia },
  { name: "Deloitte", icon: () => <span className="font-bold text-base text-[#71514F]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>D</span> },
  { name: "Accenture", icon: SiAccenture },
  { name: "AWS", icon: SiAmazon },
];

const valueBlocks = [
  { title: "Model Agnostic", icon: BrainCircuit },
  { title: "Agent Registry", icon: Users },
  { title: "Data Sovereignty", icon: Lock },
  { title: "Responsible AI", icon: Scale },
];

const comparisonData = [
  { feature: "Model Flexibility", lyzr: "Any LLM provider", competitor1: "Single provider lock-in", competitor2: "Limited selection" },
  { feature: "Data Sovereignty", lyzr: true, competitor1: false, competitor2: false },
  { feature: "Agent Registry", lyzr: true, competitor1: false, competitor2: true },
  { feature: "Memory Import", lyzr: "Full history import", competitor1: "No import", competitor2: "Manual only" },
  { feature: "Enterprise SSO", lyzr: true, competitor1: true, competitor2: false },
  { feature: "On-Premise Deploy", lyzr: true, competitor1: false, competitor2: false },
  { feature: "Audit Logging", lyzr: "Comprehensive", competitor1: "Basic", competitor2: "Premium add-on" },
  { feature: "API Access", lyzr: "Unlimited", competitor1: "Rate limited", competitor2: "Paid tier only" },
];


function RadarChartImage() {
  return (
    <div className="relative max-w-lg mx-auto" data-testid="radar-chart">
      <img 
        src={radarChartUrl} 
        alt="Radar chart comparing LyzrGPT vs alternatives" 
        className="w-full h-auto"
      />
      <div className="flex justify-center gap-8 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#71514F]" />
          <span className="text-sm text-[#71514F]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>LyzrGPT</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#9CA3AF]" />
          <span className="text-sm text-[#888]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>Generic alternatives</span>
        </div>
      </div>
    </div>
  );
}

function MemoryPocketAnimated() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => prev === 3 ? 1 : prev + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const getStatusText = () => {
    if (step === 1) return "Select to import";
    if (step === 2) return "Importing...";
    return "Success";
  };

  return (
    <div 
      className="rounded-2xl overflow-hidden bg-[#1a1a1a] border border-[#333] p-6"
      data-testid="block-memory-pocket-animated"
    >
      <div className="flex items-center gap-2 mb-4">
        <SiOpenai className="w-5 h-5 text-white" />
        <span className="text-white font-medium" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
          Memory Pocket
        </span>
      </div>
      <p className="text-[#888] text-sm mb-6" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
        Import your conversation history from other AI assistants.
      </p>

      <div className="space-y-3">
        <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${
          step >= 1 ? 'border-[#71514F] bg-[#71514F]/10' : 'border-[#333]'
        }`}>
          <SiOpenai className="w-8 h-8 text-white" />
          <div className="flex-1">
            <span className="text-white font-medium" style={{ fontFamily: "'Noto Sans', sans-serif" }}>ChatGPT</span>
            <p className="text-[#888] text-xs" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
              {getStatusText()}
            </p>
          </div>
          {step === 3 && <Check className="w-5 h-5 text-green-500" />}
        </div>

        <div className="flex items-center gap-4 p-4 rounded-xl border border-[#333] opacity-50">
          <div className="w-8 h-8 rounded bg-[#333] flex items-center justify-center text-white font-bold text-sm">A\</div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-white font-medium" style={{ fontFamily: "'Noto Sans', sans-serif" }}>Claude</span>
              <span className="text-xs px-2 py-0.5 bg-[#333] text-[#888] rounded">Coming Soon</span>
            </div>
            <p className="text-[#888] text-xs" style={{ fontFamily: "'Noto Sans', sans-serif" }}>Import your Claude conversation exports</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-xl border border-[#333] opacity-50">
          <SiGoogle className="w-8 h-8 text-white" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-white font-medium" style={{ fontFamily: "'Noto Sans', sans-serif" }}>Gemini</span>
              <span className="text-xs px-2 py-0.5 bg-[#333] text-[#888] rounded">Coming Soon</span>
            </div>
            <p className="text-[#888] text-xs" style={{ fontFamily: "'Noto Sans', sans-serif" }}>Import your Gemini chat history</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F3EFEA] text-[#27272A]">
      <Navigation />
      <main className="px-8 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* TWO COLUMN HERO SECTION */}
          <div className="flex flex-col lg:flex-row lg:flex-nowrap gap-12 lg:gap-16">
            
            {/* LEFT COLUMN */}
            <div className="flex-shrink-0 w-full lg:w-[340px] flex flex-col gap-10">
              
              {/* A. HERO TEXT BLOCK */}
              <div className="pt-4">
                <p 
                  className="text-[#71514F] text-sm font-bold tracking-widest mb-4"
                  style={{ fontFamily: "'Noto Sans', sans-serif" }}
                >
                  LyzrGPT
                </p>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-[#27272A]">
                  Model Agnostic and<br />
                  Secure Enterprise AI
                </h1>
              </div>

              {/* B. CUSTOMER LOGOS */}
              <div>
                <div className="flex items-center gap-12">
                  {customers.map((customer) => (
                    <div
                      key={customer.name}
                      className="flex items-center gap-3 opacity-60 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                    >
                      <customer.icon className="w-7 h-7 text-[#71514F]" />
                      <span 
                        className="text-base font-bold tracking-wide text-[#27272A]/80"
                        style={{ fontFamily: "'Noto Sans', sans-serif" }}
                      >
                        {customer.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - PRODUCT UI PREVIEW */}
            <div className="flex-1 flex justify-end -mr-8">
              <div className="w-full">
                <div className="rounded-l-2xl border border-[#E3D0C2]/50 border-r-0 overflow-hidden bg-white shadow-sm">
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
          <div className="w-full">
            <div 
              className="grid gap-6"
              style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
            >
              {valueBlocks.map((block) => (
                <div
                  key={block.title}
                  className="group flex flex-col gap-5 p-4 h-full"
                >
                  <block.icon className="w-10 h-10 text-[#71514F]" />
                  <span 
                    className="text-lg font-semibold text-[#27272A] leading-snug"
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

      {/* SECTION 1 — FEATURES */}
      <section id="features" className="px-8 py-20 bg-[#F3EFEA]">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="font-serif text-3xl md:text-4xl font-medium text-[#27272A] mb-12"
          >
            Features
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-8">
              {/* Block 1 — Agent Gallery */}
              <div 
                className="rounded-2xl overflow-hidden bg-[#1a1a1a] border border-[#333]"
                data-testid="block-agent-gallery"
              >
                <div className="p-4">
                  <span 
                    className="text-xs text-[#888] uppercase tracking-wider"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  >
                    Agent Gallery
                  </span>
                </div>
                <img 
                  src={agentGalleryUrl} 
                  alt="Agent Gallery - Grid of AI agents" 
                  className="w-full h-auto"
                />
              </div>

              {/* Block 2 — Memory Pocket */}
              <div 
                className="rounded-2xl overflow-hidden bg-[#1a1a1a] border border-[#333]"
                data-testid="block-memory-pocket-image"
              >
                <img 
                  src={memoryPocketUrl} 
                  alt="Memory Pocket - Import conversation history" 
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-8">
              {/* Block 3 — Model Selector */}
              <div 
                className="group rounded-2xl overflow-hidden bg-white border border-[#E3D0C2]/50 shadow-sm"
                data-testid="block-model-selector"
              >
                <img 
                  src={modelSelectorUrl} 
                  alt="Model Selector - Choose from multiple AI providers" 
                  className="w-full h-auto"
                />
              </div>

              {/* Block 4 — Memory Pocket Import Flow */}
              <MemoryPocketAnimated />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — COMPARISON */}
      <section id="comparison" className="px-8 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="font-serif text-3xl md:text-4xl font-medium text-[#27272A] mb-12"
          >
            Comparison
          </h2>

          {/* Radar Chart */}
          <div className="flex justify-center mb-16">
            <RadarChartImage />
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" data-testid="comparison-table">
              <thead>
                <tr className="border-b border-[#E3D0C2]">
                  <th 
                    className="text-left py-4 px-4 text-sm font-semibold text-[#71514F]"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  >
                    Features
                  </th>
                  <th 
                    className="text-center py-4 px-4 text-sm font-semibold text-[#27272A] bg-[#F3EFEA]/50"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  >
                    <span className="font-serif text-lg">LyzrGPT</span>
                  </th>
                  <th 
                    className="text-center py-4 px-4 text-sm font-semibold text-[#888]"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  >
                    Competitor A
                  </th>
                  <th 
                    className="text-center py-4 px-4 text-sm font-semibold text-[#888]"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  >
                    Competitor B
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 0 ? "bg-[#FAFAFA]" : ""}>
                    <td 
                      className="py-4 px-4 text-sm text-[#27272A]"
                      style={{ fontFamily: "'Noto Sans', sans-serif" }}
                    >
                      {row.feature}
                    </td>
                    <td className="py-4 px-4 text-center bg-[#F3EFEA]/30">
                      {typeof row.lyzr === "boolean" ? (
                        row.lyzr ? (
                          <Check className="w-5 h-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-red-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-[#27272A]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                          {row.lyzr}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {typeof row.competitor1 === "boolean" ? (
                        row.competitor1 ? (
                          <Check className="w-5 h-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-red-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-[#888]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                          {row.competitor1}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {typeof row.competitor2 === "boolean" ? (
                        row.competitor2 ? (
                          <Check className="w-5 h-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-red-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-[#888]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                          {row.competitor2}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 3 — SAFEGUARDS / RESPONSIBLE AI */}
      <section id="safeguards" className="px-8 py-20 bg-[#F3EFEA]">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="font-serif text-3xl md:text-4xl font-medium text-[#27272A] mb-6"
          >
            Responsible AI + Data Air Lock
          </h2>
          
          <p 
            className="text-lg text-[#71514F] max-w-3xl mb-12"
            style={{ fontFamily: "'Noto Sans', sans-serif" }}
          >
            Enterprise-grade security with complete data isolation. Your data never leaves your infrastructure.
          </p>

          {/* Flow Diagram Placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div 
              className="border-2 border-dashed border-[#E3D0C2] rounded-2xl p-12 flex flex-col items-center justify-center min-h-[300px]"
              data-testid="placeholder-airgapped"
            >
              <Lock className="w-12 h-12 text-[#71514F]/40 mb-4" />
              <span 
                className="text-sm text-[#71514F]/60 text-center"
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
              >
                Air-Gapped Flow (Placeholder)
              </span>
            </div>
            <div 
              className="border-2 border-dashed border-[#E3D0C2] rounded-2xl p-12 flex flex-col items-center justify-center min-h-[300px]"
              data-testid="placeholder-vpc"
            >
              <Scale className="w-12 h-12 text-[#71514F]/40 mb-4" />
              <span 
                className="text-sm text-[#71514F]/60 text-center"
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
              >
                Enterprise VPC Flow (Placeholder)
              </span>
            </div>
          </div>

          {/* Architecture Diagram */}
          <div className="rounded-2xl overflow-hidden border border-[#E3D0C2]/50">
            <div className="bg-[#1a1a1a] p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <BrainCircuit className="w-16 h-16 text-[#71514F] mx-auto mb-4" />
                <p 
                  className="text-sm text-[#888]"
                  style={{ fontFamily: "'Noto Sans', sans-serif" }}
                >
                  Responsible AI Architecture Diagram
                </p>
              </div>
            </div>
          </div>
          <p 
            className="text-sm text-[#71514F] mt-4 text-center"
            style={{ fontFamily: "'Noto Sans', sans-serif" }}
          >
            Responsible AI by design — built into the agent architecture
          </p>
        </div>
      </section>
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
