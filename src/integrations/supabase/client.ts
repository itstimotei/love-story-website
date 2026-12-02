import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { supabaseKey, supabaseUrl } from "./env";

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);
