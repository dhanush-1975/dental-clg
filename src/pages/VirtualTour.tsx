import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowLeft, MapPin, Camera, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const VirtualTour = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 py-12 relative overflow-hidden selection:bg-blue-500/30">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Go Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
            <Camera className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Rajarajeshwari <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Dental College</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto flex items-center justify-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-emerald-400" /> Mysore Road, Bengaluru, Karnataka
          </p>
          <p className="text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 inline-block px-4 py-2 rounded-full flex items-center gap-2 mx-auto w-max">
            <Info className="w-4 h-4" /> Campus Virtual Experience
          </p>
        </motion.div>

        {/* Video Tour Section */}
        <motion.div
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 md:p-8 shadow-2xl relative"
        >
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">Guided Video Tour</h2>
            <p className="text-slate-400">Experience the campus through our high-definition cinematic overview.</p>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(244,63,94,0.2)] bg-black border border-white/10 aspect-video">
             <video 
               src="/360-view.mp4" 
               controls 
               autoPlay 
               loop 
               muted 
               className="w-full h-full object-cover"
             />
          </div>
        </motion.div>


        {/* Image Gallery Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">Campus Gallery</h2>
            <p className="text-slate-400 text-lg">Glimpses of our vibrant campus life and infrastructure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((num) => (
              <motion.div
                key={num}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-lg aspect-[4/3]"
              >
                <img
                  src={`/gallery/${num}.jpeg`}
                  alt={`Campus view ${num}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium text-lg">RRDCH Excellence</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VirtualTour;
