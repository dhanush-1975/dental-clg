import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Calendar, Stethoscope, Users, BookOpen, Activity,
  ArrowRight, MapPin, Clock, Award, GraduationCap, Sparkles, ChevronRight
} from "lucide-react";
import { useRef } from "react";

const departments = [
  { key: "dept.orthodontics", icon: "🦷", color: "from-blue-500/20 to-indigo-500/20", text: "text-blue-500" },
  { key: "dept.oralSurgery", icon: "⚕️", color: "from-red-500/20 to-rose-500/20", text: "text-red-500" },
  { key: "dept.pedodontics", icon: "👶", color: "from-emerald-500/20 to-teal-500/20", text: "text-emerald-500" },
  { key: "dept.periodontics", icon: "🔬", color: "from-purple-500/20 to-fuchsia-500/20", text: "text-purple-500" },
  { key: "dept.prosthodontics", icon: "🦿", color: "from-amber-500/20 to-orange-500/20", text: "text-amber-500" },
  { key: "dept.conservative", icon: "💎", color: "from-cyan-500/20 to-blue-500/20", text: "text-cyan-500" },
  { key: "dept.oralMedicine", icon: "📡", color: "from-pink-500/20 to-rose-500/20", text: "text-pink-500" },
];

const stats = [
  { value: "10k+", label: "Patients Treated", icon: Users },
  { value: "7", label: "Departments", icon: Stethoscope },
  { value: "50+", label: "Expert Faculty", icon: GraduationCap },
  { value: "25+", label: "Years Legacy", icon: Award },
];

const quickActions = [
  { 
    icon: Calendar, 
    label: "Book Appointment", 
    desc: "Schedule your visit instantly", 
    path: "/patient/book", 
    color: "from-blue-500 to-indigo-600",
    className: "md:col-span-2 md:row-span-2"
  },
  { 
    icon: MapPin, 
    label: "360° Virtual Tour", 
    desc: "Explore RRDCH campus interactively", 
    path: "/virtual-tour", 
    color: "from-rose-500 to-pink-600",
    className: "md:col-span-1 md:row-span-1"
  },
  { 
    icon: Sparkles, 
    label: "Symptom Checker", 
    desc: "AI analysis for your oral health", 
    path: "/patient/symptoms", 
    color: "from-purple-500 to-fuchsia-600",
    className: "md:col-span-1 md:row-span-1"
  },
  { 
    icon: BookOpen, 
    label: "Academic Hub", 
    desc: "Resources for thriving students", 
    path: "/student", 
    color: "from-amber-500 to-orange-600",
    className: "md:col-span-2 md:row-span-1"
  },
];

const liveUpdates = [
  { time: "2 min ago", text: "OPD Queue updated — Token #47 now serving", type: "info" as const },
  { time: "15 min ago", text: "Dr. Sharma is now available in Orthodontics", type: "success" as const },
  { time: "1 hr ago", text: "New research paper published by Dr. Patel", type: "info" as const },
  { time: "3 hr ago", text: "Pedodontics camp scheduled for next Saturday", type: "event" as const },
];

