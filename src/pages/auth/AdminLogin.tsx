import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { localDB } from "@/services/localDB";
import { Shield, Lock, Key, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@rrdch.edu.in");
  const [password, setPassword] = useState("adminpassword123");
  const [twofa, setTwofa] = useState("123456");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@rrdch.edu.in" && password === "adminpassword123" && twofa === "123456") {
      localDB.setAuth("admin", email);
      toast.success("Command Center Accessed");
      navigate("/admin");
    } else {
      toast.error("Access Denied: Invalid Credentials.");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[60vh] h-[60vh] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md relative z-10">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-rose-500/20 rounded-3xl p-8 shadow-[0_0_50px_rgba(225,29,72,0.1)] relative overflow-hidden">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-rose-600 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/30">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400 text-center mb-2">Admin Control</h2>
          <p className="text-rose-400/60 text-center text-sm mb-8">System operations and management interface.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-rose-500/50" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-950/50 border border-rose-500/20 rounded-xl text-white focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none transition" />
            </div>
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-rose-500/50" />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-950/50 border border-rose-500/20 rounded-xl text-white focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none transition" />
            </div>
            <div className="relative pt-2">
              <input type="text" placeholder="2FA Auth Code" value={twofa} onChange={e => setTwofa(e.target.value)} className="w-full px-4 py-3 bg-slate-950/80 border border-rose-500/30 rounded-lg text-center tracking-[0.5em] text-rose-400 font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none transition" />
            </div>
            
            <button type="submit" className="w-full py-4 mt-6 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all">
              Bypass Security <ArrowRight className="w-5 h-5" />
            </button>
          </form>
          
          <button onClick={() => navigate('/login')} className="w-full text-center mt-6 text-sm text-slate-500 hover:text-white transition">Abort mission</button>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
