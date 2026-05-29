import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://xiriwzjitotmtgiyvbvq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhpcml3emppdG90bXRnaXl2YnZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MzI2MTQsImV4cCI6MjA5NTEwODYxNH0.1iYBqxke0M1I5X4XrhefYZkHcod5zFVjkJjIWejzero";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
