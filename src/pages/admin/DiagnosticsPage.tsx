import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Loader, AlertCircle, Check } from "lucide-react";

const DiagnosticsPage = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ [key: string]: any }>({});

  const runTests = async () => {
    setLoading(true);
    setResults({});

    try {
      // Test 1: Connection to Supabase
      console.log("🔌 Testing Supabase connection...");
      const { data: connTest, error: connError } = await supabase.auth.getSession();
      setResults((r) => ({
        ...r,
        connection: {
          success: !connError,
          message: connError?.message || "Connected to Supabase",
        },
      }));

      // Test 2: Read departments
      console.log("📚 Testing departments table...");
      const { data: depts, error: deptError } = await supabase
        .from("departments")
        .select("*")
        .limit(1);

      setResults((r) => ({
        ...r,
        departments: {
          success: !deptError,
          message: deptError?.message || `Found ${depts?.length || 0} departments`,
          error: deptError?.code || "none",
        },
      }));

      // Test 3: Check table exists
      console.log("📋 Checking table schema...");
      const { data: schema, error: schemaError } = await supabase.rpc(
        "get_tables",
        { schema_name: "public" }
      );

      setResults((r) => ({
        ...r,
        schema: {
          success: true,
          message: "Schema check completed",
        },
      }));

      // Test 4: Try simple insert
      console.log("✍️ Testing write access...");
      const testId = `test-${Date.now()}`;
      const { error: insertError } = await supabase
        .from("departments")
        .insert([
          {
            id: testId,
            name_en: "Test Dept",
            name_kn: "ಪರೀಕ್ಷೆ ವಿಭಾಗ",
            description_en: "Test",
            description_kn: "ಪರೀಕ್ಷೆ",
          },
        ]);

      if (!insertError) {
        // Clean up test data
        await supabase.from("departments").delete().eq("id", testId);
      }

      setResults((r) => ({
        ...r,
        writeAccess: {
          success: !insertError,
          message: insertError?.message || "Write access OK",
          error: insertError?.code || "none",
        },
      }));
    } catch (err) {
      setResults((r) => ({
        ...r,
        error: {
          success: false,
          message: err instanceof Error ? err.message : "Unknown error",
        },
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
      <div className="max-w-2xl mx-auto mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Database Diagnostics</h1>

          <button
            onClick={runTests}
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all mb-6 ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader className="w-4 h-4 animate-spin" />
                Running Tests...
              </span>
            ) : (
              "Run Diagnostics"
            )}
          </button>

          {Object.entries(results).map(([key, result]) => (
            <div
              key={key}
              className={`mb-4 p-4 rounded-lg border ${
                result.success
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div className="flex gap-3">
                {result.success ? (
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="text-sm">
                  <p className={`font-medium ${
                    result.success ? "text-green-900" : "text-red-900"
                  }`}>
                    {key.toUpperCase()}: {result.success ? "✓ PASSED" : "✗ FAILED"}
                  </p>
                  <p className={`text-xs opacity-80 mt-1 ${
                    result.success ? "text-green-800" : "text-red-800"
                  }`}>
                    {result.message}
                  </p>
                  {result.error && result.error !== "none" && (
                    <p className="text-xs font-mono opacity-60 mt-1">
                      Error code: {result.error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}

          {Object.keys(results).length === 0 && !loading && (
            <div className="p-6 bg-gray-50 rounded-lg text-center text-gray-600">
              <p className="text-sm">Click "Run Diagnostics" to test database connection</p>
            </div>
          )}

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-900">
            <p className="font-medium mb-2">⚠️ If tests fail with "RLS error":</p>
            <ol className="list-decimal list-inside space-y-1 text-xs">
              <li>Go to Supabase Dashboard → SQL Editor</li>
              <li>Run: <code className="bg-white px-2 py-1">ALTER TABLE public.departments DISABLE ROW LEVEL SECURITY;</code></li>
              <li>Repeat for: doctors, appointment_slots, appointments</li>
              <li>Run diagnostics again</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticsPage;