const container = {
  hidden: { opacity: 0 },
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

const HomePage = () => {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const yOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Immersive Hero */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-slate-950 dark:bg-slate-950/50">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/40 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-[150px]" 
          />
        </div>

        <motion.div 
          style={{ opacity: yOpacity, y: yParallax }}
          className="container mx-auto px-4 relative z-10 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 dark:bg-black/20 border border-white/20 backdrop-blur-md mb-8 text-sm text-white font-medium">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Revolutionizing Dental Care
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              AI-Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Dental Hospital</span>
              <br /> & Academic Platform
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the pinnacle of oral healthcare. Seamlessly book appointments, check live OPD wait times, and explore robust academic resources—all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white text-slate-900 font-bold hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.7)] transition-all flex items-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  Access Portals
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link to="/patient/symptoms">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white/10 text-white font-bold border border-white/20 backdrop-blur-md hover:bg-white/20 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  Try AI Symptom Checker
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Floating Stats Bar */}
      <div className="container mx-auto px-4 -mt-16 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-card/60 backdrop-blur-xl border border-border rounded-2xl p-6 shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50">
            {stats.map((s, i) => (
              <div key={s.label} className={`text-center ${i !== 0 ? 'pl-8' : ''}`}>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl font-black bg-gradient-to-br from-foreground to-foreground/50 bg-clip-text text-transparent">
                    {s.value}
                  </div>
                </div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bento Grid Features & About Campus */}
      <section className="container mx-auto px-4 py-24">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Discover Our Campus & Services</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Rajarajeswari Dental College and Hospital (RRDCH) has been a pioneer in dental education and patient care for over two decades. 
            Located in Bengaluru, our sprawling campus houses state-of-the-art clinical laboratories, digital lecture halls, and dedicated specialty clinics.
            Use the modules below to quickly navigate to our critical services or explore our facilities remotely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, i) => (
            <motion.div 
              key={action.label} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={action.className}
            >
              <Link to={action.path} className="group block h-full">
                <div className="relative h-full min-h-[250px] overflow-hidden rounded-3xl p-8 bg-card border border-border shadow-sm transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]">
                  {/* Hover Glow */}
                  <div className={`absolute -inset-px opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${action.color}`} />
                  
                  {/* Decorative blobs */}
                  <div className={`absolute -right-20 -top-20 w-64 h-64 opacity-10 group-hover:opacity-20 blur-3xl transition-opacity duration-500 rounded-full bg-gradient-to-br ${action.color}`} />
                  
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="flex justify-between items-start mb-8">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${action.color} shadow-lg text-white`}>
                        <action.icon className="w-8 h-8" />
                      </div>
                      <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-foreground" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 text-foreground">{action.label}</h3>
                      <p className="text-muted-foreground">{action.desc}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Departments Carousel/Grid */}
        <section className="lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight">Specialized Departments</h2>
            <Link to="/student" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {departments.slice(0, 6).map((dept, i) => (
              <motion.div
                key={dept.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/student/department/${dept.key.split(".")[1]}`} className="block group">
                  <div className="bg-card border border-border p-5 rounded-2xl hover:border-primary/50 transition-colors shadow-sm hover:shadow-md h-full flex flex-col">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${dept.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                      {dept.icon}
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{t(dept.key)}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-auto">Expert care & research in {t(dept.key)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Live Updates Feed */}
        <section className="flex flex-col">
          <h2 className="text-2xl font-bold tracking-tight mb-8">Live Feed</h2>
          <div className="bg-card rounded-2xl border border-border p-6 shadow-sm flex-1 flex flex-col">
            <div className="space-y-6 flex-1 relative before:absolute before:inset-0 before:ml-2 before:w-0.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:bg-gradient-to-b before:from-border before:to-transparent">
              {liveUpdates.map((update, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  key={i} 
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-background bg-border text-slate-500 shadow shrink-0 z-10 font-bold text-[10px] md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <span className={`w-2 h-2 rounded-full ${
                      update.type === "success" ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : 
                      update.type === "event" ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : 
                      "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                    }`} />
                  </div>
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-card border border-border p-4 rounded-xl shadow-sm group-hover:-translate-y-1 transition-transform">
                    <p className="text-sm font-medium text-foreground mb-2 leading-tight">{update.text}</p>
                    <time className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {update.time}
                    </time>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* Map Segment with Glass Overlay */}
      <section className="container mx-auto px-4 pb-24 mt-12">
        <div className="relative rounded-3xl overflow-hidden border border-border shadow-2xl h-[400px]">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/80 to-transparent pointer-events-none z-10" />
          <iframe
            title="RRDCH Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8086729810824!2d77.5063!3d12.9107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzM4LjUiTiA3N8KwMzAnMjIuNyJF!5e0!3m2!1sen!2sin!4v1234567890"
            className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
            <div className="bg-background/80 backdrop-blur-md border border-border p-4 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">RRDCH Campus</h4>
                <p className="text-sm text-muted-foreground">Mysore Road, Bengaluru</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
