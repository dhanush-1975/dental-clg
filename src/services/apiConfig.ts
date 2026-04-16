// API Configuration and optimization settings
import { supabase } from "@/integrations/supabase/client";

// Configure retry logic with exponential backoff
const retryWithBackoff = async (
  fn: () => Promise<any>,
  retries = 3,
  delay = 1000
): Promise<any> => {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    
    // Wait before retrying
    await new Promise(resolve => setTimeout(resolve, delay));
    
    // Retry with increased delay
    return retryWithBackoff(fn, retries - 1, delay * 2);
  }
};

export const apiConfig = {
  // Supabase client instance
  client: supabase,

  // Health check - verify connection and tables
  async healthCheck() {
    try {
      // Check if we can connect to Supabase
      const { data, error } = await supabase
        .from('departments')
        .select('id')
        .limit(1);
      
      if (error) {
        console.warn('⚠️ Health check failed:', error.message);
        return false;
      }
      
      console.log('✅ Database connection OK');
      return true;
    } catch (err) {
      console.error('❌ Health check error:', err);
      return false;
    }
  },

  // Diagnostic check - detailed connectivity info
  async diagnostics() {
    const diagnostics = {
      supabaseUrl: import.meta.env.VITE_SUPABASE_URL ? '✅ Configured' : '❌ Missing',
      supabaseKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ? '✅ Configured' : '❌ Missing',
      isConnected: await this.healthCheck(),
      tablesStatus: {} as Record<string, boolean>,
    };

    // Check each table
    for (const table of ['departments', 'doctors', 'appointments']) {
      try {
        const { error } = await supabase
          .from(table)
          .select('id')
          .limit(1);
        diagnostics.tablesStatus[table] = !error;
      } catch {
        diagnostics.tablesStatus[table] = false;
      }
    }

    return diagnostics;
  },

  // Wrapper for all queries with retry logic
  async executeQuery<T>(
    fn: () => Promise<{ data: T | null; error: any }>,
    retries = 2
  ): Promise<T> {
    return retryWithBackoff(async () => {
      const { data, error } = await fn();
      if (error) throw error;
      return data;
    }, retries);
  },

  // Wrapper for mutations with retry logic
  async executeMutation<T>(
    fn: () => Promise<{ data: T | null; error: any }>,
    retries = 1
  ): Promise<T> {
    return retryWithBackoff(async () => {
      const { data, error } = await fn();
      if (error) throw error;
      return data;
    }, retries);
  },
};

// Default API timeout (ms)
export const API_TIMEOUT = 30000;

// Batch settings for performance
export const BATCH_SIZE = 50;

// Cache invalidation settings (in ms)
export const CACHE_DURATIONS = {
  SHORT: 1000 * 60, // 1 minute
  MEDIUM: 1000 * 60 * 5, // 5 minutes
  LONG: 1000 * 60 * 30, // 30 minutes
};
