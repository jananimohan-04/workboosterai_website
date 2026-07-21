import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Mail, 
  Phone, 
  MapPin,
  Users,
  Code2,
  Database,
  TerminalSquare,
  Server,
  Layers,
  Brain,
  Rocket,
  Building2,
  Globe
} from "lucide-react";
import logo from "@/assets/logo.png";

const DedicatedAITeams = () => {
  const resources = [
    { title: "AI Engineers", icon: Brain },
    { title: "Machine Learning Engineers", icon: Server },
    { title: "Python Developers", icon: Code2 },
    { title: "Data Engineers", icon: Database },
    { title: "Prompt Engineers", icon: TerminalSquare },
    { title: "GenAI Developers", icon: Brain },
    { title: "MLOps Engineers", icon: Layers },
    { title: "Full Stack Developers", icon: Code2 },
    { title: "DevOps Engineers", icon: Server },
    { title: "Technical Architects", icon: Building2 }
  ];

  const models = [
    { title: "Dedicated Resource", icon: Users },
    { title: "Dedicated Team", icon: Users },
    { title: "Project-Based Development", icon: Rocket },
    { title: "Staff Augmentation", icon: Users },
    { title: "Offshore Development Center", icon: Globe }
  ];

  return (
    <div className="min-h-screen pt-16 bg-slate-50 text-slate-900 font-sans selection:bg-[#3c59e7] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-20 pb-16 relative overflow-hidden border-b border-slate-100">
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="max-w-4xl space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="text-xs font-bold text-[#3c59e7] tracking-widest uppercase mb-4">
                AI Development Outsourcing & IT Staffing
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#131f4e] tracking-tight leading-tight uppercase">
                Extend Your Team with <br />
                <span className="text-[#3c59e7]">Experienced AI Engineers.</span>
              </h1>
              <div className="w-16 h-1.5 bg-[#3c59e7] rounded-full mt-6" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-base md:text-lg text-slate-700 leading-relaxed max-w-3xl pt-6 font-medium"
            >
              <p className="font-bold text-[#3c59e7] text-xl">
                Need AI expertise without long hiring cycles?
              </p>
              <p>
                Our dedicated AI engineers work as an extension of your internal team. Whether you need a single AI developer or a complete engineering team, we provide experienced professionals who can quickly contribute to your projects.
              </p>
              <p>
                We support startups, software companies, and enterprises with flexible engagement models that reduce hiring costs while accelerating delivery.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. RESOURCES GRID */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Resources Available
            </h2>
            <div className="w-16 h-1 bg-[#3c59e7] mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {resources.map((item, index) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={index} delay={index * 0.05}>
                  <div className="group bg-slate-50 border border-slate-100 rounded-2xl p-6 h-full flex flex-col items-center text-center hover:bg-white hover:shadow-xl hover:border-[#3c59e7]/30 transition-all duration-300">
                    <div className="w-14 h-14 rounded-full bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-800 tracking-wider leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ENGAGEMENT MODELS */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Engagement Models
            </h2>
            <div className="w-16 h-1 bg-[#3c59e7] mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {models.map((model, index) => {
              const Icon = model.icon;
              return (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow h-full">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    <p className="font-bold text-slate-800 text-sm md:text-base leading-snug">
                      {model.title}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="bg-gradient-to-r from-[#131f4e] to-[#1a4bc5] text-white rounded-3xl p-10 md:p-14 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight uppercase">
              Need to scale your team?
            </h3>
            <p className="text-blue-100 font-medium">
              Tell us about your project requirements, and we'll match you with the right engineers.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button className="bg-white text-[#1a4bc5] hover:bg-slate-100 font-bold h-12 px-8 rounded-full" asChild>
              <Link to="/contact">
                Hire AI Engineers
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 items-center text-center md:text-left">
            <div className="md:col-span-2 grid sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[#3c59e7]">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase">Email</h4>
                  <p className="text-xs font-semibold text-slate-700">sales@workboosterai.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[#3c59e7]">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase">Phone</h4>
                  <p className="text-xs font-semibold text-slate-700">+91 8122784236</p>
                </div>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[#3c59e7]">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase">Location</h4>
                  <p className="text-xs font-semibold text-slate-700">Chennai, India</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                  WorkBooster<span className="text-[#3c59e7]">AI</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                AI Strategy. Real Results.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default DedicatedAITeams;
