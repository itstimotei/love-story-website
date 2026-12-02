import { createRoot } from "react-dom/client";
import { isSupabaseConfigured } from "@/integrations/supabase/env";
import "./index.css";

const root = createRoot(document.getElementById("root")!);

function StartupMessage({ children }: { children: string }) {
  return (
    <main className="grid min-h-dvh place-items-center p-4 text-center">
      <p role="status">{children}</p>
    </main>
  );
}

if (isSupabaseConfigured) {
  import("./App").then(
    ({ default: App }) => root.render(<App />),
    () => root.render(<StartupMessage>Aplicația nu a putut fi pornită. Reîncarcă pagina.</StartupMessage>),
  );
} else {
  root.render(
    <StartupMessage>Configurează VITE_SUPABASE_URL și VITE_SUPABASE_PUBLISHABLE_KEY înainte de pornire.</StartupMessage>,
  );
}
