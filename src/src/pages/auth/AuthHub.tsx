import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Stethoscope, GraduationCap, Shield, Lock, Users, BookOpen } from "lucide-react";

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
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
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
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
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
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50 dark:bg-red-950",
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
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background pt-20 pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-4">
          {lang === "en" ? "Welcome to RRDCH SmartCare" : "RRDCH SmartCare ಗೆ ಸ್ವಾಗತ"}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {lang === "en"
            ? "Choose your role to access personalized services and resources"
            : "ವ್ಯಕ್ತಿಗತಗೃತ ಸೇವೆಗಳು ಮತ್ತು ಸಂಪನ್ನಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ"}
        </p>
      </motion.div>

      {/* Login Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4"
      >
        {loginOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <motion.div
              key={index}
              variants={item}
              className="h-full"
              onClick={() => navigate(option.path)}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`${option.bgColor} rounded-xl border border-border h-full cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden group`}>
                {/* Top Accent Bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${option.color}`} />

                {/* Content */}
                <div className="p-6 flex flex-col h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${option.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-foreground mb-2">{option.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-1">{option.description}</p>

                  {/* Features List */}
                  <div className="space-y-2 mb-6">
                    {option.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${option.color}`} />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(option.path);
                    }}
                    className={`w-full py-2.5 px-4 rounded-lg bg-gradient-to-r ${option.color} text-white font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn`}
                  >
                    {lang === "en" ? "Login Now" : "ಈಗ ಲಾಗಿನ್ ಮಾಡಿ"}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Info Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-16 max-w-4xl mx-auto px-4"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Lock,
              title: lang === "en" ? "Secure Access" : "ಸುರಕ್ಷಿತ ಪ್ರವೇಶ",
              description: lang === "en"
                ? "Enterprise-grade security with encryption"
                : "ಎನ್‌ಕ್ರಿಪ್ಶನ್‌ನೊಂದಿಗೆ ಎಂಟರ್‌ಪ್ರೈಜ್-ಗ್ರೇಡ್ ಸುರಕ್ಷೆ",
            },
            {
              icon: Users,
              title: lang === "en" ? "Multi-Role System" : "ಬಹು-ಪಾತ್ರ ವ್ಯವಸ್ಥೆ",
              description: lang === "en"
                ? "Tailored experience for each user type"
                : "ಪ್ರತಿಯೊಂದು ಬಳಕೆದಾರ ಲೋಪಕ್ಕೆ ಸ್ವತಂತ್ರ ಅನುಭವ",
            },
            {
              icon: BookOpen,
              title: lang === "en" ? "24/7 Support" : "24/7 ಸಹಾಯತೆ",
              description: lang === "en"
                ? "Round-the-clock assistance available"
                : "ನಿಸ್ತಂತುರ ಸಹಾಯತೆ ಲಭ್ಯವಾಗಿದೆ",
            },
          ].map((feature, idx) => {
            const FeatureIcon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <FeatureIcon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Demo Credentials Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-12 max-w-4xl mx-auto px-4"
      >
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            {lang === "en" ? "Demo Credentials" : "ಡೆಮೋ ಪ್ರಮಾಣಪತ್ರಗಳು"}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                role: lang === "en" ? "Patient" : "ರೋಗಿ",
                email: "patient@example.com",
                pass: "password123",
              },
              {
                role: lang === "en" ? "Student" : "ವಿದ್ಯಾರ್ಥಿ",
                email: "student@rrdch.edu.in",
                pass: "password123",
                reg: "REG-2024-001",
              },
              {
                role: lang === "en" ? "Admin" : "ನಿರ್ವಾಹಕ",
                email: "admin@rrdch.edu.in",
                pass: "adminpassword123",
                twofa: "123456",
              },
            ].map((cred, idx) => (
              <div key={idx} className="bg-muted rounded-lg p-4">
                <p className="font-semibold text-foreground mb-2">{cred.role}</p>
                <div className="space-y-1 text-xs font-mono text-muted-foreground">
                  {cred.reg && <p>📌 {cred.reg}</p>}
                  <p>📧 {cred.email}</p>
                  <p>🔑 {cred.pass}</p>
                  {cred.twofa && <p>🔐 {cred.twofa}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthHub;
