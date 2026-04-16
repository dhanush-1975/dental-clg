import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useDepartments } from "@/hooks/useDepartments";
import { useDoctorsByDepartment, useAvailableSlots } from "@/hooks/useDoctors";
import { useCreateAppointment } from "@/hooks/useAppointments";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User, Check, ArrowLeft, Printer, Loader, Calendar, ClipboardList } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const BookAppointment = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [booked, setBooked] = useState(false);
  const [tokenNumber, setTokenNumber] = useState("");

  const { data: departments, isLoading: deptLoading } = useDepartments();
  const { data: doctors, isLoading: doctorLoading } = useDoctorsByDepartment(selectedDept);
  const { data: availableSlots, isLoading: slotsLoading } = useAvailableSlots(selectedDoctor, selectedDate);
  const { mutate: createAppointment, isPending: isCreating } = useCreateAppointment();

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d.toISOString().split("T")[0];
  });

  const handleConfirm = () => {
    if (!patientName.trim() || !patientPhone.trim() || patientPhone.replace(/\D/g, '').length < 10) {
      toast.error("Valid name and 10-digit phone number strictly required.");
      return;
    }

    createAppointment(
      {
        patient_name: patientName.trim(),
        patient_phone: patientPhone.trim(),
        department_id: selectedDept,
        doctor_id: selectedDoctor,
        appointment_date: selectedDate,
        time_slot: selectedSlot,
        status: 'pending',
      },
      {
        onSuccess: (appointment) => {
          setTokenNumber(appointment.token_number);
          setBooked(true);
        },
        onError: () => toast.error("Booking Error. Please restart process."),
      }
    );
  };

  const stepTitles = ["Specialty", "Specialist", "Schedule", "Finalize"];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 py-12 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <button onClick={() => !booked && (step > 0 ? setStep(step - 1) : navigate(-1))} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Go Back
        </button>

        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2">
          Secure Appointment
        </h1>
        <p className="text-slate-400 mb-10">Select your preferences to lock in your clinical schedule.</p>

        {!booked && (
          <div className="flex justify-between relative mb-12">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 z-0" />
            <div 
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 -translate-y-1/2 z-0 transition-all duration-500" 
              style={{ width: `${(step / (stepTitles.length - 1)) * 100}%` }} 
            />
            {stepTitles.map((title, i) => (
              <div key={title} className="relative z-10 flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg transition-all ${
                  i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-blue-600 text-white ring-4 ring-blue-500/30' : 'bg-slate-800 text-slate-500'
                }`}>
                  {i < step ? <Check className="w-5 h-5" /> : i + 1}
                </div>
                <span className={`text-xs font-semibold ${i <= step ? 'text-slate-200' : 'text-slate-600'} hidden md:block`}>{title}</span>
              </div>
            ))}
          </div>
        )}

        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl min-h-[400px]">
          <AnimatePresence mode="wait">
            {booked ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-12 h-12 text-emerald-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Appointment Secured</h2>
                <p className="text-emerald-400 font-mono mb-8 text-xl tracking-widest bg-emerald-500/10 inline-block px-6 py-2 rounded-lg border border-emerald-500/20">TOKEN: {tokenNumber}</p>
                
                <div className="bg-slate-800/50 rounded-2xl p-6 text-left max-w-md mx-auto space-y-4 mb-8">
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Patient</span><span className="text-white font-medium">{patientName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Date & Time</span><span className="text-white font-medium">{selectedDate} @ {selectedSlot}</span>
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button onClick={() => window.print()} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition flex items-center gap-2">
                    <Printer className="w-5 h-5" /> Print Ticket
                  </button>
                  <button onClick={() => navigate('/patient')} className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold border border-white/10 transition">
                    Portal
                  </button>
                </div>
              </motion.div>
            ) : step === 0 ? (
              <motion.div key="dept" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2"><ClipboardList className="text-blue-400"/> Select Department</h3>
                {deptLoading ? <Loader className="animate-spin mx-auto my-20" /> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {departments?.map((dept: any) => (
                      <button key={dept.id} onClick={() => { setSelectedDept(dept.id); setStep(1); }} className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group text-left">
                        <h4 className="font-bold text-lg text-slate-200 group-hover:text-blue-400 transition-colors">{lang === 'kn' ? dept.name_kn : dept.name_en}</h4>
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : step === 1 ? (
              <motion.div key="doctor" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2"><User className="text-indigo-400"/> Select Specialist</h3>
                {doctorLoading ? <Loader className="animate-spin mx-auto my-20" /> : (
                  <div className="space-y-3">
                    {doctors?.map((doc: any) => (
                      <button key={doc.id} onClick={() => { setSelectedDoctor(doc.id); setStep(2); }} className="w-full p-4 rounded-2xl border border-white/5 bg-white/5 hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all flex items-center gap-4 text-left">
                        <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400"><User /></div>
                        <div>
                          <div className="font-bold text-slate-200">{doc.name}</div>
                          <div className="text-sm text-slate-400">{doc.specialization}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : step === 2 ? (
              <motion.div key="slot" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                 <h3 className="text-xl font-semibold mb-6 flex items-center gap-2"><Calendar className="text-emerald-400"/> Pick Date & Time</h3>
                 <div className="flex gap-3 overflow-x-auto pb-4 mb-8">
                   {dates.map((d) => (
                     <button key={d} onClick={() => setSelectedDate(d)} className={`shrink-0 p-4 rounded-2xl border transition-all min-w-[100px] ${selectedDate === d ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' : 'border-white/10 bg-slate-800 text-slate-400 hover:border-white/30'}`}>
                       <div className="font-bold text-2xl">{new Date(d).getDate()}</div>
                       <div className="text-xs uppercase">{new Date(d).toLocaleDateString("en", { weekday: "short" })}</div>
                     </button>
                   ))}
                 </div>
                 {selectedDate && (
                   <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                     {slotsLoading ? <Loader className="animate-spin mx-auto col-span-full" /> : availableSlots?.map((slot: any) => {
                       const t = typeof slot === 'string' ? slot : slot.time_slot;
                       return (
                         <button key={t} onClick={() => { setSelectedSlot(t); setStep(3); }} className={`p-3 rounded-xl border transition-all text-sm font-semibold flex items-center justify-center gap-1 ${selectedSlot === t ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' : 'border-white/5 bg-slate-800 hover:bg-slate-700 text-slate-300'}`}>
                           <Clock className="w-3 h-3"/> {t}
                         </button>
                       );
                     })}
                   </div>
                 )}
              </motion.div>
            ) : (
              <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="text-xl font-semibold mb-6 text-white">Final Patient Details</h3>
                <div className="bg-slate-950 rounded-2xl p-6 border border-white/5 mb-8">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><span className="text-slate-500 block text-xs">Date</span><span className="font-medium text-slate-200">{selectedDate}</span></div>
                    <div><span className="text-slate-500 block text-xs">Time</span><span className="font-medium text-emerald-400">{selectedSlot}</span></div>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <input type="text" placeholder="Patient Full Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-white/10 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
                  <input type="tel" placeholder="Mobile Number (10 digits)" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-white/10 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
                </div>

                <button onClick={handleConfirm} disabled={isCreating} className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:opacity-90 text-white font-bold text-lg shadow-[0_0_30px_rgba(16,185,129,0.3)] transition">
                  {isCreating ? <Loader className="animate-spin mx-auto" /> : "Confirm Final Booking"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
