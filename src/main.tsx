import { createRoot } from "react-dom/client";
import { isSupabaseConfigured } from "@/integrations/supabase/env";
import "./index.css";

const root = createRoot(document.getElementById("root")!);

function startupMessage(message: string) {
  return (
    <main className="grid min-h-dvh place-items-center p-4 text-center">
      <p role="status">{message}</p>
    </main>
  );
}

if (isSupabaseConfigured) {
  import("./App").then(
    ({ default: App }) => root.render(<App />),
    () => root.render(startupMessage("Aplicația nu a putut fi pornită. Reîncarcă pagina.")),
  );
} else {
  root.render(
    startupMessage("Configurează VITE_SUPABASE_URL și VITE_SUPABASE_PUBLISHABLE_KEY înainte de pornire."),
  );
}
