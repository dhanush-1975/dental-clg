import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { localDB } from "@/services/localDB";
import { User, Lock, ArrowRight, Activity } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const PatientLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("patient@example.com");
  const [password, setPassword] = useState("password123");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "patient@example.com" && password === "password123") {
      localDB.setAuth("patient", email);
      toast.success("Welcome back!");
      navigate("/patient");
    } else {
      toast.error("Invalid demo credentials.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      <div className="absolute top-1/4 -left-1/4 w-[50vh] h-[50vh] bg-blue-500/20 rounded-full blur-[100px]" />
      
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Activity className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 text-center mb-2">Patient Gateway</h2>
          <p className="text-slate-400 text-center text-sm mb-8">Access your clinical records and bookings.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-white/10 rounded-xl text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-white/10 rounded-xl text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
            </div>
            <button type="submit" className="w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all">
              Initiate Session <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          
          <button onClick={() => navigate('/login')} className="w-full text-center mt-6 text-sm text-slate-500 hover:text-white transition">Return to Auth Hub</button>
        </div>
      </motion.div>
    </div>
  );
};

export default PatientLogin;
