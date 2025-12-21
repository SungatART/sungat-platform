import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vmldjoeqmgszaafcnzjn.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtbGRqb2VxbWdzemFhZmNuempuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxNzA1NjUsImV4cCI6MjA4MDc0NjU2NX0.RGeja9fy3wLM9UvupvFvln9iQTFspned2FOvsbR3SEg";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
