import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Mail, 
  Phone, 
  MapPin,
  Bot,
  BrainCircuit,
  FileText,
  Search,
  BookOpen,
  LineChart,
  Target,
  Image as ImageIcon,
  Sparkles,
  MessageSquare
} from "lucide-react";
import logo from "@/assets/logo.png";

const CustomAISolutions = () => {
  const capabilities = [
    { title: "AI Chatbots", icon: MessageSquare },
    { title: "AI Copilots", icon: Bot },
    { title: "Document Intelligence", icon: FileText },
    { title: "OCR & Data Extraction", icon: Search },
    { title: "Knowledge Base Assistants", icon: BookOpen },
    { title: "Predictive Analytics", icon: LineChart },
    { title: "AI Search", icon: Search },
    { title: "Recommendation Engines", icon: Target },
    { title: "Computer Vision", icon: ImageIcon },
    { title: "Generative AI Applications", icon: Sparkles }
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
                Custom AI Solutions
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#131f4e] tracking-tight leading-tight uppercase">
                AI Built Specifically <br />
                <span className="text-[#3c59e7]">For Your Business.</span>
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
                Every business is different. Off-the-shelf AI tools rarely solve unique operational challenges.
              </p>
              <p>
                We design and build custom AI applications tailored to your workflows, industry, and business goals. From intelligent assistants and document AI to predictive analytics and workflow automation, every solution is developed around your requirements.
              </p>
              <p>
                Whether you need a customer-facing AI assistant or an internal productivity platform, we create scalable AI solutions that deliver measurable business value.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES GRID */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Custom AI Capabilities
            </h2>
            <div className="w-16 h-1 bg-[#3c59e7] mt-4 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {capabilities.map((item, index) => {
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

      {/* 3. CTA */}
      <section className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="bg-gradient-to-r from-[#131f4e] to-[#1a4bc5] text-white rounded-3xl p-10 md:p-14 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight uppercase">
              Ready to build custom AI?
            </h3>
            <p className="text-blue-100 font-medium">
              Tell us about your unique challenges, and our engineering team will design a solution tailored to your exact needs.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button className="bg-white text-[#1a4bc5] hover:bg-slate-100 font-bold h-12 px-8 rounded-full" asChild>
              <Link to="/contact">
                Talk to an Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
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

export default CustomAISolutions;
