import { createClient } from "@supabase/supabase-js";

// تأكد من وضع المتغيرات في ملف .env.local الخاص بك
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);
