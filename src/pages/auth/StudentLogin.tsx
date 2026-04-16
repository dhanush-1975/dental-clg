import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eye, EyeOff, Mail, Lock, GraduationCap } from "lucide-react";
import { toast } from "sonner";

const StudentLogin = () => {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    registrationNumber: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.registrationNumber) {
      newErrors.registrationNumber =
        lang === "en" ? "Registration number is required" : "ನೋಂದಣಿ ಸಂಖ್ಯೆ ಅಗತ್ಯವಾಗಿದೆ";
    }

    if (!formData.email) {
      newErrors.email = lang === "en" ? "Email is required" : "ಇಮೇಲ್ ಅಗತ್ಯವಾಗಿದೆ";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = lang === "en" ? "Invalid email format" : "ಅಮಾನ್ಯ ಇಮೇಲ್ ಫಾರ್ಮೇಟ್";
    }

    if (!formData.password) {
      newErrors.password = lang === "en" ? "Password is required" : "ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಾಗಿದೆ";
    } else if (formData.password.length < 6) {
      newErrors.password =
        lang === "en" ? "Password must be at least 6 characters" : "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Store user info in localStorage (demo)
      localStorage.setItem(
        "student_user",
        JSON.stringify({
          registrationNumber: formData.registrationNumber,
          email: formData.email,
          role: "student",
          loginTime: new Date().toISOString(),
        })
      );

      toast.success(
        lang === "en"
          ? "Login successful! Welcome to the Academic Hub."
          : "ಲಾಗಿನ್ ಯಶಸ್ವಿ! ಶೈಕ್ಷಣಿಕ ಕೇಂದ್ರಕ್ಕೆ ಸ್ವಾಗತ."
      );

      navigate("/student");
    } catch (error) {
      toast.error(
        lang === "en"
          ? "Login failed. Please try again."
          : "ಲಾಗಿನ್ ವಿಫಲ. ದಯವಿಚೆಯ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-lg shadow-lg border border-border overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-accent to-purple-600 p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">RRDCH</h1>
                <p className="text-xs opacity-90">Student Portal</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {lang === "en" ? "Student Login" : "ವಿದ್ಯಾರ್ಥಿ ಲಾಗಿನ್"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {lang === "en"
                  ? "Access course materials and academic resources"
                  : "ಕೋರ್ಸ್ ವಸ್ತುಗಳು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ನಗಳನ್ನು ಪ್ರವೇಶಿಸಿ"}
              </p>
            </div>

            {/* Registration Number Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {lang === "en" ? "Registration Number" : "ನೋಂದಣಿ ಸಂಖ್ಯೆ"}
              </label>
              <input
                type="text"
                placeholder="REG-2024-001"
                value={formData.registrationNumber}
                onChange={(e) => {
                  setFormData({ ...formData, registrationNumber: e.target.value });
                  if (errors.registrationNumber) {
                    setErrors({ ...errors, registrationNumber: "" });
                  }
                }}
                className={`w-full px-3 py-2 rounded-md border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition ${
                  errors.registrationNumber ? "border-destructive focus:ring-destructive" : "border-input"
                }`}
              />
              {errors.registrationNumber && (
                <p className="text-xs text-destructive">{errors.registrationNumber}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {lang === "en" ? "Email Address" : "ಇಮೇಲ್ ವಿಳಾಸ"}
              </label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="student@rrdch.edu.in"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) {
                      setErrors({ ...errors, email: "" });
                    }
                  }}
                  className={`w-full pl-8 pr-3 py-2 rounded-md border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition ${
                    errors.email ? "border-destructive focus:ring-destructive" : "border-input"
                  }`}
                />
              </div>
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {lang === "en" ? "Password" : "ಪಾಸ್‌ವರ್ಡ್"}
              </label>
              <div className="relative">
                <Lock className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    if (errors.password) {
                      setErrors({ ...errors, password: "" });
                    }
                  }}
                  className={`w-full pl-8 pr-10 py-2 rounded-md border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition ${
                    errors.password ? "border-destructive focus:ring-destructive" : "border-input"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-input cursor-pointer"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                {lang === "en" ? "Remember me" : "ನನ್ನನ್ನು ನೆನಪಿ ಇರಿ"}
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-md bg-gradient-to-r from-accent to-purple-600 text-accent-foreground font-semibold hover:opacity-90 disabled:opacity-75 disabled:cursor-wait transition"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  {lang === "en" ? "Logging in..." : "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ..."}
                </span>
              ) : lang === "en" ? (
                "Login"
              ) : (
                "ಲಾಗಿನ್"
              )}
            </button>

            {/* Links */}
            <div className="flex flex-col gap-2 text-center text-sm">
              <a href="#" className="text-accent hover:underline">
                {lang === "en" ? "Forgot password?" : "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತುಬಿದ್ದೀರಿ?"}
              </a>
              <p className="text-muted-foreground">
                {lang === "en" ? "Need help? " : "ಸಹಾಯ ಬೇಕೇ? "}
                <a href="mailto:support@rrdch.edu.in" className="text-accent hover:underline font-medium">
                  {lang === "en" ? "Contact Support" : "ಸಹಾಯತೆ ಸಂಪರ್ಕಿಸಿ"}
                </a>
              </p>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="bg-muted/50 px-6 py-4 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground mb-2">
              {lang === "en" ? "Demo Credentials:" : "ಡೆಮೋ ಪ್ರಮಾಣಪತ್ರಗಳು:"}
            </p>
            <div className="space-y-1 text-xs text-muted-foreground font-mono">
              <p>📌 REG-2024-001</p>
              <p>📧 student@rrdch.edu.in</p>
              <p>🔑 password123</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StudentLogin;
