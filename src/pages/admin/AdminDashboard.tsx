import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppointments } from "@/hooks/useAppointments";
import {
  BarChart3, Users, Calendar, MessageSquare, AlertCircle,
  TrendingUp, Star, Phone, CheckCircle, XCircle
} from "lucide-react";
import { localDB } from "@/services/localDB";

const complaints = [
  { id: "1", title: "Water issue in Hostel Block B", status: "resolved", date: "2026-04-10" },
  { id: "2", title: "AC not working in Room 204", status: "assigned", date: "2026-04-12" },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "appointments" | "complaints">("overview");
  const { data: appointments, refetch } = useAppointments();

  const handleStatusUpdate = (id: string, status: string) => {
    localDB.updateAppointmentStatus(id, status);
    refetch(); // Trigger react-query reload
  };

  const tabs = [
    { key: "overview" as const, icon: BarChart3, label: "Live Analytics" },
    { key: "appointments" as const, icon: Calendar, label: "Appointments Registry" },
    { key: "complaints" as const, icon: AlertCircle, label: "System Complaints" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 selection:bg-rose-500/30">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
              Command Center
            </h1>
            <p className="text-slate-400 mt-2">Manage hospital operations, appointments, and personnel statuses.</p>
          </div>
          <div className="flex gap-2 bg-slate-900/50 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.key ? "bg-rose-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Active Bookings", value: appointments?.length || 0, icon: Calendar, trend: "+12%", color: "from-rose-600 to-orange-500" },
                  { label: "Total Patients", value: "1,248", icon: Users, trend: "+5%", color: "from-blue-600 to-indigo-500" },
                  { label: "Avg Rating", value: "4.8", icon: Star, trend: "+0.2", color: "from-emerald-500 to-teal-500" },
                  { label: "Open Complaints", value: "1", icon: AlertCircle, trend: "-2", color: "from-violet-600 to-fuchsia-500" },
                ].map((s) => (
                  <div key={s.label} className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${s.color} rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} />
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-lg`}>
                          <s.icon className="w-6 h-6" />
                        </div>
                        <span className="text-emerald-400 text-sm font-bold flex items-center gap-1 bg-emerald-400/10 px-2 py-1 rounded-lg">
                          <TrendingUp className="w-3 h-3" /> {s.trend}
                        </span>
                      </div>
                      <div className="text-4xl font-black text-white tracking-tight">{s.value}</div>
                      <div className="text-slate-400 text-sm font-medium mt-1">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
                  <h3 className="text-xl font-bold text-white mb-6">Recent System Activity</h3>
                  <div className="space-y-4">
                    {appointments?.slice(0, 3).map((appt: any) => (
                      <div key={appt.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xl font-bold">
                            {appt.patient_name[0]}
                          </div>
                          <div>
                            <p className="text-white font-semibold">{appt.patient_name} <span className="text-slate-500 text-sm italic ml-2">Booked Appointment</span></p>
                            <p className="text-sm text-slate-400">{new Date(appt.created_at || Date.now()).toLocaleString()}</p>
                          </div>
                        </div>
                        <span className="text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                          New Data
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
                   <h3 className="text-xl font-bold text-white mb-6">Department Load</h3>
                   <div className="space-y-6">
                    {[
                      { name: "Orthodontics", pct: 85, color: "bg-blue-500" },
                      { name: "Oral Surgery", pct: 60, color: "bg-rose-500" },
                      { name: "Pedodontics", pct: 40, color: "bg-emerald-500" },
                    ].map(d => (
                      <div key={d.name}>
                        <div className="flex justify-between text-sm mb-2"><span className="text-slate-300 font-medium">{d.name}</span><span className="text-slate-400">{d.pct}%</span></div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${d.color} rounded-full`} style={{ width: `${d.pct}%` }} />
                        </div>
                      </div>
                    ))}
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "appointments" && (
            <motion.div key="appointments" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Appointments Registry</h2>
              {(!appointments || appointments.length === 0) ? (
                <div className="text-center py-20 border border-dashed border-slate-700 rounded-2xl">
                  <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400">No appointments found in the local database.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {appointments.map((appt: any) => (
                    <div key={appt.id} className="bg-slate-950 border border-white/5 p-6 rounded-2xl relative group overflow-hidden">
                      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-[50px] opacity-20 ${appt.status === 'confirmed' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                      
                      <div className="flex justify-between items-start mb-4 relative z-10">
                        <div className="bg-white/5 p-2 rounded-xl text-rose-400 border border-rose-500/20">
                          <Users className="w-5 h-5" />
                        </div>
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${appt.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                          {appt.status}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-1 relative z-10">{appt.patient_name || "Unknown"}</h3>
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-4 relative z-10">
                        <Phone className="w-3.5 h-3.5" /> {appt.patient_phone || "No phone"}
                      </div>
                      
                      <div className="space-y-1 mb-6 relative z-10">
                        <div className="text-sm text-slate-300"><span className="text-slate-500">Dept:</span> {appt.department_id}</div>
                        <div className="text-sm text-slate-300"><span className="text-slate-500">Date:</span> {appt.appointment_date}</div>
                        <div className="text-sm font-semibold text-emerald-400"><span className="text-slate-500 font-normal">Time:</span> {appt.time_slot}</div>
                        <div className="text-xs text-rose-300 bg-rose-500/10 px-2 py-1 rounded inline-block mt-2 border border-rose-500/20">Token: {appt.token_number}</div>
                      </div>

                      {appt.status === 'confirmed' && (
                        <button onClick={() => handleStatusUpdate(appt.id, 'cancelled')} className="w-full py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-semibold text-sm transition border border-rose-500/20 flex justify-center items-center gap-2 relative z-10">
                          <XCircle className="w-4 h-4" /> Cancel Appointment
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "complaints" && (
            <motion.div key="complaints" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              {complaints.map((c) => (
                <div key={c.id} className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white">{c.title}</h4>
                    <p className="text-sm text-slate-400 mt-1">Submitted on {c.date}</p>
                  </div>
                  <span className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-violet-500/10 text-violet-400 border border-violet-500/20">
                    {c.status}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminDashboard;
