import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Users, FileText, CheckCircle, XCircle } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ invitations: 0, totalRsvp: 0, confirmed: 0, declined: 0 });

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!user) return;
    let active = true;
    setStatus("loading");
    const count = { count: "exact", head: true } as const;
    void Promise.all([
      supabase.from("invitations").select("id", count).eq("user_id", user.id).eq("is_template", false),
      supabase.from("rsvp_responses").select("id", count).eq("attendance", "yes"),
      supabase.from("rsvp_responses").select("id", count).eq("attendance", "no"),
    ]).then(([invitations, yes, no]) => {
      if (!active) return;
      if (invitations.error || yes.error || no.error) {
        setStatus("error");
        return;
      }
      const confirmed = yes.count ?? 0;
      const declined = no.count ?? 0;
      setStats({ invitations: invitations.count ?? 0, totalRsvp: confirmed + declined, confirmed, declined });
      setStatus("ready");
    });
    return () => { active = false; };
  }, [user]);

  const cards = [
    { label: "Invitații", value: stats.invitations, icon: FileText, color: "text-sage" },
    { label: "Total RSVP", value: stats.totalRsvp, icon: Users, color: "text-sage" },
    { label: "Confirmați", value: stats.confirmed, icon: CheckCircle, color: "text-green-600" },
    { label: "Refuzați", value: stats.declined, icon: XCircle, color: "text-red-500" },
  ];

  return (
    <div>
      <h2 className="font-serif text-2xl text-card-foreground mb-6">
        Dashboard
      </h2>

      {status === "error" && <p role="alert" className="mb-4 text-sm text-destructive">Statisticile nu au putut fi încărcate.</p>}
      <div aria-busy={status === "loading"} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="bg-card rounded-xl p-5 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <card.icon size={18} className={card.color} />
              <span className="text-xs text-muted-foreground font-sans">{card.label}</span>
            </div>
            <p className="text-2xl font-serif text-card-foreground">{status === "ready" ? card.value : "—"}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/admin/invitations"
          className="px-5 py-2.5 bg-sage text-primary-foreground rounded-lg text-sm font-sans hover:opacity-90 transition-opacity"
        >
          Gestionează invitații
        </Link>
        <Link
          to="/admin/templates"
          className="px-5 py-2.5 border border-sage text-sage rounded-lg text-sm font-sans hover:bg-sage/5 transition-colors"
        >
          Vezi template-uri
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
