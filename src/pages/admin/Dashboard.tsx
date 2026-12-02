import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Users, FileText, CheckCircle, XCircle } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ invitations: 0, totalRsvp: 0, confirmed: 0, declined: 0 });

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { count: invCount } = await supabase
        .from("invitations")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);

      const { data: invitations } = await supabase
        .from("invitations")
        .select("id")
        .eq("user_id", user.id);

      if (!invitations?.length) {
        setStats({ invitations: invCount || 0, totalRsvp: 0, confirmed: 0, declined: 0 });
        return;
      }

      const ids = invitations.map((i) => i.id);
      const { data: rsvps } = await supabase
        .from("rsvp_responses")
        .select("attendance")
        .in("invitation_id", ids);

      setStats({
        invitations: invCount || 0,
        totalRsvp: rsvps?.length || 0,
        confirmed: rsvps?.filter((r) => r.attendance === "yes").length || 0,
        declined: rsvps?.filter((r) => r.attendance === "no").length || 0,
      });
    };
    load();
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

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="bg-card rounded-xl p-5 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <card.icon size={18} className={card.color} />
              <span className="text-xs text-muted-foreground font-sans">{card.label}</span>
            </div>
            <p className="text-2xl font-serif text-card-foreground">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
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
