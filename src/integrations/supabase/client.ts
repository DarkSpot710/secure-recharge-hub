import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://xiriwzjitotmtgiyvbvq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh1Y2h4ZmpucWV4amNqYXFodXRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwMDYzNDcsImV4cCI6MjA4MTU4MjM0N30.OeyK1Fyl4YAL7KSpds_Y4e6qZFFBeJEq6eoGKmzgEYA";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
