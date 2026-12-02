export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
export const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const isSupabaseConfigured = (() => {
  if (!supabaseUrl || !supabaseKey) return false;
  try {
    const { protocol, hostname } = new URL(supabaseUrl);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
    return protocol === "https:" || (local && protocol === "http:");
  } catch {
    return false;
  }
})();
