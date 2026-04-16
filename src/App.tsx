import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmartCareChat from "@/components/SmartCareChat";
import HomePage from "@/pages/HomePage";
import PatientPortal from "@/pages/patient/PatientPortal";
import BookAppointment from "@/pages/patient/BookAppointment";
import OPDQueue from "@/pages/patient/OPDQueue";
import SymptomChecker from "@/pages/patient/SymptomChecker";
import StudentPortal from "@/pages/student/StudentPortal";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import DatabaseSeeder from "@/pages/admin/DatabaseSeeder";
import DiagnosticsPage from "@/pages/admin/DiagnosticsPage";
import SetupGuide from "@/pages/admin/SetupGuide";
import VirtualTour from "@/pages/VirtualTour";
import AuthHub from "@/pages/auth/AuthHub";
import PatientLogin from "@/pages/auth/PatientLogin";
import StudentLogin from "@/pages/auth/StudentLogin";
import AdminLogin from "@/pages/auth/AdminLogin";
import NotFound from "./pages/NotFound";

// Optimized QueryClient for reduced latency and better caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: 'stale',
      refetchOnMount: 'stale',
    },
    mutations: {
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Sonner />
          <BrowserRouter>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  
                  {/* Auth Hub - Combined Login */}
                  <Route path="/login" element={<AuthHub />} />
                  
                  {/* Individual Auth Routes */}
                  <Route path="/login/patient" element={<PatientLogin />} />
                  <Route path="/login/student" element={<StudentLogin />} />
                  <Route path="/login/admin" element={<AdminLogin />} />
                  
                  {/* Patient Routes */}
                  <Route path="/patient" element={<PatientPortal />} />
                  <Route path="/patient/book" element={<BookAppointment />} />
                  <Route path="/patient/opd" element={<OPDQueue />} />
                  <Route path="/patient/symptoms" element={<SymptomChecker />} />
                  
                  {/* Student Routes */}
                  <Route path="/student" element={<StudentPortal />} />
                  
                  {/* Admin Routes */}
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/seed" element={<DatabaseSeeder />} />
                  <Route path="/admin/diagnostics" element={<DiagnosticsPage />} />
                  <Route path="/admin/setup" element={<SetupGuide />} />
                  
                  {/* Other Routes */}
                  <Route path="/virtual-tour" element={<VirtualTour />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
              <SmartCareChat />
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
