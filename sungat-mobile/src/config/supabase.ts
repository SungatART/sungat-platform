import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://eibpggemygcaodazgfuk.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpYnBnZ2VteWdjYW9kYXpnZnVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwODEwNjMsImV4cCI6MjA4MTY1NzA2M30._GVCRa0VwIS-Y9078X4f2xNPyHh90xHZ9M4jBF-fHsI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
