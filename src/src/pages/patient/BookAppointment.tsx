import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useDepartments } from "@/hooks/useDepartments";
import { useDoctorsByDepartment, useAvailableSlots } from "@/hooks/useDoctors";
import { useCreateAppointment } from "@/hooks/useAppointments";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User, Check, ArrowLeft, Printer, Loader, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const BookAppointment = () => {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState(0);
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [booked, setBooked] = useState(false);
  const [tokenNumber, setTokenNumber] = useState("");

  // Backend hooks
  const { data: departments, isLoading: deptLoading, error: deptError } = useDepartments();
  const { data: doctors, isLoading: doctorLoading, error: doctorError } = useDoctorsByDepartment(selectedDept);
  const { data: availableSlots, isLoading: slotsLoading } = useAvailableSlots(selectedDoctor, selectedDate);
  const { mutate: createAppointment, isPending: isCreating } = useCreateAppointment();

  // Generate dates for next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d.toISOString().split("T")[0];
  });

  const handleConfirm = () => {
    if (!patientName || !patientPhone) {
      toast.error(t("appt.fillDetails"));
      return;
    }

    createAppointment(
      {
        patient_name: patientName,
        patient_phone: patientPhone,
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
          toast.success(t("appt.booked"));
        },
        onError: (error) => {
          console.error(error);
          toast.error(t("common.error"));
        },
      }
    );
  };

  const steps = [
    t("appt.selectDept"),
    t("appt.selectDoctor"),
    t("appt.selectSlot"),
    t("appt.confirm"),
  ];

  if (booked) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-md">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card rounded-2xl border border-border p-8 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">{t("appt.booked")}</h2>
          <div className="bg-muted rounded-xl p-4 my-4 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("appt.token") || "Token"}</span>
              <span className="font-bold text-primary text-lg">{tokenNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("appt.patient") || "Patient"}</span>
              <span className="text-foreground">{patientName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("appt.department") || "Department"}</span>
              <span className="text-foreground">
                {departments?.find(d => d.id === selectedDept)?.[lang === 'kn' ? 'name_kn' : 'name_en']}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("appt.doctor") || "Doctor"}</span>
              <span className="text-foreground">
                {doctors?.find(d => d.id === selectedDoctor)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("appt.date") || "Date"}</span>
              <span className="text-foreground">{selectedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("appt.time") || "Time"}</span>
              <span className="text-foreground">{selectedSlot}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-4">📱 {t("appt.notificationSent") || "Notification sent to"} {patientPhone}</p>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-primary-foreground font-medium text-sm"
          >
            <Printer className="w-4 h-4" />
            Print Token
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-foreground mb-6">{t("nav.bookAppointment")}</h1>

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
              i <= step ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
            </div>
            <span className={`text-xs font-medium ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>
              {s}
            </span>
            {i < steps.length - 1 && <div className="w-6 h-px bg-border" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="dept" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {deptLoading ? (
              <div className="col-span-full flex items-center justify-center py-8">
                <Loader className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : deptError ? (
              <div className="col-span-full bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div className="text-sm text-destructive">
                  <p className="font-medium">Unable to load departments</p>
                  <p className="text-xs opacity-80 mt-1">Please check your connection and try again</p>
                </div>
              </div>
            ) : !departments || departments.length === 0 ? (
              <div className="col-span-full bg-warning/10 border border-warning/30 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                <div className="text-sm text-warning">
                  <p className="font-medium">No departments available</p>
                  <p className="text-xs opacity-80 mt-1">Please contact the hospital administrator</p>
                </div>
              </div>
            ) : (
              departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => { setSelectedDept(dept.id); setStep(1); }}
                  className={`p-4 rounded-xl border text-left transition-all hover:shadow-md ${
                    selectedDept === dept.id ? "border-primary bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <span className="font-medium text-card-foreground">
                    {lang === 'kn' ? dept.name_kn : dept.name_en}
                  </span>
                </button>
              ))
            )}
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="doctor" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="space-y-3">
            {doctorLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : doctorError ? (
              <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div className="text-sm text-destructive">
                  <p className="font-medium">Unable to load doctors</p>
                  <p className="text-xs opacity-80 mt-1">Please try again or select a different department</p>
                </div>
              </div>
            ) : !doctors || doctors.length === 0 ? (
              <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                <div className="text-sm text-warning">
                  <p className="font-medium">No doctors available</p>
                  <p className="text-xs opacity-80 mt-1">Please select a different department or try again later</p>
                </div>
              </div>
            ) : (
              doctors.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => { setSelectedDoctor(doc.id); setStep(2); }}
                  className={`w-full p-4 rounded-xl border text-left transition-all hover:shadow-md flex items-center gap-3 ${
                    selectedDoctor === doc.id ? "border-primary bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                    <User className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-medium text-card-foreground">{doc.name}</div>
                    <div className="text-xs text-muted-foreground">{doc.specialization}</div>
                  </div>
                </button>
              ))
            )}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="slot" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">{t("appt.selectDate")}</label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {dates.map((d) => {
                  const dateObj = new Date(d);
                  return (
                    <button
                      key={d}
                      onClick={() => setSelectedDate(d)}
                      className={`shrink-0 px-3 py-2 rounded-lg text-center text-xs border transition-all ${
                        selectedDate === d
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-card text-card-foreground"
                      }`}
                    >
                      <div className="font-bold">{dateObj.getDate()}</div>
                      <div>{dateObj.toLocaleDateString("en", { weekday: "short" })}</div>
                    </button>
                  );
                })}
              </div>
            </div>
            {selectedDate && (
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">{t("appt.availableSlots")}</label>
                {slotsLoading ? (
                  <div className="flex items-center justify-center py-4">
                    <Loader className="w-5 h-5 animate-spin text-primary" />
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {availableSlots && availableSlots.length > 0 ? (
                      availableSlots.map((slot) => {
                        const slotTime = typeof slot === 'string' ? slot : slot.time_slot;
                        return (
                          <button
                            key={slotTime}
                            onClick={() => { setSelectedSlot(slotTime); setStep(3); }}
                            className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                              selectedSlot === slotTime
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border bg-card text-card-foreground hover:border-primary"
                            }`}
                          >
                            <Clock className="w-3 h-3 inline mr-1" />
                            {slotTime}
                          </button>
                        );
                      })
                    ) : (
                      <p className="col-span-full text-sm text-muted-foreground">{t("appt.noSlots")}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="space-y-4">
            <div className="bg-card rounded-xl border border-border p-4 space-y-3 text-sm">
              <h3 className="font-semibold text-foreground">{t("appt.summary")}</h3>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("appt.department")}</span>
                <span className="text-foreground">
                  {departments?.find(d => d.id === selectedDept)?.[lang === 'kn' ? 'name_kn' : 'name_en']}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("appt.doctor")}</span>
                <span className="text-foreground">{doctors?.find(d => d.id === selectedDoctor)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("appt.dateTime")}</span>
                <span className="text-foreground">{selectedDate} • {selectedSlot}</span>
              </div>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder={t("appt.patientName")}
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring outline-none"
              />
              <input
                type="tel"
                placeholder={t("appt.phone")}
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring outline-none"
              />
            </div>
            <button
              onClick={handleConfirm}
              disabled={isCreating}
              className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isCreating ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader className="w-4 h-4 animate-spin" />
                  {t("appt.booking")}
                </span>
              ) : (
                t("appt.confirm")
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back Button */}
      {step > 0 && !booked && (
        <button
          onClick={() => setStep(step - 1)}
          className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("common.back") || "Back"}
        </button>
      )}
    </div>
  );
};

export default BookAppointment;
