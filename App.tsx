import { useState, useEffect, FormEvent } from "react";
import { motion } from "motion/react";
import { 
  Brain, 
  History, 
  Book, 
  Fish, 
  Layout, 
  Terminal, 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUpRight, 
  ChevronRight,
  Sparkles,
  Target,
  GraduationCap,
  Microscope,
  BookOpen,
  Sun,
  Moon,
  Facebook
} from "lucide-react";

const SectionHeader = ({ label, title, description }: { label: string; title: string; description?: string }) => (
  <div className="mb-12">
    <span className="section-label">{label}</span>
    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-4 dark:text-white">{title}</h2>
    {description && <p className="text-black/60 dark:text-white/60 max-w-xl text-lg">{description}</p>}
  </div>
);

const InterestCard = ({ icon: Icon, title, description, color }: { icon: any; title: string; description: string; color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-6 flex flex-col gap-4 group cursor-default"
  >
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white shadow-lg`}>
      <Icon size={24} />
    </div>
    <div>
      <h3 className="font-bold text-lg mb-1 dark:text-white">{title}</h3>
      <p className="text-sm text-black/50 dark:text-white/50 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const FuturePlanItem = ({ icon: Icon, title, status }: { icon: any; title: string; status?: string }) => (
  <div className="flex items-center justify-between p-3 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors group cursor-pointer">
    <div className="flex items-center gap-3">
      <div className="text-black/40 dark:text-white/40 group-hover:text-black/80 dark:group-hover:text-white/80 transition-colors">
        <Icon size={18} />
      </div>
      <span className="text-sm font-medium dark:text-white/90">{title}</span>
    </div>
    {status && <span className="text-[10px] uppercase tracking-wider font-bold text-black/30 dark:text-white/30 group-hover:text-black/60 dark:group-hover:text-white/60">{status}</span>}
    <ChevronRight size={14} className="text-black/20 dark:text-white/20 group-hover:text-black/60 dark:group-hover:text-white/60" />
  </div>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus({ success: true, message: "Message sent! I'll get back to you soon." });
        setFormState({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus({ success: false, message: result.error || "Failed to send message." });
      }
    } catch (error) {
      setSubmitStatus({ success: false, message: "An error occurred. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/50 dark:bg-black/50 backdrop-blur-xl border-b border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif font-bold text-xl tracking-tight dark:text-white">Limon Hasan.</span>
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Interests', 'Future Plan', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-medium text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="bg-black dark:bg-white text-white dark:text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-black/80 dark:hover:bg-white/80 transition-colors">
              Get in Touch
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <motion.span 
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider mb-6"
              >
                <Sparkles size={12} />
                Always Improving
              </motion.span>
              <motion.h1 
                variants={itemVariants}
                className="text-6xl md:text-8xl font-serif font-bold tracking-tighter leading-[0.9] mb-8 dark:text-white"
              >
                I Learn. <br />
                I Build. <br />
                I Grow.
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="text-xl text-black/60 dark:text-white/60 max-w-lg mb-10 leading-relaxed"
              >
                MD. Limon Hasan — A curious learner passionate about technology, history, and Islamic studies. Building a living dashboard of goals and growth.
              </motion.p>
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                <a href="#contact" className="px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-semibold hover:scale-105 transition-transform flex items-center gap-2">
                  Let's Connect <ArrowUpRight size={18} />
                </a>
                <a href="#future-plan" className="px-8 py-4 bg-white dark:bg-transparent border border-black/10 dark:border-white/10 dark:text-white rounded-2xl font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  View Future Plan
                </a>
              </motion.div>
            </div>
            
            <motion.div 
              variants={itemVariants}
              className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-[40px] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-black/5 dark:border-white/5 shadow-2xl"
            >
              <img 
                src="/profile.jpg" 
                alt="MD. Limon Hasan"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-90 dark:opacity-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 p-6 glass-card">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-black dark:bg-white flex items-center justify-center text-white dark:text-black">
                    <Layout size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40">Expertise</p>
                    <p className="font-medium dark:text-white">Notion Systems & Organization</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Interests Section */}
      <section id="interests" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            label="Curious Mind" 
            title="What Drives Me" 
            description="A blend of modern technology, ancient history, and the natural world."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InterestCard 
              icon={Brain} 
              title="Tech & AI" 
              description="Exploring the frontiers of artificial intelligence and its impact on our future."
              color="bg-blue-500"
            />
            <InterestCard 
              icon={History} 
              title="History" 
              description="Understanding the past to build a better, more informed present."
              color="bg-amber-600"
            />
            <InterestCard 
              icon={Book} 
              title="Islamic Studies" 
              description="Deepening my understanding of faith and its intersection with modern life."
              color="bg-emerald-600"
            />
            <InterestCard 
              icon={Fish} 
              title="Aquaculture" 
              description="A passion for fisheries and sustainable aquatic life management."
              color="bg-cyan-500"
            />
          </div>
        </div>
      </section>

      {/* Future Plan / Dashboard Section */}
      <section id="future-plan" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <SectionHeader 
                label="The Vision" 
                title="Future Plan Dashboard" 
                description="A living document of who I am becoming — as a Muslim, a student, a researcher, and a builder."
              />
              <div className="space-y-6">
                <div className="p-6 glass-card bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30">
                  <h4 className="font-bold flex items-center gap-2 text-emerald-700 dark:text-emerald-400 mb-2">
                    <BookOpen size={18} /> Core Pillar
                  </h4>
                  <p className="text-sm text-emerald-800/70 dark:text-emerald-300/60">Becoming a good productive Muslim through consistent learning and action.</p>
                </div>
                <div className="p-6 glass-card bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/30">
                  <h4 className="font-bold flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-2">
                    <Target size={18} /> Current Focus
                  </h4>
                  <p className="text-sm text-blue-800/70 dark:text-blue-300/60">B.Sc. in Fisheries & Admission Preparation.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="glass-card p-8 shadow-xl">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/5 dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black">
                      <Layout size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-white">Limon's Growth Dashboard</h3>
                      <p className="text-xs text-black/40 dark:text-white/40">Updated March 2026</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-x-12 gap-y-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/30 dark:text-white/30 mb-4">Academic & Research</p>
                    <FuturePlanItem icon={GraduationCap} title="B.Sc. in Fisheries" status="Ongoing" />
                    <FuturePlanItem icon={Microscope} title="Research Paper" status="Planning" />
                    <FuturePlanItem icon={Book} title="Islamic Study Resources" />
                    <FuturePlanItem icon={Target} title="BCS 51 Preparation" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/30 dark:text-white/30 mb-4">Tech & Skills</p>
                    <FuturePlanItem icon={Terminal} title="Python Basics" status="Learning" />
                    <FuturePlanItem icon={Brain} title="Machine Learning (BN)" />
                    <FuturePlanItem icon={Layout} title="Notion Systems" status="Expert" />
                    <FuturePlanItem icon={Sparkles} title="LSNE Platform" />
                  </div>
                </div>

                <div className="mt-12 p-4 bg-zinc-50 dark:bg-white/5 rounded-xl border border-black/5 dark:border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-white dark:bg-white/10 border border-black/5 dark:border-white/5 flex items-center justify-center text-black/40 dark:text-white/40">
                      <BookOpen size={16} />
                    </div>
                    <span className="text-xs font-medium text-black/60 dark:text-white/60">Currently Reading: Biography Series</span>
                  </div>
                  <button className="text-[10px] font-bold uppercase tracking-wider text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors">
                    View All
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-black dark:bg-zinc-900 text-white rounded-[40px] mx-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-white/40 mb-4 block">Let's Connect</span>
              <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-8">Always open for <br /> a conversation.</h2>
              <p className="text-xl text-white/60 mb-12 max-w-md">
                Whether you want to collaborate on a project, share ideas about aquaculture, or just talk tech and history — my inbox is always open.
              </p>
              
              <div className="flex flex-col gap-6">
                <a href="mailto:hlimon178@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Email</p>
                    <p className="text-lg font-medium">hlimon178@gmail.com</p>
                  </div>
                </a>
                <div className="flex gap-4">
                  <a href="https://github.com/limonhasan178" className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all" target="_blank" rel="noopener noreferrer">
                    <Github size={24} />
                  </a>
                  <a href="https://www.linkedin.com/in/limonhasanofficial/" className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={24} />
                  </a>
                  <a href="https://www.facebook.com/limon.hasan.982880" className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all" target="_blank" rel="noopener noreferrer">
                    <Facebook size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 to-blue-500/20 blur-3xl rounded-full" />
              <div className="relative glass-card bg-white/5 border-white/10 p-8">
                <h3 className="text-2xl font-serif font-bold mb-6">Send a quick message</h3>
                <form className="space-y-4" onSubmit={handleFormSubmit}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Name" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-white/30 transition-colors" 
                    />
                    <input 
                      type="email" 
                      placeholder="Email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-white/30 transition-colors" 
                    />
                  </div>
                  <textarea 
                    placeholder="Message" 
                    rows={4} 
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-white/30 transition-colors" 
                  />
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                  {submitStatus && (
                    <p className={`text-sm mt-4 text-center ${submitStatus.success ? "text-emerald-400" : "text-red-400"}`}>
                      {submitStatus.message}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 border-t border-black/5 dark:border-white/5 pt-12">
          <p className="text-sm text-black/40 dark:text-white/40">© 2026 MD. Limon Hasan · Learner · Builder · Explorer</p>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
