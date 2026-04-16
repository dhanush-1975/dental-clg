import { useNavigate } from "react-router-dom";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Stethoscope, GraduationCap, Shield, Lock, Users, BookOpen, Terminal, Key } from "lucide-react";
import { MouseEvent } from "react";

const AuthHub = () => {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const loginOptions = [
    {
      title: lang === "en" ? "Patient" : "ರೋಗಿ",
      description: lang === "en" 
        ? "Book appointments, check OPD queue, and manage your health records"
        : "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ, OPD ಸರಣಿ ಪರಿಶೀಲಿಸಿ",
      icon: Stethoscope,
      color: "from-blue-600 to-cyan-500",
      shadow: "shadow-blue-500/20",
      path: "/login/patient",
      features: [
        lang === "en" ? "Book Appointments" : "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್",
        lang === "en" ? "OPD Queue Status" : "OPD ಸರಣಿ ಸ್ಥಿತಿ",
        lang === "en" ? "Medical Records" : "ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳು",
      ],
    },
    {
      title: lang === "en" ? "Student" : "ವಿದ್ಯಾರ್ಥಿ",
      description: lang === "en"
        ? "Access course materials, assignments, and academic resources"
        : "ಕೋರ್ಸ್ ವಸ್ತುಗಳು, ನಿಯೋಜನೆಗಳು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ನಗಳನ್ನು ಪ್ರವೇಶಿಸಿ",
      icon: GraduationCap,
      color: "from-violet-600 to-fuchsia-500",
      shadow: "shadow-violet-500/20",
      path: "/login/student",
      features: [
        lang === "en" ? "Course Materials" : "ಕೋರ್ಸ್ ವಸ್ತುಗಳು",
        lang === "en" ? "Assignments" : "ನಿಯೋಜನೆಗಳು",
        lang === "en" ? "Study Resources" : "ಅಧ್ಯಯನ ಸಂಪನ್ನಗಳು",
      ],
    },
    {
      title: lang === "en" ? "Admin" : "ನಿರ್ವಾಹಕ",
      description: lang === "en"
        ? "Manage hospital operations, staff, and patient records with security"
        : "ಆಸ್ಪತ್ರೆ ಕಾರ್ಯಾಚರಣೆಗಳು, ಸಿಬ್ಬಂದಿ ಮತ್ತು ರೋಗಿ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
      icon: Shield,
      color: "from-rose-600 to-orange-500",
      shadow: "shadow-rose-500/20",
      path: "/login/admin",
      features: [
        lang === "en" ? "Dashboard" : "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        lang === "en" ? "2FA Secured" : "2FA ಸುರಕ್ಷಿತ",
        lang === "en" ? "System Management" : "ವ್ಯವಸ್ಥಾ ನಿರ್ವಹಣೆ",
      ],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden text-slate-200 selection:bg-indigo-500/30">
      {/* Dynamic Animated Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#1e1b4b_100%)] opacity-30" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1e1b4b,transparent_50%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-32 pb-24 flex-1 flex flex-col items-center justify-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 w-full max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative group">
            <div className="absolute inset-0 bg-indigo-500/20 blur-xl group-hover:bg-indigo-500/30 transition-colors" />
            <Lock className="w-8 h-8 text-indigo-400 relative z-10" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Authentication <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Gateway</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed">
            {lang === "en"
              ? "Select your access tier to enter the SmartCare ecosystem. State-of-the-art encryption secures all channels."
              : "ಸ್ಮಾರ್ಟ್ ಕೇರ್ ಪರಿಸರವನ್ನು ಪ್ರವೇಶಿಸಲು ನಿಮ್ಮ ಪ್ರವೇಶ ಮಟ್ಟವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ."}
          </p>
        </motion.div>

        {/* Immersive Login Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid lg:grid-cols-3 gap-8 w-full max-w-6xl"
        >
          {loginOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                className="group relative h-full perspective-1000"
              >
                {/* Glow Backdrop */}
                <div className={`absolute -inset-0.5 bg-gradient-to-br ${option.color} rounded-[2rem] blur-lg opacity-20 group-hover:opacity-60 transition duration-500`} />
                
                {/* Main Card Context */}
                <button
                  onClick={() => navigate(option.path)}
                  className={`relative w-full h-full text-left bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${option.shadow}`}
                >
                  {/* Subtle Inner Glow */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${option.color} rounded-full blur-[80px] opacity-20`} />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${option.color} p-0.5 shadow-lg relative`}>
                        <div className="w-full h-full bg-slate-900/50 rounded-[14px] flex items-center justify-center backdrop-blur-md relative overflow-hidden">
                          <Icon className="w-8 h-8 text-white relative z-10 drop-shadow-md" />
                          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">{option.title}</h3>
                    <p className="text-slate-400 text-sm mb-8 leading-relaxed flex-1">
                      {option.description}
                    </p>

                    <div className="space-y-3">
                      {option.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-3 text-sm text-slate-300 bg-white/5 p-2 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${option.color} shadow-lg`} />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Border gradient effect */}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Demo Credentials Terminal Panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 w-full max-w-4xl"
        >
          <div className="bg-[#0D1117] border border-[#30363D] rounded-xl overflow-hidden shadow-2xl relative group">
            {/* Terminal Header */}
            <div className="bg-[#161B22] border-b border-[#30363D] px-4 py-3 flex justify-between items-center relative z-10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
              </div>
              <div className="flex items-center gap-2 text-[#8B949E] text-xs font-mono">
                <Terminal className="w-3 h-3" />
                demo-credentials.sh
              </div>
              <div className="w-16" /> {/* Spacer for centering */}
            </div>

            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm relative z-10">
              <div className="text-[#3FB950] mb-4 flex items-center gap-2">
                <Key className="w-4 h-4" /> System Access Keys Loaded
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { role: "PATIENT_NODE", email: "patient@example.com", pass: "password123", color: "text-blue-400" },
                  { role: "STUDENT_NODE", email: "student@rrdch.edu.in", pass: "password123", reg: "REG-2024-001", color: "text-fuchsia-400" },
                  { role: "ADMIN_NODE", email: "admin@rrdch.edu.in", pass: "adminpassword123", twofa: "123456", color: "text-rose-400" },
                ].map((cred, idx) => (
                  <div key={idx} className="relative group/term p-4 rounded bg-[#161B22]/50 border border-transparent hover:border-[#30363D] hover:bg-[#161B22] transition-colors">
                    <p className={`font-bold mb-3 ${cred.color}`}>{`>> [${cred.role}]`}</p>
                    <div className="space-y-2 text-[#8B949E]">
                      {cred.reg && (
                        <div className="flex justify-between">
                          <span className="text-[#58A6FF]">uid:</span> 
                          <span className="text-[#C9D1D9]">{cred.reg}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-[#58A6FF]">usr:</span> 
                        <span className="text-[#C9D1D9]">{cred.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#58A6FF]">pwd:</span> 
                        <span className="text-[#C9D1D9] opacity-0 group-hover/term:opacity-100 transition-opacity">
                          {cred.pass}
                        </span>
                        <span className="text-[#8B949E] group-hover/term:hidden transition-none">
                          ********
                        </span>
                      </div>
                      {cred.twofa && (
                        <div className="flex justify-between">
                          <span className="text-[#58A6FF]">2fa:</span> 
                          <span className="text-[#3FB950]">{cred.twofa}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-[#8B949E] text-xs flex gap-2 items-center opacity-70">
                <span className="animate-pulse h-2 w-1.5 bg-[#8B949E] inline-block" />
                hover over cards to reveal hidden passwords
              </div>
            </div>
            
            {/* Terminal Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/5 pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default AuthHub;
