import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { DEFAULT_INVITATION_CONTENT, InvitationContent } from "@/types/invitation";
import { toast } from "sonner";
import { Copy, Eye } from "lucide-react";
import type { Json } from "@/integrations/supabase/types";

const TEMPLATES: { name: string; description: string; content: InvitationContent }[] = [
  {
    name: "Sage & Elegance",
    description: "Template clasic cu paletă sage/bej, tipografie serif elegantă și timeline cu iconițe.",
    content: DEFAULT_INVITATION_CONTENT,
  },
];

const Templates = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const useTemplate = async (template: typeof TEMPLATES[0]) => {
    if (!user) {
      toast.error("Trebuie să fii conectat");
      return;
    }
    const slug = `invite-${Date.now()}`;
    const { data, error } = await supabase
      .from("invitations")
      .insert({
        title: `${template.content.groomName} & ${template.content.brideName}`,
        slug,
        user_id: user.id,
        content: template.content as unknown as Json,
      })
      .select("id")
      .single();

    if (error) {
      toast.error("Eroare la creare");
      return;
    }
    toast.success("Invitație creată din template!");
    navigate(`/admin/editor/${data.id}`);
  };

  return (
    <div>
      <h2 className="font-serif text-2xl text-card-foreground mb-2">Template-uri gratuite</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Alege un template și personalizează-l complet pentru nunta ta.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEMPLATES.map((t, i) => (
          <div key={i} className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="aspect-[3/4] bg-cream flex items-center justify-center">
              <div className="text-center p-6">
                <p className="text-xs tracking-[0.3em] text-muted-foreground mb-2">SAVE THE DATE</p>
                <p className="font-serif text-2xl text-card-foreground">
                  {t.content.groomName} & {t.content.brideName}
                </p>
                <p className="font-script text-lg text-sage mt-2">{t.content.weddingDateDisplay}</p>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-serif text-lg text-card-foreground">{t.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">{t.description}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => useTemplate(t)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-sage text-primary-foreground rounded-lg text-sm font-sans hover:opacity-90"
                >
                  <Copy size={14} /> Folosește
                </button>
                <a
                  href="/"
                  target="_blank"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm text-muted-foreground hover:bg-muted/50"
                >
                  <Eye size={14} /> Preview
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Templates;
