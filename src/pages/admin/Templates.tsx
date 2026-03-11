import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { DEFAULT_INVITATION_CONTENT, InvitationContent } from "@/types/invitation";
import { toast } from "sonner";
import { Copy, Eye, Plus, Trash2, PenTool, Loader2, LayoutTemplate } from "lucide-react";
import type { Json } from "@/integrations/supabase/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { StudioTemplate } from "@/types/studio";

const BUILT_IN_TEMPLATES: { name: string; description: string; content: InvitationContent }[] = [
  {
    name: "Sage & Elegance",
    description: "Template clasic cu paletă sage/bej, tipografie serif elegantă și timeline cu iconițe.",
    content: DEFAULT_INVITATION_CONTENT,
  },
];

const Templates = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: customTemplates, isLoading } = useQuery({
    queryKey: ["custom-templates", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("invitations")
        .select("*")
        .eq("is_template", true)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const useBuiltInTemplate = async (template: typeof BUILT_IN_TEMPLATES[0]) => {
    if (!user) { toast.error("Trebuie să fii conectat"); return; }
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
    if (error) { toast.error("Eroare la creare"); return; }
    toast.success("Invitație creată din template!");
    navigate(`/admin/editor/${data.id}`);
  };

  const useCustomTemplate = async (tpl: any) => {
    if (!user) { toast.error("Trebuie să fii conectat"); return; }
    const slug = `invite-${Date.now()}`;
    const studioContent = tpl.content as unknown as StudioTemplate;
    const { data, error } = await supabase
      .from("invitations")
      .insert({
        title: studioContent.name || tpl.title,
        slug,
        user_id: user.id,
        content: tpl.content,
      })
      .select("id")
      .single();
    if (error) { toast.error("Eroare la creare"); return; }
    toast.success("Invitație creată din template-ul tău!");
    navigate(`/admin/editor/${data.id}`);
  };

  const deleteTemplate = async (id: string) => {
    const { error } = await supabase.from("invitations").delete().eq("id", id);
    if (error) { toast.error("Eroare la ștergere"); return; }
    toast.success("Template șters!");
    queryClient.invalidateQueries({ queryKey: ["custom-templates"] });
  };

  const editTemplate = (id: string) => {
    navigate(`/admin/studio/${id}`);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-1">Template-uri</h2>
          <p className="text-sm text-muted-foreground">
            Creează template-uri de la zero sau folosește unul predefinit.
          </p>
        </div>
        <button
          onClick={() => navigate("/admin/studio")}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Creează Template
        </button>
      </div>

      {/* Custom templates */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin text-muted-foreground" size={24} />
        </div>
      ) : (
        <>
          {customTemplates && customTemplates.length > 0 && (
            <div className="mb-10">
              <h3 className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-4">
                Template-urile tale ({customTemplates.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {customTemplates.map((tpl) => {
                  const studioContent = tpl.content as unknown as StudioTemplate;
                  const screenCount = studioContent?.screens?.length || 0;
                  return (
                    <div key={tpl.id} className="group bg-card rounded-xl border border-border overflow-hidden hover:border-primary/40 transition-colors">
                      <div className="aspect-[3/4] bg-secondary/50 flex items-center justify-center relative overflow-hidden">
                        {/* Mini preview of first screen */}
                        <div className="w-3/4 h-3/4 bg-background/50 rounded-lg border border-border/50 flex flex-col items-center justify-center gap-2 p-4">
                          <LayoutTemplate size={28} className="text-muted-foreground/50" />
                          <p className="text-xs text-muted-foreground text-center truncate w-full">
                            {screenCount} screen{screenCount !== 1 ? "-uri" : ""}
                          </p>
                        </div>
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button
                            onClick={() => editTemplate(tpl.id)}
                            className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
                            title="Editează"
                          >
                            <PenTool size={16} />
                          </button>
                          <button
                            onClick={() => useCustomTemplate(tpl)}
                            className="p-2.5 bg-accent text-accent-foreground rounded-lg hover:opacity-90"
                            title="Folosește"
                          >
                            <Copy size={16} />
                          </button>
                          <button
                            onClick={() => deleteTemplate(tpl.id)}
                            className="p-2.5 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30"
                            title="Șterge"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="font-medium text-sm text-foreground truncate">{tpl.template_name || tpl.title}</h3>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {new Date(tpl.created_at).toLocaleDateString("ro-RO")}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* Create new card */}
                <button
                  onClick={() => navigate("/admin/studio")}
                  className="aspect-[3/4] bg-card rounded-xl border-2 border-dashed border-border hover:border-primary/40 flex flex-col items-center justify-center gap-3 transition-colors group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Plus size={24} className="text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Template nou
                  </span>
                </button>
              </div>
            </div>
          )}

          {(!customTemplates || customTemplates.length === 0) && (
            <div className="mb-10 text-center py-16 bg-card rounded-2xl border border-border">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <PenTool size={28} className="text-primary" />
              </div>
              <h3 className="font-medium text-foreground text-lg mb-2">Niciun template creat</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                Deschide Studio-ul și creează primul tău template de la zero, cu drag & drop.
              </p>
              <button
                onClick={() => navigate("/admin/studio")}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Plus size={16} /> Creează primul template
              </button>
            </div>
          )}
        </>
      )}

      {/* Built-in templates */}
      <div>
        <h3 className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-4">
          Template-uri predefinite
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {BUILT_IN_TEMPLATES.map((t, i) => (
            <div key={i} className="bg-card rounded-xl border border-border overflow-hidden group hover:border-primary/40 transition-colors">
              <div className="aspect-[3/4] bg-secondary/30 flex items-center justify-center relative">
                <div className="text-center p-6">
                  <p className="text-[10px] tracking-[0.3em] text-muted-foreground mb-2">SAVE THE DATE</p>
                  <p className="font-serif text-xl text-foreground">
                    {t.content.groomName} & {t.content.brideName}
                  </p>
                  <p className="font-script text-base text-primary mt-2">{t.content.weddingDateDisplay}</p>
                </div>
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => useBuiltInTemplate(t)}
                    className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
                    title="Folosește"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-sm text-foreground">{t.name}</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">{t.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Templates;
