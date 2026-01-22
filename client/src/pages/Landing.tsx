import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Bot,
  Database,
  ShieldCheck,
  Search,
  MessagesSquare,
  Shield,
  Sparkles,
  UploadCloud,
  Check,
  X,
  AlertTriangle,
  ArrowRight,
  Cpu,
  Network
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { RadarChart } from "@/components/RadarChart";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { Button } from "@/components/ui/button";

/* ---------------- Animations ---------------- */

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const BRAND_BROWN_FILTER =
  "brightness(0) saturate(100%) invert(33%) sepia(13%) saturate(1115%) hue-rotate(316deg) brightness(94%) contrast(88%)";

/* ---------------- Feature Data ---------------- */

const FEATURES = [
  {
    title: "Model Agnostic",
    desc: "Switch between any LLM instantly",
    icon: BrainCircuit
  },
  {
    title: "Agent Registry",
    desc: "Deploy via Lyzr Studio—and chat with your agents directly inside LyzrGPT",
    icon: Bot
  },
  {
    title: "Data Sovereignty",
    desc: "Your data stays in your control",
    icon: Database
  },
  {
    title: "Responsible AI",
    desc: "Ethical and secure AI deployment",
    icon: ShieldCheck
  }
];

/* ---------------- Component ---------------- */

