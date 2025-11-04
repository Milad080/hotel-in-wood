import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://ugsjofwjienbzzbituuu.supabase.co";
const supabaseKey = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVnc2pvZndqaWVuYnp6Yml0dXV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2NTAxOTIsImV4cCI6MjA3MjIyNjE5Mn0.7sWi8jPRpBLaoF6-vZ5FDPFACviNajltQua7nysEoP8`;
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
