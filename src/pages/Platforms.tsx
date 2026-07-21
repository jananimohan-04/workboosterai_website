import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Ship, 
  Plane, 
  Truck, 
  Warehouse, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Clock, 
  DollarSign, 
  Check, 
  Eye, 
  Activity, 
  TrendingUp, 
  Maximize2, 
  Server, 
  Database, 
  Layers, 
  ArrowRight, 
  Bot, 
  Cpu,
  Boxes,
  FileSpreadsheet
} from "lucide-react";
import logo from "@/assets/logo.png";
import heroDash from "@/assets/transport-banner.jpg";
import dhiCreativeLogo from "@/assets/dhi-creative-logo.jpg";
import kssRoadwaysLogo from "@/assets/kss-roadways-logo.jpg";

const Platforms = () => {
  const integrationSystems = [
    { name: "ERP", icon: Database, desc: "Enterprise Resource Planning systems" },
    { name: "Transportation Management System (TMS)", icon: Truck, desc: "Route optimization & carrier tracking" },
    { name: "Warehouse Management System (WMS)", icon: Warehouse, desc: "Inventory control & storage logistics" },
    { name: "Customs Software", icon: ShieldCheck, desc: "Brokerage entry & compliance portals" }
  ];

  const businessImpacts = [
    {
      title: "Processing Turnaround Time (TAT)",
      description: "Reduce manual effort and accelerate operational workflows.",
      metric: "Up to 40% Faster Processing",
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "border-blue-100"
    },
    {
      title: "Operational Productivity",
      description: "Empower your existing team with AI-assisted operations and intelligent automation.",
      metric: "Up to 50% Higher Productivity",
      icon: Zap,
      color: "text-amber-500",
      bg: "bg-amber-50",
      border: "border-amber-100"
    },
    {
      title: "Operational Cost & Accuracy",
      description: "Lower operational costs while improving processing accuracy and compliance.",
      metric: "Up to 30% Lower Cost",
      metricSecondary: "98%+ Accuracy",
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      border: "border-emerald-100"
    }
  ];

  const whyChooseLogiCopilot = [
    "Works with your existing ERP, TMS, WMS & Customs systems",
    "Automates repetitive operational tasks",
    "AI-powered assistance for operations teams",
    "Reduces processing turnaround time (TAT)",
    "Increases operational productivity",
    "Lowers operational costs",
    "Improves operational accuracy & compliance"
  ];

  const solutionModules = [
    { name: "Customs Clearance", icon: ShieldCheck },
    { name: "Freight Forwarding", icon: Layers },
    { name: "Air Freight Operations", icon: Plane },
    { name: "Ocean Freight Operations", icon: Ship },
    { name: "Full Truck Load (FTL)", icon: Truck },
    { name: "Warehouse Operations", icon: Warehouse },
    { name: "Transport Operations", icon: Boxes }
  ];

  const enterprisePillars = [
    {
      title: "Intelligent Automation",
      desc: "Automate routine operational processes with AI.",
      icon: Bot,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Real-Time Visibility",
      desc: "Monitor operations and receive actionable insights.",
      icon: Eye,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Continuous Improvement",
      desc: "AI learns and improves operational efficiency over time.",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: "Enterprise Scale",
      desc: "Deploy across multiple branches, teams, and business units.",
      icon: Maximize2,
      color: "from-orange-500 to-amber-600"
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-slate-50 text-slate-900 font-sans selection:bg-[#3c59e7] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-50/80 to-white pt-24 pb-16 relative overflow-hidden border-b border-slate-200">
        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto pt-8">
            
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-3 flex flex-col items-center"
            >
              {/* Logo and Subtitle block */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#092285] rounded-full flex items-center justify-center shadow-lg relative overflow-hidden">
                  {/* CSS compass approximation */}
                  <div className="absolute w-8 h-8 border-4 border-white rounded-full"></div>
                  <div className="absolute w-12 h-1 bg-white transform rotate-45"></div>
                  <div className="absolute w-3 h-3 bg-white rounded-full z-10"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#092285] tracking-tight">
                  LogiCopilot
                </h2>
              </div>
              <div className="text-sm md:text-base font-semibold text-slate-700 uppercase tracking-widest">
                — The AI Operations Copilot for Logistics —
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 mt-10"
            >
              {/* Main Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-[#131f4e] tracking-tight leading-[1.1] uppercase">
                AUTOMATE YOUR ENTIRE <br />
                LOGISTICS OPERATION <span className="text-[#1a4bc5]">WITH AI.</span>
              </h1>
              
              {/* Sub Headline */}
              <p className="text-lg md:text-xl text-[#131f4e] leading-snug font-bold max-w-2xl mx-auto">
                LogiCopilot works alongside your existing ERP, TMS, WMS, and freight management systems to automate repetitive operations, reduce delays, and help your team process more shipments.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4 mt-10"
            >
              <Button className="bg-[#1a4bc5] hover:bg-[#12389e] text-white font-bold h-12 px-8 shadow-md rounded-md" asChild>
                <Link to="/automation-opportunities">
                  Access LogiCopilot
                </Link>
              </Button>
              <Button variant="outline" className="border-slate-300 text-[#1a4bc5] hover:bg-blue-50 font-bold h-12 px-8 shadow-sm rounded-md" asChild>
                <Link to="/contact">
                  Request a demo
                </Link>
              </Button>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. MEASURABLE BUSINESS IMPACT */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* Section Header */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="h-px bg-[#1a2b88]/20 flex-1 max-w-[200px]"></div>
            <h2 className="text-xl md:text-2xl font-black text-[#1a2b88] tracking-widest uppercase text-center">
              Measurable Business Impact
            </h2>
            <div className="h-px bg-[#1a2b88]/20 flex-1 max-w-[200px]"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Card 1: Processing TAT */}
            <AnimatedSection delay={0.1}>
              <div className="bg-[#f8fbff] rounded-3xl p-8 h-full flex flex-col items-center text-center border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 w-full justify-start mb-6">
                  <div className="w-14 h-14 rounded-full bg-[#1a4bc5] text-white flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Clock size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-black text-[#1a4bc5] text-lg leading-tight text-left">
                    PROCESSING<br />TURNAROUND TIME (TAT)
                  </h3>
                </div>
                
                <p className="text-slate-700 font-semibold mb-2">Reduce turnaround time by</p>
                <div className="text-[#1a4bc5] font-black uppercase tracking-tight flex flex-col items-center mb-8">
                  <span className="text-xl">UP TO</span>
                  <span className="text-7xl leading-none my-1">40%</span>
                  <span className="text-xl">FASTER</span>
                </div>

                <div className="mt-auto w-full flex flex-col items-center">
                  {/* Decorative Bar Chart Down */}
                  <div className="flex items-end gap-2 h-16 mb-6 opacity-80">
                    <div className="w-4 h-16 bg-blue-400 rounded-t-sm"></div>
                    <div className="w-4 h-12 bg-blue-400 rounded-t-sm"></div>
                    <div className="w-4 h-8 bg-blue-400 rounded-t-sm"></div>
                    <div className="w-4 h-5 bg-blue-400 rounded-t-sm relative">
                      <ArrowRight size={20} className="absolute -bottom-3 -right-4 text-[#1a4bc5] transform rotate-45 stroke-[3]" />
                    </div>
                  </div>
                  <p className="text-[#1a4bc5] font-bold text-sm">
                    Faster processing. Happier customers.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 2: Operational Productivity */}
            <AnimatedSection delay={0.2}>
              <div className="bg-[#f4fcf7] rounded-3xl p-8 h-full flex flex-col items-center text-center border border-green-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 w-full justify-start mb-6">
                  <div className="w-14 h-14 rounded-full bg-[#10893e] text-white flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Activity size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-black text-[#10893e] text-lg leading-tight text-left">
                    OPERATIONAL<br />PRODUCTIVITY
                  </h3>
                </div>
                
                <p className="text-slate-700 font-semibold mb-2">Improve productivity by</p>
                <div className="text-[#10893e] font-black uppercase tracking-tight flex flex-col items-center mb-8">
                  <span className="text-xl">UP TO</span>
                  <span className="text-7xl leading-none my-1">50%</span>
                  <span className="text-lg leading-tight">HIGHER<br />PRODUCTIVITY</span>
                </div>

                <div className="mt-auto w-full flex flex-col items-center">
                  {/* Decorative Bar Chart Up */}
                  <div className="flex items-end gap-2 h-16 mb-6 opacity-80 relative">
                    <div className="w-4 h-5 bg-green-500 rounded-t-sm"></div>
                    <div className="w-4 h-8 bg-green-500 rounded-t-sm"></div>
                    <div className="w-4 h-12 bg-green-500 rounded-t-sm"></div>
                    <div className="w-4 h-16 bg-green-500 rounded-t-sm"></div>
                    <svg className="absolute -top-2 left-0 w-full h-full text-[#10893e] overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d="M 0 80 Q 40 60 90 20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                      <polygon points="90,10 100,20 85,25" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="text-[#10893e] font-bold text-sm">
                    Do more with the same team.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 3: Operational Cost & Accuracy */}
            <AnimatedSection delay={0.3}>
              <div className="bg-[#fbf7ff] rounded-3xl p-8 h-full flex flex-col items-center text-center border border-purple-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 w-full justify-start mb-6">
                  <div className="w-14 h-14 rounded-full bg-[#52259b] text-white flex items-center justify-center flex-shrink-0 shadow-inner">
                    <DollarSign size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-black text-[#52259b] text-lg leading-tight text-left">
                    OPERATIONAL<br />COST & ACCURACY
                  </h3>
                </div>
                
                <p className="text-slate-700 font-semibold mb-2">Lower operational cost by</p>
                <div className="text-[#52259b] font-black uppercase tracking-tight flex flex-col items-center mb-8">
                  <span className="text-xl">UP TO</span>
                  <span className="text-7xl leading-none my-1">30%</span>
                  <span className="text-xl">LOWER COST</span>
                </div>

                <div className="mt-auto w-full flex flex-col items-center">
                  <div className="flex items-center gap-4 mb-6">
                    {/* Decorative Coins/Accuracy */}
                    <div className="flex flex-col items-center justify-center opacity-80">
                       <Database size={32} className="text-slate-500" />
                       <ArrowRight size={20} className="text-[#52259b] transform rotate-45 stroke-[3] mt-1" />
                    </div>
                    <div className="text-left flex flex-col">
                      <span className="text-3xl font-black text-[#52259b] leading-none">98%+</span>
                      <span className="text-xs font-bold text-[#52259b] uppercase">Accuracy</span>
                    </div>
                  </div>
                  <p className="text-[#52259b] font-bold text-sm">
                    Lower cost. Fewer errors. Better compliance.
                  </p>
                </div>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* 1.5 CLIENTS SECTION */}
      <section className="py-12 bg-white border-b border-slate-100 relative z-20">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-8">
            Loved by India's famous startups and world renowned brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <a href="https://www.kssroadways.com/" target="_blank" rel="noopener noreferrer" className="transition-transform hover:scale-105">
              <img src={kssRoadwaysLogo} alt="KSS Roadways" className="h-10 md:h-14 object-contain" />
            </a>
            
            <a href="https://www.ntaindia.net/" target="_blank" rel="noopener noreferrer" className="font-black text-2xl md:text-3xl tracking-tighter text-[#6ccde3] hover:text-[#4bbde3] transition-all hover:scale-105">
              NTA
            </a>
            
            <a href="http://www.4slogistics.com/" target="_blank" rel="noopener noreferrer" className="font-extrabold text-xl md:text-2xl text-[#f37021] hover:text-[#d36011] transition-all hover:scale-105 flex items-center gap-1">
              <span className="text-3xl font-black">4S</span> Logisticsolutions
            </a>
          </div>
        </div>
      </section>

      {/* 2. WORKS WITH YOUR EXISTING SYSTEMS */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Works With Your Existing Systems
            </h2>
            <div className="w-24 h-1 bg-[#3c59e7] mx-auto rounded-full" />
            <p className="text-slate-600 text-sm font-medium pt-2 max-w-xl mx-auto">
              LogiCopilot seamlessly integrates with your existing technology stack.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrationSystems.map((sys, idx) => {
              const Icon = sys.icon;
              return (
                <AnimatedSection key={sys.name} delay={idx * 0.1}>
                  <div className="group border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-[#3c59e7]/30 hover:shadow-xl rounded-2xl p-6 transition-all duration-300 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] group-hover:scale-110 transition-transform duration-350 shadow-inner">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">{sys.name}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{sys.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-indigo-50/80 border border-indigo-100/50 text-[#3c59e7] font-extrabold text-xs px-6 py-2.5 rounded-full shadow-sm tracking-wider uppercase">
              No replacement. Just intelligence.
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE LOGICOPILOT? & SOLUTION MODULES */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Why Choose */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#3c59e7] text-white py-3 px-6 rounded-xl font-bold tracking-wider text-sm inline-block w-full text-center md:text-left shadow-sm">
                WHY CHOOSE LOGICOPILOT?
              </div>

              <div className="space-y-4">
                {whyChooseLogiCopilot.map((benefit, idx) => (
                  <AnimatedSection key={idx} delay={idx * 0.05} className="flex items-center gap-3 text-slate-700 text-xs font-semibold">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 shadow-inner">
                      <Check size={12} className="stroke-[3]" />
                    </div>
                    <span>{benefit}</span>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            {/* Right Column: Solution Modules */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#3c59e7] text-white py-3 px-6 rounded-xl font-bold tracking-wider text-sm inline-block w-full text-center md:text-left shadow-sm">
                BUILT FOR EVERY LOGISTICS OPERATION
              </div>

              <div className="space-y-4">
                <p className="text-slate-650 text-xs leading-relaxed font-semibold">
                  LogiCopilot is a configurable AI platform that supports multiple logistics operations through specialized AI solution modules.
                </p>

                <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                  {solutionModules.map((mod, idx) => {
                    const Icon = mod.icon;
                    return (
                      <div key={mod.name} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/60 rounded-xl hover:shadow-md transition-all">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] flex-shrink-0">
                          <Icon size={16} />
                        </div>
                        <span className="text-xs font-bold text-slate-800">{mod.name}</span>
                      </div>
                    );
                  })}
                </div>

                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed pt-2">
                  Each solution works on the same LogiCopilot platform, allowing logistics companies to deploy AI across different operational functions while maintaining a single, integrated experience.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. ENTERPRISE AI PILLARS */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Enterprise AI Platform
            </h2>
            <div className="w-24 h-1 bg-[#3c59e7] mx-auto rounded-full" />
            <p className="text-slate-600 text-sm font-medium pt-2 max-w-2xl mx-auto">
              LogiCopilot continuously learns from your operations to automate repetitive tasks, provide real-time operational assistance, and help your teams make better decisions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {enterprisePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <AnimatedSection key={pillar.title} delay={idx * 0.1}>
                  <div className="relative group bg-white border border-slate-150 rounded-2xl p-6 flex flex-col justify-between h-full shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3c59e7] to-indigo-600" />
                    
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] group-hover:rotate-6 transition-transform">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">{pillar.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DUAL CTA GRADIENT BANNER */}
      <section className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 grid md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
          
          {/* Left Column: Text */}
          <div className="space-y-4 pr-0 md:pr-8">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight uppercase">
              Automate More. <br />
              Process Faster. <br />
              Scale Smarter.
            </h2>
            <p className="text-slate-350 text-xs md:text-sm leading-relaxed pt-2">
              LogiCopilot is your AI partner for modern logistics operations—helping your business improve productivity, reduce costs, and scale efficiently while leveraging the systems you already have.
            </p>
          </div>

          {/* Right Column: Actions */}
          <div className="space-y-6 pt-6 md:pt-0 pl-0 md:pl-8 flex flex-col justify-center">
            <p className="text-indigo-400 font-bold text-sm tracking-wider uppercase">
              READY TO INTRODUCE LOGICOPILOT TO YOUR OPERATIONS?
            </p>
            <div>
              <Button className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white font-bold h-12 px-8" asChild>
                <Link to="/automation-opportunities">
                  Book a Free Consultation
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* 7. BRAGGING FOOTER / LOGO DETAILS */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                  WorkBooster<span className="text-[#3c59e7]">AI</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Logistics Intelligence. Accelerated.
              </p>
            </div>
            
            <div className="flex gap-6 text-xs text-slate-500 font-semibold">
              <Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
              <span>•</span>
              <Link to="/solutions/ai-consulting" className="hover:text-primary transition-colors">AI Business Assessment</Link>
              <span>•</span>
              <Link to="/about" className="hover:text-primary transition-colors">Our Story</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Platforms;
