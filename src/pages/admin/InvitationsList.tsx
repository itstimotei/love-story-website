import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Plus, ExternalLink, Pencil, Trash2, Users } from "lucide-react";
import { DEFAULT_INVITATION_CONTENT } from "@/types/invitation";
import { toast } from "sonner";
import type { Json } from "@/integrations/supabase/types";

interface Invitation {
  id: string;
  title: string;
  slug: string;
  created_at: string;
  is_template: boolean;
  content: Json;
}

const InvitationsList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("invitations")
      .select("id, title, slug, created_at, is_template, content")
      .eq("user_id", user.id)
      .eq("is_template", false)
      .order("created_at", { ascending: false });
    if (error) toast.error("Invitațiile nu au putut fi încărcate.");
    setInvitations(data ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => { void load(); }, [load]);

  const createNew = async () => {
    if (!user) return;
    const slug = `invite-${crypto.randomUUID()}`;
    const { data, error } = await supabase
      .from("invitations")
      .insert({
        title: "Invitație nouă",
        slug,
        user_id: user.id,
        content: DEFAULT_INVITATION_CONTENT as unknown as Json,
      })
      .select("id")
      .single();

    if (error) {
      toast.error("Eroare la creare");
      return;
    }
    navigate(`/admin/editor/${data.id}`);
  };

  const deleteInv = async (id: string) => {
    if (!confirm("Sigur vrei să ștergi această invitație?")) return;
    const { error } = await supabase.from("invitations").delete().eq("id", id);
    if (error) {
      toast.error("Invitația nu a putut fi ștearsă.");
      return;
    }
    toast.success("Invitație ștearsă");
    load();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-serif text-2xl text-card-foreground">Invitațiile mele</h2>
        <button
          onClick={createNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-sage text-primary-foreground rounded-lg text-sm font-sans hover:opacity-90 transition-opacity"
        >
          <Plus size={16} /> Invitație nouă
        </button>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-sm">Se încarcă...</p>
      ) : invitations.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-xl border border-border">
          <p className="text-muted-foreground text-sm mb-4">Nu ai nicio invitație încă.</p>
          <button
            onClick={createNew}
            className="px-5 py-2.5 bg-sage text-primary-foreground rounded-lg text-sm font-sans hover:opacity-90"
          >
            Creează prima invitație
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {invitations.map((inv) => (
            <div key={inv.id} className="bg-card rounded-xl border border-border p-4 flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-lg text-card-foreground truncate">{inv.title}</h3>
                <p className="text-xs text-muted-foreground font-sans">
                  /{inv.slug} ·{" "}
                  {new Date(inv.created_at).toLocaleDateString("ro-RO")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to={`/admin/rsvp/${inv.id}`}
                  className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground"
                  title="RSVP"
                >
                  <Users size={16} />
                </Link>
                <Link
                  to={inv.content && typeof inv.content === "object" && !Array.isArray(inv.content) && Array.isArray(inv.content.screens) ? `/admin/studio/${inv.id}` : `/admin/editor/${inv.id}`}
                  className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground"
                  title="Editează"
                >
                  <Pencil size={16} />
                </Link>
                <a
                  href={`/invite/${inv.slug}`}
                  target="_blank"
                  rel="noopener"
                  className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground"
                  title="Vezi invitația"
                >
                  <ExternalLink size={16} />
                </a>
                <button
                  onClick={() => deleteInv(inv.id)}
                  className="p-2 rounded-lg hover:bg-destructive/10 text-destructive"
                  title="Șterge"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InvitationsList;
