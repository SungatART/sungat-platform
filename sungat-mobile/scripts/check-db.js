
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = "https://vmldjoeqmgszaafcnzjn.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtbGRqb2VxbWdzemFhZmNuempuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxNzA1NjUsImV4cCI6MjA4MDc0NjU2NX0.RGeja9fy3wLM9UvupvFvln9iQTFspned2FOvsbR3SEg";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkBackend() {
  console.log(`Checking backend configuration for project: ${supabaseUrl}`);
  let allGood = true;

  // 1. Check verifications table
  const { data: verifications, error: verifError } = await supabase
    .from('verifications')
    .select('id')
    .limit(1);

  if (verifError) {
    console.error("❌ 'verifications' table check failed:", verifError.message);
    if (verifError.code === '42P01') console.log("   -> Hint: Run SUPABASE_VERIFICATION_SCHEMA.sql");
    allGood = false;
  } else {
    console.log("✅ 'verifications' table exists.");
  }

  // 2. Check agency_tasks table (checking columns implicitly by select)
  // We can also check columns on talent_profiles by selecting shadow_name
  const { data: tasks, error: tasksError } = await supabase
    .from('agency_tasks')
    .select('id')
    .limit(1);

  if (tasksError) {
    console.error("❌ 'agency_tasks' table check failed:", tasksError.message);
    if (tasksError.code === '42P01') console.log("   -> Hint: Run SUPABASE_AGENCY_SCHEMA_V2.sql");
    allGood = false;
  } else {
    console.log("✅ 'agency_tasks' table exists.");
  }

  // 3. Check shadow columns in talent_profiles
  const { data: profiles, error: profilesError } = await supabase
    .from('talent_profiles')
    .select('shadow_name')
    .limit(1);

  if (profilesError) {
    console.error("❌ 'talent_profiles' shadow columns check failed:", profilesError.message);
    console.log("   -> Hint: Run SUPABASE_AGENCY_SCHEMA_V2.sql");
    allGood = false;
  } else {
    console.log("✅ 'talent_profiles' has shadow columns.");
  }

  // 4. Check Storage Bucket
  const { data: buckets, error: bucketError } = await supabase
    .storage
    .listBuckets();
  
  if (bucketError) {
    console.error("❌ Failed to list buckets:", bucketError.message);
    allGood = false;
  } else {
    const portfolioBucket = buckets.find(b => b.name === 'portfolio');
    if (portfolioBucket) {
      console.log("✅ 'portfolio' storage bucket exists.");
    } else {
      console.error("❌ 'portfolio' storage bucket NOT found.");
      console.log("   -> Hint: Create a public bucket named 'portfolio' in Supabase Storage.");
      allGood = false;
    }
  }

  if (allGood) {
    console.log("\n🎉 All backend checks passed! You are ready to run the app.");
  } else {
    console.log("\n⚠️  Some checks failed. Please follow the SETUP_INSTRUCTIONS.md.");
  }
}

checkBackend();
