import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Copy, Eye, Plus, Trash2, PenTool, Loader2, LayoutTemplate, Sparkles } from "lucide-react";
import type { Json, Tables } from "@/integrations/supabase/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { StudioTemplate } from "@/types/studio";
import { BUILT_IN_STUDIO_TEMPLATES } from "@/types/builtInTemplates";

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

  // Use a built-in studio template → create invitation from it
  const createFromBuiltInTemplate = async (tpl: typeof BUILT_IN_STUDIO_TEMPLATES[0]) => {
    if (!user) { toast.error("Trebuie să fii conectat"); return; }
    const slug = `invite-${crypto.randomUUID()}`;
    const { data, error } = await supabase
      .from("invitations")
      .insert({
        title: tpl.template.name,
        slug,
        user_id: user.id,
        is_template: false,
        content: tpl.template as unknown as Json,
      })
      .select("id")
      .single();
    if (error) { toast.error("Eroare la creare"); return; }
    toast.success("Invitație creată din template!");
    navigate(`/admin/studio/${data.id}`);
  };

  // Use a custom template → clone its content into a new invitation
  const createFromCustomTemplate = async (tpl: Tables<"invitations">) => {
    if (!user) { toast.error("Trebuie să fii conectat"); return; }
    const slug = `invite-${crypto.randomUUID()}`;
    const { data, error } = await supabase
      .from("invitations")
      .insert({
        title: tpl.template_name || tpl.title,
        slug,
        user_id: user.id,
        is_template: false,
        content: tpl.content,
      })
      .select("id")
      .single();
    if (error) { toast.error("Eroare la creare"); return; }
    toast.success("Invitație creată din template-ul tău!");
    navigate(`/admin/studio/${data.id}`);
  };

  const deleteTemplate = async (id: string) => {
    if (!confirm("Sigur vrei să ștergi acest template?")) return;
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
            Alege un design predefinit sau creează-ți propriul template de la
            zero.
          </p>
        </div>
        <button
          onClick={() => navigate("/admin/studio")}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Creează Template
        </button>
      </div>

      {/* Built-in templates */}
      <div className="mb-10">
        <h3 className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-4 flex items-center gap-2">
          <Sparkles size={12} /> Design-uri predefinite ({BUILT_IN_STUDIO_TEMPLATES.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {BUILT_IN_STUDIO_TEMPLATES.map((t, i) => (
            <div key={i} className="bg-card rounded-xl border border-border overflow-hidden group hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/5">
              <div className="aspect-[3/4] relative overflow-hidden" style={{ backgroundColor: t.preview.bg }}>
                {/* Mini preview */}
                <div className="absolute inset-4 flex flex-col items-center justify-center gap-2">
                  <div className="w-12 h-px" style={{ backgroundColor: t.preview.accent }} />
                  <p className="text-[8px] tracking-[0.3em]" style={{ color: t.preview.accent }}>SAVE THE DATE</p>
                  <p className="font-serif text-lg" style={{ color: t.preview.bg === "#FFFFFF" || t.preview.bg === "#FFF5F5" || t.preview.bg === "#F6F1E8" ? "#1F2937" : "#F0F4FF" }}>
                    {(t.template.screens[0]?.elements.find(e => e.type === "coupleNames")?.content.groom || "N") + " & " + (t.template.screens[0]?.elements.find(e => e.type === "coupleNames")?.content.bride || "N")}
                  </p>
                  <div className="w-8 h-px" style={{ backgroundColor: t.preview.accent }} />
                  <span className="text-[7px] tracking-widest opacity-60" style={{ color: t.preview.accent }}>{t.preview.style}</span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => createFromBuiltInTemplate(t)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs hover:opacity-90"
                  >
                    <Copy size={14} /> Folosește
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

      {/* Custom templates */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin text-muted-foreground" size={24} />
        </div>
      ) : (
        <>
          <h3 className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-4">
            Template-urile tale ({customTemplates?.length || 0})
          </h3>

          {customTemplates && customTemplates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {customTemplates.map((tpl) => {
                const studioContent = tpl.content as unknown as StudioTemplate;
                const screenCount = studioContent?.screens?.length || 0;
                return (
                  <div key={tpl.id} className="group bg-card rounded-xl border border-border overflow-hidden hover:border-primary/40 transition-all hover:shadow-lg">
                    <div className="aspect-[3/4] bg-secondary/50 flex items-center justify-center relative overflow-hidden">
                      <div className="w-3/4 h-3/4 bg-background/50 rounded-lg border border-border/50 flex flex-col items-center justify-center gap-2 p-4">
                        <LayoutTemplate size={28} className="text-muted-foreground/50" />
                        <p className="text-xs text-muted-foreground text-center truncate w-full">
                          {screenCount} screen{screenCount !== 1 ? "-uri" : ""}
                        </p>
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button onClick={() => editTemplate(tpl.id)} className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90" title="Editează">
                          <PenTool size={16} />
                        </button>
                        <button onClick={() => createFromCustomTemplate(tpl)} className="p-2.5 bg-accent text-accent-foreground rounded-lg hover:opacity-90" title="Creează invitație">
                          <Copy size={16} />
                        </button>
                        <button onClick={() => deleteTemplate(tpl.id)} className="p-2.5 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30" title="Șterge">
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
          ) : (
            <div className="text-center py-12 bg-card rounded-2xl border border-border">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <PenTool size={24} className="text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-1">Niciun template creat încă</h3>
              <p className="text-sm text-muted-foreground mb-4 max-w-sm mx-auto">
                Creează un template de la zero în Studio sau folosește un design predefinit.
              </p>
              <button
                onClick={() => navigate("/admin/studio")}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90"
              >
                <Plus size={16} /> Creează template
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Templates;
