import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react";
import { toast } from "sonner";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    twoFactorCode: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [show2FA, setShow2FA] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = lang === "en" ? "Email is required" : "ಇಮೇಲ್ ಅಗತ್ಯವಾಗಿದೆ";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = lang === "en" ? "Invalid email format" : "ಅಮಾನ್ಯ ಇಮೇಲ್ ಫಾರ್ಮೇಟ್";
    }

    if (!formData.password) {
      newErrors.password = lang === "en" ? "Password is required" : "ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಾಗಿದೆ";
    } else if (formData.password.length < 8) {
      newErrors.password =
        lang === "en" ? "Password must be at least 8 characters" : "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು";
    }

    if (show2FA && !formData.twoFactorCode) {
      newErrors.twoFactorCode = lang === "en" ? "2FA code is required" : "2FA ಕೋಡ್ ಅಗತ್ಯವಾಗಿದೆ";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!show2FA) {
      // First step: validate email and password
      if (!formData.email || !formData.password) {
        const newErrors: Record<string, string> = {};
        if (!formData.email) {
          newErrors.email = lang === "en" ? "Email is required" : "ಇಮೇಲ್ ಅಗತ್ಯವಾಗಿದೆ";
        }
        if (!formData.password) {
          newErrors.password = lang === "en" ? "Password is required" : "ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಾಗಿದೆ";
        }
        setErrors(newErrors);
        return;
      }

      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setShow2FA(true);
        toast.info(
          lang === "en"
            ? "Enter the 2FA code sent to your email"
            : "ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಿದ 2FA ಕೋಡ್ ನಿರ್ವಹಿಸಿ"
        );
      } finally {
        setIsLoading(false);
      }
    } else {
      // Second step: validate 2FA code and complete login
      if (!validateForm()) {
        return;
      }

      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Store user info in localStorage (demo)
        localStorage.setItem(
          "admin_user",
          JSON.stringify({
            email: formData.email,
            role: "admin",
            loginTime: new Date().toISOString(),
          })
        );

        toast.success(
          lang === "en"
            ? "Welcome back, Admin! Access granted."
            : "ಸ್ವಾಗತವೆ, ಆಡ್ಮಿನ್! ಪ್ರವೇಶ ಅನುಮತಿಸಲಾಯಿತು."
        );

        navigate("/admin");
      } catch (error) {
        toast.error(
          lang === "en"
            ? "Invalid 2FA code. Please try again."
            : "ಅಮಾನ್ಯ 2FA ಕೋಡ್. ದಯವಿಚೆಯ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
        );
      } finally {
        setIsLoading(false);
      }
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
          <div className="bg-gradient-to-r from-destructive to-orange-600 p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">RRDCH</h1>
                <p className="text-xs opacity-90">Admin Dashboard</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {lang === "en" ? "Admin Login" : "ನಿರ್ವಾಹಕ ಲಾಗಿನ್"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {lang === "en"
                  ? "Secure access to hospital administration system"
                  : "ಆಸ್ಪತ್ರೆ ಅಡ್ಮಿನಿಸ್ಟ್ರೇಶನ್ ಸಿಸ್ಟಮ್‌ಗೆ ನೇರ ಪ್ರವೇಶ"}
              </p>
            </div>

            {!show2FA ? (
              <>
                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    {lang === "en" ? "Admin Email" : "ಆಡ್ಮಿನ್ ಇಮೇಲ್"}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="admin@rrdch.edu.in"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: "" });
                        }
                      }}
                      className={`w-full pl-8 pr-3 py-2 rounded-md border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-destructive transition ${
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
                      className={`w-full pl-8 pr-10 py-2 rounded-md border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-destructive transition ${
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
              </>
            ) : (
              <>
                {/* 2FA Code Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    {lang === "en" ? "Two-Factor Authentication Code" : "ಎರಡು-ಅಂಶ ಪ್ರಮಾಣೀಕರಣ ಕೋಡ್"}
                  </label>
                  <input
                    type="text"
                    placeholder="000000"
                    maxLength={6}
                    value={formData.twoFactorCode}
                    onChange={(e) => {
                      setFormData({ ...formData, twoFactorCode: e.target.value.replace(/\D/g, "") });
                      if (errors.twoFactorCode) {
                        setErrors({ ...errors, twoFactorCode: "" });
                      }
                    }}
                    className={`w-full px-3 py-2 rounded-md border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-destructive transition text-center text-2xl tracking-widest font-mono ${
                      errors.twoFactorCode ? "border-destructive focus:ring-destructive" : "border-input"
                    }`}
                  />
                  {errors.twoFactorCode && (
                    <p className="text-xs text-destructive">{errors.twoFactorCode}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {lang === "en"
                      ? "Enter the 6-digit code from your authenticator app"
                      : "ನಿಮ್ಮ ದರಿದ್ರ್ಯ ಮೂಲಕ 6-ಅಂಕಿ ಕೋಡ್ ನಿರ್ವಹಿಸಿ"}
                  </p>
                </div>

                {/* Back Button */}
                <button
                  type="button"
                  onClick={() => {
                    setShow2FA(false);
                    setFormData({ ...formData, twoFactorCode: "" });
                  }}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  {lang === "en" ? "← Back to login" : "← ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ"}
                </button>
              </>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-3 rounded-md bg-gradient-to-r from-destructive to-orange-600 text-destructive-foreground font-semibold hover:opacity-90 disabled:opacity-75 disabled:cursor-wait transition"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  {show2FA
                    ? lang === "en"
                      ? "Verifying..."
                      : "ಸಂಪಾದನೆ..."
                    : lang === "en"
                      ? "Sending 2FA..."
                      : "2FA ಕಳುಹಿಸುತ್ತಿದೆ..."}
                </span>
              ) : show2FA ? (
                lang === "en" ? "Verify & Login" : "ಪರಿಶೀಲನೆ & ಲಾಗಿನ್"
              ) : (
                lang === "en" ? "Send 2FA Code" : "2FA ಕೋಡ್ ಕಳುಹಿಸಿ"
              )}
            </button>

            {/* Links */}
            {!show2FA && (
              <div className="text-center text-sm">
                <a href="#" className="text-destructive hover:underline">
                  {lang === "en" ? "Forgot password?" : "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತುಬಿದ್ದೀರಿ?"}
                </a>
              </div>
            )}
          </form>

          {/* Security Notice */}
          <div className="bg-muted/50 px-6 py-4 border-t border-border">
            <div className="flex gap-2 items-start">
              <Shield className="w-3.5 h-3.5 text-destructive mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground">
                {lang === "en"
                  ? "This is a secure area. All access is logged and monitored."
                  : "ಇದು ಸುರಕ್ಷಿತ ಪ್ರದೇಶ. ಎಲ್ಲಾ ಪ್ರವೇಶ ದಾಖಲಾದ ಮತ್ತು ಗಮನಿಸಲಾದ."}
              </p>
            </div>
          </div>

          {/* Demo Credentials */}
          <div className="bg-destructive/5 px-6 py-4">
            <p className="text-xs font-medium text-muted-foreground mb-2">
              {lang === "en" ? "Demo Credentials:" : "ಡೆಮೋ ಪ್ರಮಾಣಪತ್ರಗಳು:"}
            </p>
            <div className="space-y-1 text-xs text-muted-foreground font-mono">
              <p>📧 admin@rrdch.edu.in</p>
              <p>🔑 adminpassword123</p>
              <p>🔐 2FA Code: 123456</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
