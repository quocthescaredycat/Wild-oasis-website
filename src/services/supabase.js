import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://mxnjjknntzsurvnaywbj.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14bmpqa25udHpzdXJ2bmF5d2JqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyMzM0MzcsImV4cCI6MjA2OTgwOTQzN30.d68QV0bOOQwdVWTYjFOPdXIatNiAxxOVYcPj7UNpePQ";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