export default function Landing() {
  const [highlightedCard, setHighlightedCard] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHighlightedCard((prev) => (prev + 1) % FEATURES.length);
    }, 2000);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3EFEA] text-[#27272A] overflow-x-hidden">
      <Navigation />

      {/* ================= HERO ================= */}
      <section className="relative pt-0 pb-32 px-6 min-h-screen">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E3D0C2_1px,transparent_1px),linear-gradient(to_bottom,#E3D0C2_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.08] -z-10" />

        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* ====================================================
                LEFT SIDE — UNTOUCHED
               ==================================================== */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col justify-center"
            >
              {/* Headline */}
              <motion.div variants={fadeInUp}>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-4">
                  LyzrGPT
                </h1>
                <p className="font-serif text-xl md:text-2xl lg:text-3xl text-[#71514F] leading-[1.25] max-w-xl">
                  Model Agnostic and
                  <br className="hidden sm:block" />
                  Secure Enterprise AI
                </p>
              </motion.div>

              {/* Trusted by Enterprises */}
              <motion.div variants={fadeInUp} className="mt-12">
                <p className="text-xs tracking-widest uppercase text-[#71514F] mb-4">
                  Trusted by Enterprises
                </p>

                <div className="flex items-center gap-9">
                  <img
                    src="/nvidia.svg"
                    alt="NVIDIA"
                    className="h-8"
                    style={{ filter: BRAND_BROWN_FILTER }}
                  />
                  <img
                    src="/deloitte.svg"
                    alt="Deloitte"
                    className="h-8"
                    style={{ filter: BRAND_BROWN_FILTER }}
                  />
                  <img
                    src="/accenture.svg"
                    alt="Accenture"
                    className="h-20"
                    style={{ filter: BRAND_BROWN_FILTER }}
                  />
                  <img
                    src="/logos/aws-svgrepo-com.svg"
                    alt="AWS"
                    className="h-12"
                    style={{ filter: BRAND_BROWN_FILTER }}
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* ====================================================
                RIGHT SIDE — MODIFIED
               ==================================================== */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="relative"
            >
              {/* IMAGE — TOP RIGHT */}
              <motion.img
                variants={fadeInUp}
                src="/demo.png"
                alt="LyzrGPT Demo"
                className="mt-20 max-w-4xl mx-auto rounded-3xl shadow-2xl border border-[#4A2F2D]"
              />

              {/* CONNECTION NODE + DATA LINE */}
              <div className="flex flex-col items-center w-full max-w-4xl mx-auto">
                {/* White circle node */}
                <div className="w-5 h-5 rounded-full bg-white border-2 border-[#E3D0C2] shadow-sm -mt-2.5 z-20" />
                
                {/* Short vertical data line */}
                <svg className="h-12 w-2 pointer-events-none" viewBox="0 0 2 48">
                  <motion.line
                    x1="1"
                    y1="0"
                    x2="1"
                    y2="48"
                    stroke="#9CA3AF"
                    strokeWidth="1.5"
                    strokeDasharray="3 5"
                    opacity="0.6"
                    animate={{ strokeDashoffset: [0, -16] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                </svg>
              </div>

            </motion.div>
          </div>

          {/* FEATURE GRID — ALL 4 CARDS WITH HIGHLIGHT */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-2 max-w-6xl mx-auto">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              const isHighlighted = highlightedCard === i;
              return (
                <motion.div
                  key={f.title}
                  animate={{
                    scale: isHighlighted ? 1.05 : 1,
                    boxShadow: isHighlighted
                      ? "0 8px 30px rgba(113, 81, 79, 0.2)"
                      : "0 2px 10px rgba(0, 0, 0, 0.05)"
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className={`bg-white/95 border rounded-xl p-5 cursor-pointer ${
                    isHighlighted
                      ? "border-[#71514F] z-10"
                      : "border-[#E3D0C2]/70"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg shrink-0 flex items-center justify-center ${
                      isHighlighted
                        ? "bg-[#71514F] border border-[#71514F]"
                        : "bg-[#71514F]/10 border border-[#71514F]/30"
                    }`}>
                      <Icon className={`w-5 h-5 ${isHighlighted ? "text-white" : "text-[#71514F]"}`} />
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-1">{f.title}</h4>
                      <p className="text-xs text-[#71514F]/70 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.div
              variants={fadeInUp}
              className="bg-[#F3EFEA] border border-[#E3D0C2] rounded-3xl p-8 hover:shadow-xl hover:shadow-[#71514F]/5 transition-all duration-500 group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="bg-white p-3 rounded-2xl shadow-sm">
                  <Bot className="w-6 h-6 text-[#71514F]" />
                </div>
              </div>
              <h3 className="font-serif text-2xl mb-3 group-hover:text-[#71514F] transition-colors">Agent Framework</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Chat with the latest LLMs and also with the agents you build inside Lyzr Studio.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Deep Reasoning Engine", icon: Sparkles },
                  { name: "Search Query Generator", icon: Search },
                  { name: "HR Policy Coordinator", icon: Shield },
                  { name: "Lyzr Chat Assistant", icon: MessagesSquare },
                ].map(({ name, icon: Icon }) => (
                  <div
                    key={name}
                    className="h-20 bg-white border border-[#E3D0C2]/50 rounded-xl p-3 flex flex-col justify-between group-hover:border-[#71514F]/30 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#F3EFEA] border border-[#E3D0C2]/60 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#71514F]" />
                    </div>
                    <div className="text-[11px] font-medium leading-tight text-[#27272A]">
                      {name}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-white border border-[#E3D0C2] rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-[#71514F]/5 transition-all duration-500 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3D0C2]/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-700" />

              <div className="bg-[#F3EFEA] p-3 rounded-2xl shadow-sm w-fit mb-8">
                <BrainCircuit className="w-6 h-6 text-[#71514F]" />
              </div>
              <h3 className="font-serif text-2xl mb-3">Model Independence</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Switch between LLMs instantly. Avoid vendor lock-in and optimize for cost or performance dynamically.
              </p>
              <div className="bg-[#F3EFEA] rounded-xl p-4 border border-[#E3D0C2]/50">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground mb-3">
                  <span>Model Options</span>
                  <span className="text-[#71514F]">Active: GPT-4o</span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-white border border-[#71514F]/30 rounded-lg px-2 py-2">
                    <div className="text-[11px] font-semibold text-[#27272A] leading-tight">GPT-4o</div>
                    <div className="text-[10px] text-[#71514F]/70 leading-tight">OpenAI</div>
                  </div>
                  <div className="bg-white border border-[#E3D0C2]/60 rounded-lg px-2 py-2">
                    <div className="text-[11px] font-semibold text-[#27272A] leading-tight">Claude Opus 4.5</div>
                    <div className="text-[10px] text-[#71514F]/70 leading-tight">Anthropic</div>
                  </div>
                  <div className="bg-white border border-[#E3D0C2]/60 rounded-lg px-2 py-2">
                    <div className="text-[11px] font-semibold text-[#27272A] leading-tight">Sonar Pro</div>
                    <div className="text-[10px] text-[#71514F]/70 leading-tight">Perplexity</div>
                  </div>
                </div>
                <div className="h-2 w-full bg-[#E3D0C2]/30 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "75%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-[#71514F]"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="md:col-span-2 bg-[#F3EFEA] rounded-3xl p-8 md:p-12 text-[#27272A] relative overflow-hidden border border-[#E3D0C2]"
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-[#E3D0C2] bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#F3EFEA] border border-[#E3D0C2] flex items-center justify-center">
                        <UploadCloud className="w-4 h-4 text-[#71514F]" />
                      </div>
                      <div>
                        <div className="font-serif text-[#27272A] font-medium leading-[1.2] pb-2">Context Upload</div>
                        <div className="text-[#71514F]/70 text-xs leading-[1.45]">
                          Import prior conversation history from other models (ChatGPT, Claude, Gemini) to accelerate onboarding.
                        </div>
                      </div>
                    </div>
                    
                  </div>

                  <div className="text-xs text-[#71514F]/60 mb-3">Select a source to import from</div>

                  <div className="space-y-3">
                    <div className="rounded-2xl border border-[#E3D0C2] bg-[#F3EFEA]/40 px-4 py-3 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E3D0C2] flex items-center justify-center">
                        <img
                          src="/logos/openai-logo-1.svg"
                          alt="OpenAI"
                          className="w-6 h-6 object-contain"
                          style={{
                            filter:
                              "brightness(0) saturate(100%) invert(33%) sepia(13%) saturate(1115%) hue-rotate(316deg) brightness(94%) contrast(88%)",
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-[#27272A]">ChatGPT</div>
                        <div className="text-xs text-[#71514F]/60">Import your ChatGPT conversation history</div>
                      </div>
                      <div className="text-[11px] px-2 py-1 rounded-full bg-white border border-[#E3D0C2] text-[#71514F]">Active</div>
                    </div>

                    <div className="rounded-2xl border border-[#E3D0C2]/70 bg-white px-4 py-3 flex items-center gap-4 opacity-70">
                      <div className="w-10 h-10 rounded-xl bg-[#F3EFEA] border border-[#E3D0C2] flex items-center justify-center">
                        <img
                          src="/logos/anthropic-1.svg"
                          alt="Anthropic"
                          className="w-6 h-6 object-contain"
                          style={{
                            filter:
                              "brightness(0) saturate(100%) invert(33%) sepia(13%) saturate(1115%) hue-rotate(316deg) brightness(94%) contrast(88%)",
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-[#27272A]">Claude</div>
                        <div className="text-xs text-[#71514F]/60">Import your Claude conversation exports</div>
                      </div>
                      <div className="text-[11px] px-2 py-1 rounded-full bg-[#F3EFEA] border border-[#E3D0C2] text-[#71514F]/70">Coming soon</div>
                    </div>

                    <div className="rounded-2xl border border-[#E3D0C2]/70 bg-white px-4 py-3 flex items-center gap-4 opacity-70">
                      <div className="w-10 h-10 rounded-xl bg-[#F3EFEA] border border-[#E3D0C2] flex items-center justify-center">
                        <img
                          src="/logos/gemini-ai.svg"
                          alt="Gemini"
                          className="w-6 h-6 object-contain"
                          style={{
                            filter:
                              "brightness(0) saturate(100%) invert(33%) sepia(13%) saturate(1115%) hue-rotate(316deg) brightness(94%) contrast(88%)",
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-[#27272A]">Gemini</div>
                        <div className="text-xs text-[#71514F]/60">Import your Gemini chat history</div>
                      </div>
                      <div className="text-[11px] px-2 py-1 rounded-full bg-[#F3EFEA] border border-[#E3D0C2] text-[#71514F]/70">Coming soon</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E3D0C2] bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#F3EFEA] border border-[#E3D0C2] flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-[#71514F]" />
                      </div>
                      <div>
                        <div className="font-serif text-[#27272A] font-medium leading-[1.2] pb-4">Responsible AI</div>
                        <div className="text-[#71514F]/70 text-xs leading-[1.45] pb-5">
                          Enforce ethical AI usage with automated protections for content moderation, privacy, and compliance in your Lyzr agents.
                        </div>
                      </div>
                    </div>
                  
                  </div>

                

                  <div className="rounded-xl border border-[#E3D0C2]/70 bg-[#F3EFEA]/40 p-4">
                    <div className="flex items-center justify-between mb-7">
                      <div className="text-xs text-[#71514F]/70">Governance Diagram</div>
                      <div className="text-[11px] text-[#71514F]/50">Compliance • Bias • Explainability</div>
                    </div>
                    <div className="relative h-[120px] rounded-lg bg-white border border-[#E3D0C2] overflow-hidden">
                      <svg viewBox="0 0 420 160" className="absolute inset-0 w-full h-full">
                        <rect x="18" y="30" width="110" height="70" rx="14" fill="#F3EFEA" stroke="#E3D0C2" />
                        <rect x="292" y="30" width="110" height="70" rx="14" fill="#F3EFEA" stroke="#E3D0C2" />
                        <rect x="152" y="18" width="116" height="36" rx="18" fill="#71514F" fillOpacity="0.18" stroke="#71514F" strokeOpacity="0.35" />
                        <rect x="152" y="78" width="116" height="36" rx="18" fill="#FFFFFF" stroke="#E3D0C2" />
                        <path d="M128 65 L152 65" stroke="#71514F" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 6" />
                        <path d="M268 65 L292 65" stroke="#71514F" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 6" />
                        <path d="M210 54 L210 78" stroke="#71514F" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 6" />
                        <circle cx="210" cy="66" r="5" fill="#71514F" fillOpacity="0.35" />
                        <text x="210" y="42" textAnchor="middle" fontSize="12" fill="#4A2F2D" fillOpacity="0.95">Governance</text>
                        <text x="210" y="102" textAnchor="middle" fontSize="12" fill="#4A2F2D" fillOpacity="0.85">Agent Runtime</text>
                        <text x="73" y="70" textAnchor="middle" fontSize="12" fill="#4A2F2D" fillOpacity="0.75">Input</text>
                        <text x="347" y="70" textAnchor="middle" fontSize="12" fill="#4A2F2D" fillOpacity="0.75">Output</text>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

             
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white/50 border-t border-[#E3D0C2]">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4">Why Enterprises Choose Lyzr</h2>
            <p className="text-muted-foreground">A model-agnostic, enterprise AI workspace to chat with LLMs and agents—securely deployable in your VPC with easy context migration.</p>
          </div>

          <div className="flex flex-col lg:flex-row items-start gap-10">
            <div className="w-full lg:w-[42%] flex justify-center lg:justify-start">
              <RadarChart />
            </div>

            <div className="w-full lg:w-[58%]">
              <div className="rounded-2xl border border-[#E3D0C2] overflow-hidden">
                <table className="w-full table-fixed text-[11px] text-left">
                  <thead className="bg-[#F3EFEA] text-[#27272A] font-serif text-[10px] tracking-wider">
                    <tr>
                      <th className="px-3 py-3 font-medium w-[28%]">Feature</th>
                      <th className="px-2 py-3 font-medium text-center w-[18%]">LyzrGPT</th>
                      <th className="px-2 py-3 font-medium text-center w-[18%]">ChatGPT Enterprise</th>
                      <th className="px-2 py-3 font-medium text-center w-[18%]">Microsoft Copilot</th>
                      <th className="px-2 py-3 font-medium text-center w-[18%]">Gemini Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3D0C2]">
                    {[
                      {
                        feature: "Model-agnostic architecture",
                        lyzr: { s: "ok", t: "Multi-model, no lock-in" },
                        openai: { s: "no", t: "OpenAI-only" },
                        copilot: { s: "warn", t: "Mostly Azure/OpenAI" },
                        gemini: { s: "warn", t: "Gemini-first" },
                      },
                      {
                        feature: "Responsible AI guardrails",
                        lyzr: { s: "ok", t: "System + agent controls" },
                        openai: { s: "warn", t: "Platform-defined" },
                        copilot: { s: "warn", t: "Microsoft governance" },
                        gemini: { s: "warn", t: "Cloud-managed" },
                      },
                      {
                        feature: "Context upload & migration",
                        lyzr: { s: "ok", t: "Import vendor context" },
                        openai: { s: "no", t: "No portability" },
                        copilot: { s: "no", t: "MS ecosystem only" },
                        gemini: { s: "no", t: "Manual setup" },
                      },
                      {
                        feature: "Chat with AI agents",
                        lyzr: { s: "ok", t: "Specialized agents" },
                        openai: { s: "warn", t: "Single assistant" },
                        copilot: { s: "warn", t: "Product-embedded" },
                        gemini: { s: "warn", t: "Limited agents" },
                      },
                      {
                        feature: "Private deployment (VPC/on-prem)",
                        lyzr: { s: "ok", t: "VPC / on-prem" },
                        openai: { s: "no", t: "SaaS only" },
                        copilot: { s: "warn", t: "Azure dependent" },
                        gemini: { s: "no", t: "Google cloud only" },
                      },
                    ].map((row) => {
                      const IconFor = (s: string) => {
                        if (s === "ok") return Check;
                        if (s === "no") return X;
                        return AlertTriangle;
                      };

                      const colorFor = (s: string) => {
                        if (s === "ok") return "text-[#71514F]";
                        if (s === "no") return "text-[#4A2F2D]";
                        return "text-[#71514F]/70";
                      };

                      const Cell = ({ s, t }: { s: string; t: string }) => {
                        const I = IconFor(s);
                        return (
                          <div className="flex flex-col items-center gap-1">
                            <I className={`w-4 h-4 ${colorFor(s)}`} />
                            <div className="text-[10px] text-[#71514F]/70 text-center leading-tight">
                              {t}
                            </div>
                          </div>
                        );
                      };

                      return (
                        <tr key={row.feature} className="hover:bg-[#F3EFEA]/50 transition-colors">
                          <td className="px-3 py-3 font-medium text-[#27272A] leading-tight">{row.feature}</td>
                          <td className="px-2 py-3 text-center bg-[#E3D0C2]/10">
                            <Cell s={row.lyzr.s} t={row.lyzr.t} />
                          </td>
                          <td className="px-2 py-3 text-center">
                            <Cell s={row.openai.s} t={row.openai.t} />
                          </td>
                          <td className="px-2 py-3 text-center">
                            <Cell s={row.copilot.s} t={row.copilot.t} />
                          </td>
                          <td className="px-2 py-3 text-center">
                            <Cell s={row.gemini.s} t={row.gemini.t} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#71514F] text-[#F3EFEA] py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none" />

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#E3D0C2] font-bold tracking-[0.2em] text-xs uppercase mb-6 block">Join the select few</span>
            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">
              Ready to Transform Your <br />Customer Experience?
            </h2>
            <p className="text-[#E3D0C2]/80 text-lg mb-12 max-w-2xl mx-auto font-light">
              Schedule a personalized consultation with our AI architects to map out your enterprise automation strategy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <LeadFormDialog type="demo">
                <Button size="lg" className="bg-[#F3EFEA] text-[#71514F] hover:bg-white text-base px-8 py-6 rounded-xl font-medium shadow-xl shadow-black/10">
                  Schedule a Demo
                </Button>
              </LeadFormDialog>
              <LeadFormDialog type="contact">
                <Button variant="outline" size="lg" className="border-[#E3D0C2] text-[#E3D0C2] hover:bg-[#E3D0C2] hover:text-[#71514F] bg-transparent text-base px-8 py-6 rounded-xl">
                  Contact Sales
                </Button>
              </LeadFormDialog>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-8 md:gap-16 text-sm text-[#E3D0C2]/60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Enterprise Security
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4" /> 24/7 Dedicated Support
              </div>
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4" /> Custom Agent Training
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
