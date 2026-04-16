import { useState } from "react";
import { Loader, Check, AlertCircle } from "lucide-react";
import { seedDatabaseWithSampleData } from "@/scripts/seedDatabase";

const DatabaseSeeder = () => {
  const [isSeeding, setIsSeeding] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSeed = async () => {
    setIsSeeding(true);
    setResult(null);

    try {
      const res = await seedDatabaseWithSampleData();
      setResult({
        success: res.success,
        message: res.success
          ? "✅ Database seeded successfully! You can now book appointments."
          : "❌ Failed to seed database. Check console for errors."
      });
    } catch (error) {
      setResult({
        success: false,
        message: `❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`
      });
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
      <div className="max-w-md mx-auto mt-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-200">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Database Setup</h1>
            <p className="text-sm text-gray-600">
              Click below to populate the database with sample departments and doctors
            </p>
          </div>

          {result && (
            <div className={`mb-6 p-4 rounded-lg flex gap-3 ${
              result.success
                ? "bg-green-50 border border-green-200"
                : "bg-red-50 border border-red-200"
            }`}>
              {result.success ? (
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <p className={`text-sm ${
                result.success ? "text-green-900" : "text-red-900"
              }`}>
                {result.message}
              </p>
            </div>
          )}

          <button
            onClick={handleSeed}
            disabled={isSeeding}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2 ${
              isSeeding
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            }`}
          >
            {isSeeding ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Seeding Database...
              </>
            ) : (
              "Seed Database"
            )}
          </button>

          <div className="mt-6 text-xs text-gray-600 space-y-2 p-4 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-900">This will create:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>6 Departments (Orthodontics, Oral Surgery, etc.)</li>
              <li>6 Sample Doctors with specializations</li>
              <li>Available appointment slots for next 7 days</li>
            </ul>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900">
            <p className="font-medium mb-2">After seeding:</p>
            <p>Go back to the home page and click "Book Appointment" to test the full flow.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseSeeder;
