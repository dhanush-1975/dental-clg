import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, X } from "lucide-react";
import { apiConfig } from "@/services/apiConfig";
import { Link } from "react-router-dom";

export const SetupNotification = () => {
  const [setupStatus, setSetupStatus] = useState<{
    isReady: boolean;
    tablesExist: boolean;
  } | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    checkSetupStatus();
  }, []);

  const checkSetupStatus = async () => {
    try {
      const diagnostics = await apiConfig.diagnostics();
      const allTablesReady = Object.values(diagnostics.tablesStatus).every(v => v);
      setSetupStatus({
        isReady: allTablesReady,
        tablesExist: allTablesReady
      });
    } catch (error) {
      setSetupStatus({
        isReady: false,
        tablesExist: false
      });
    }
  };

  if (!setupStatus || setupStatus.isReady || dismissed) {
    return null;
  }

  return (
    <div className="fixed top-20 left-4 right-4 z-40 max-w-md">
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 shadow-lg">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-amber-900 text-sm">Database Setup Required</h3>
          <p className="text-xs text-amber-800 mt-1">
            The appointment system needs database configuration to work. {' '}
            <Link 
              to="/admin/setup" 
              className="underline font-semibold hover:text-amber-700"
            >
              Complete Setup →
            </Link>
          </p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-amber-600 hover:text-amber-800 p-1"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
