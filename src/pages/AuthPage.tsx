import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const AuthPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        navigate("/admin", { replace: true });
      } else {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
        if (error) throw error;
        if (data.session) navigate("/admin", { replace: true });
        else toast.success("Verifică email-ul pentru confirmare.");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Autentificarea nu a reușit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-dvh flex items-center justify-center bg-cream px-4">
      <div className="w-full max-w-sm bg-card rounded-xl p-8 shadow-sm">
        <h1 className="font-serif text-2xl text-center text-card-foreground mb-1">
          Wedding Builder
        </h1>
        <p className="text-sm text-muted-foreground text-center mb-6">
          {isLogin ? "Conectează-te la contul tău" : "Creează un cont nou"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="auth-email" className="sr-only">Email</label>
          <input
            id="auth-email"
            autoComplete="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-sans focus:outline-none focus:ring-1 focus:ring-sage"
          />
          <label htmlFor="auth-password" className="sr-only">Parolă</label>
          <input
            id="auth-password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            type="password"
            placeholder="Parolă"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-sans focus:outline-none focus:ring-1 focus:ring-sage"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-sage text-primary-foreground text-sm font-sans tracking-wide hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {loading ? "Se procesează..." : isLogin ? "CONECTARE" : "ÎNREGISTRARE"}
          </button>
        </form>

        <button
          type="button"
          disabled={loading}
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center text-sm text-muted-foreground mt-4 hover:text-card-foreground transition-colors"
        >
          {isLogin
            ? "Nu ai cont? Înregistrează-te"
            : "Ai deja cont? Conectează-te"}
        </button>
      </div>
    </main>
  );
};

export default AuthPage;
