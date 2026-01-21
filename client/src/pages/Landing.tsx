import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  Search, 
  Bot, 
  Database, 
  ShieldCheck, 
  Cpu,
  BrainCircuit,
  Network
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { RadarChart } from "@/components/RadarChart";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Landing() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="min-h-screen bg-[#F3EFEA] text-[#27272A] selection:bg-[#71514F]/20 overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Decorative background elements - extremely subtle */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#E3D0C2]/20 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="bg-[#E3D0C2]/30 text-[#71514F] text-xs font-bold tracking-[0.2em] px-3 py-1 rounded-full uppercase border border-[#E3D0C2]">
                LyzrGPT Enterprise
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-8 text-[#27272A]"
            >
              Model Agnostic <br/>
              <span className="text-[#71514F] italic">Secure</span> Enterprise AI
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 font-light leading-relaxed"
            >
              The only enterprise agent framework designed for data privacy, compliance, and complete model independence. Your data never leaves your environment.
            </motion.p>

            {/* Interactive Fake Search Bar */}
            <motion.div 
              variants={fadeInUp}
              className="w-full max-w-2xl relative group mb-20"
            >
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground group-hover:text-[#71514F] transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Ask your enterprise data anything..."
                className="w-full py-4 pl-12 pr-4 bg-white/50 border border-[#E3D0C2] rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#71514F]/10 focus:border-[#71514F] transition-all duration-300 placeholder:text-muted-foreground/60"
                readOnly
              />
              <div className="absolute inset-y-0 right-2 flex items-center">
                <Button size="sm" className="bg-[#71514F] hover:bg-[#5a403e] text-white rounded-xl h-10 px-6">
                  Generate
                </Button>
              </div>
            </motion.div>

            {/* Floating Model Pills */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="flex flex-wrap justify-center gap-3 md:gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
            >
              {["OpenAI", "Anthropic", "Cohere", "Meta Llama", "Mistral", "Google Gemini"].map((model, i) => (
                <motion.div
                  key={model}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: i * 0.5 
                  }}
                  className="px-4 py-2 bg-white/40 border border-[#E3D0C2] rounded-full text-xs font-medium tracking-wide"
                >
                  {model}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-24 px-6 bg-white/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Card A: Agent Gallery */}
            <motion.div 
              variants={fadeInUp}
              className="bg-[#F3EFEA] border border-[#E3D0C2] rounded-3xl p-8 hover:shadow-xl hover:shadow-[#71514F]/5 transition-all duration-500 group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="bg-white p-3 rounded-2xl shadow-sm">
                  <Bot className="w-6 h-6 text-[#71514F]" />
                </div>
                <ArrowRight className="w-5 h-5 text-[#E3D0C2] group-hover:text-[#71514F] group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="font-serif text-2xl mb-3 group-hover:text-[#71514F] transition-colors">Agent Framework</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Deploy specialized autonomous agents for Sales, HR, Marketing, and Data Analytics in minutes.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-20 bg-white border border-[#E3D0C2]/50 rounded-xl p-3 flex flex-col justify-end group-hover:border-[#71514F]/30 transition-colors">
                    <div className="w-8 h-1 bg-[#E3D0C2] rounded-full mb-2 group-hover:bg-[#71514F]/40" />
                    <div className="w-16 h-1 bg-[#E3D0C2]/50 rounded-full" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card B: Model Selector */}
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
                <div className="flex justify-between items-center text-xs font-medium text-muted-foreground mb-2">
                  <span>Current Model</span>
                  <span className="text-[#71514F]">GPT-4o</span>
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

            {/* Card C: Visual */}
            <motion.div 
              variants={fadeInUp}
              className="md:col-span-2 bg-[#27272A] rounded-3xl p-8 md:p-12 text-[#F3EFEA] relative overflow-hidden"
            >
              <div className="relative z-10 max-w-xl">
                <div className="bg-[#71514F]/20 p-3 rounded-2xl w-fit mb-6 border border-[#71514F]/30">
                  <ShieldCheck className="w-6 h-6 text-[#F3EFEA]" />
                </div>
                <h3 className="font-serif text-3xl md:text-4xl mb-4">Enterprise-Grade Security</h3>
                <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
                  Your data stays in your cloud. Lyzr is fully containerized and deployable via Docker or Kubernetes in your VPC. No data ever touches our servers.
                </p>
                <div className="flex gap-4">
                  <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 text-sm backdrop-blur-sm">SOC 2 Type II</div>
                  <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 text-sm backdrop-blur-sm">GDPR Ready</div>
                  <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 text-sm backdrop-blur-sm">HIPAA Compliant</div>
                </div>
              </div>
              
              {/* Abstract mesh graphic */}
              <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none">
                 <svg viewBox="0 0 200 200" className="w-full h-full">
                    <path fill="#71514F" d="M45.7,-76.3C58.9,-69.3,69.1,-58.3,77.3,-46.3C85.5,-34.3,91.7,-21.3,90.6,-8.8C89.5,3.7,81.1,15.7,72.4,27.1C63.7,38.5,54.7,49.3,44.2,58.3C33.7,67.3,21.7,74.5,9.2,76.3C-3.3,78.1,-16.3,74.5,-28.4,68.3C-40.5,62.1,-51.7,53.3,-61.4,42.6C-71.1,31.9,-79.3,19.3,-80.7,5.9C-82.1,-7.5,-76.7,-21.7,-68.1,-33.5C-59.5,-45.3,-47.7,-54.7,-35.8,-62.3C-23.9,-69.9,-11.9,-75.7,1.4,-77.9C14.7,-80.1,29.4,-78.7,45.7,-76.3Z" transform="translate(100 100)" />
                 </svg>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* RESPONSIBLE AI SECTION */}
      <section className="py-24 bg-[#F3EFEA] relative border-t border-[#E3D0C2]">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/3">
              <span className="text-[#71514F] font-bold tracking-widest text-xs uppercase mb-4 block">Architecture</span>
              <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#27272A]">The Data Airlock</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We've re-engineered the AI stack to ensure absolute separation between your proprietary data and external LLM providers.
              </p>
              <ul className="space-y-4">
                {[
                  "PII Redaction before inference",
                  "Local Vector Store deployment",
                  "Role-based Access Control (RBAC)",
                  "Full Audit Logging"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#71514F]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-white p-6 rounded-2xl border border-[#E3D0C2] shadow-sm h-64 flex flex-col items-center justify-center text-center group hover:border-[#71514F] transition-colors">
                 <Database className="w-10 h-10 text-[#E3D0C2] mb-4 group-hover:text-[#71514F] transition-colors" />
                 <h4 className="font-serif text-lg mb-2">On-Premise Data</h4>
                 <p className="text-xs text-muted-foreground">Your vector databases remain within your firewall.</p>
               </div>
               <div className="bg-white p-6 rounded-2xl border border-[#E3D0C2] shadow-sm h-64 flex flex-col items-center justify-center text-center group hover:border-[#71514F] transition-colors mt-0 md:mt-12">
                 <Network className="w-10 h-10 text-[#E3D0C2] mb-4 group-hover:text-[#71514F] transition-colors" />
                 <h4 className="font-serif text-lg mb-2">Secure Gateway</h4>
                 <p className="text-xs text-muted-foreground">API traffic is sanitized and logged before leaving.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON SECTION */}
      <section className="py-24 bg-white/50 border-t border-[#E3D0C2]">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4">Why Enterprises Choose Lyzr</h2>
            <p className="text-muted-foreground">Beyond basic chatbots—building comprehensive cognitive architectures.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 flex justify-center">
              <RadarChart />
            </div>
            
            <div className="w-full md:w-1/2">
              <div className="overflow-hidden rounded-2xl border border-[#E3D0C2]">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F3EFEA] text-[#27272A] font-serif uppercase text-xs tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-medium">Feature</th>
                      <th className="px-6 py-4 font-medium text-muted-foreground">Standard AI Wrapper</th>
                      <th className="px-6 py-4 font-bold text-[#71514F] bg-[#E3D0C2]/30">Lyzr Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3D0C2]">
                    {[
                      ["Data Privacy", "Shared Infrastructure", "100% Private VPC"],
                      ["Model Selection", "Vendor Locked", "Full Agnosticism"],
                      ["Customization", "Limited Prompts", "Full Code Access"],
                      ["Deployment", "SaaS Only", "Docker / K8s"],
                      ["Support", "Email / Ticket", "Dedicated Engineer"]
                    ].map(([feature, bad, good], i) => (
                      <tr key={i} className="hover:bg-[#F3EFEA]/50 transition-colors">
                        <td className="px-6 py-4 font-medium">{feature}</td>
                        <td className="px-6 py-4 text-muted-foreground">{bad}</td>
                        <td className="px-6 py-4 font-medium text-[#71514F] bg-[#E3D0C2]/10">{good}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#71514F] text-[#F3EFEA] py-24 px-6 relative overflow-hidden">
        {/* Texture overlay */}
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
              Ready to Transform Your <br/>Customer Experience?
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

      {/* FOOTER */}
      <footer className="bg-[#27272A] text-[#F3EFEA]/60 py-16 px-6 border-t border-white/5">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <span className="font-serif text-2xl font-bold text-[#F3EFEA]">Lyzr</span>
            <p className="text-sm leading-relaxed max-w-xs">
              Building the next generation of model-agnostic, privacy-first enterprise AI agents.
            </p>
          </div>
          
          <div>
            <h4 className="text-[#F3EFEA] font-medium mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Agents</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">SDKs</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Integrations</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Security</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#F3EFEA] font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Blog</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#F3EFEA] font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-[#71514F] cursor-pointer transition-colors">Cookie Policy</li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto max-w-6xl mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2026 Lyzr AI Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             {/* Social placeholders */}
             <span className="hover:text-white cursor-pointer">Twitter</span>
             <span className="hover:text-white cursor-pointer">LinkedIn</span>
             <span className="hover:text-white cursor-pointer">GitHub</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
