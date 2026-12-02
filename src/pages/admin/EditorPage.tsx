import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { InvitationContent, InvitationSection, SECTION_LABELS, DEFAULT_INVITATION_CONTENT } from "@/types/invitation";
import { toast } from "sonner";
import { ArrowLeft, Eye, Save, GripVertical, EyeOff, ChevronRight } from "lucide-react";
import SectionEditor from "@/components/admin/SectionEditor";
import ThemeEditor from "@/components/admin/ThemeEditor";
import type { Json } from "@/integrations/supabase/types";

const EditorPage = () => {
  const { id } = useParams<{ id: string }>();
  const [content, setContent] = useState<InvitationContent | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"sections" | "theme" | "settings">(
    "sections",
  );
  const [saving, setSaving] = useState(false);
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (!id) return;
    let active = true;
    setContent(null);
    setLoadError(false);
    void supabase.from("invitations").select("*").eq("id", id).single().then(({ data, error }) => {
      if (!active) return;
      if (error || !data) {
        setLoadError(true);
        return;
      }
      setSlug(data.slug);
      setTitle(data.title);
      const saved = data.content as unknown as InvitationContent;
      setContent(Array.isArray(saved?.sections)
        ? { ...saved, theme: { ...DEFAULT_INVITATION_CONTENT.theme, ...saved.theme } }
        : DEFAULT_INVITATION_CONTENT);
    });
    return () => { active = false; };
  }, [id]);

  const updateContent = useCallback((updater: (prev: InvitationContent) => InvitationContent) => {
    setContent((prev) => (prev ? updater(prev) : prev));
  }, []);

  const updateSection = useCallback((sectionId: string, updates: Partial<InvitationSection>) => {
    updateContent((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === sectionId ? { ...s, ...updates } : s)),
    }));
  }, [updateContent]);

  const save = async () => {
    if (!id || !content) return;
    if (!title.trim() || !slug) {
      toast.error("Completează titlul și adresa invitației.");
      return;
    }
    setSaving(true);
    const { error } = await supabase
      .from("invitations")
      .update({
        title: title.trim(),
        slug,
        content: content as unknown as Json,
      })
      .eq("id", id);

    if (error) {
      toast.error("Eroare la salvare: " + error.message);
    } else {
      toast.success("Salvat cu succes!");
    }
    setSaving(false);
  };

  if (loadError) return <p role="alert" className="p-4 text-destructive">Invitația nu a putut fi încărcată.</p>;

  if (!content) {
    return <p className="text-muted-foreground text-sm p-4">Se încarcă...</p>;
  }

  const sortedSections = [...content.sections].sort((a, b) => a.order - b.order);
  const selectedSectionData = content.sections.find((s) => s.id === selectedSection);

  return (
    <div className="flex flex-col lg:h-[calc(100dvh-6rem)]">
      {/* Top bar */}
      <div className="flex flex-wrap items-center gap-3 p-3 border-b border-border bg-card shrink-0">
        <Link to="/admin/invitations" aria-label="Înapoi la invitații" className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground">
          <ArrowLeft size={18} />
        </Link>
        <input
          aria-label="Titlul invitației"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="font-serif text-lg text-card-foreground bg-transparent border-none focus:outline-none flex-1 min-w-[8rem]"
        />
        <a
          href={`/invite/${encodeURIComponent(slug)}`}
          target="_blank"
          rel="noopener"
          className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:bg-muted/50"
        >
          <Eye size={14} /> Preview
        </a>
        <button
          onClick={save}
          disabled={saving}
          className="flex items-center gap-1.5 px-4 py-2 bg-sage text-primary-foreground rounded-lg text-sm font-sans hover:opacity-90 disabled:opacity-60"
        >
          <Save size={14} /> {saving ? "Salvare..." : "Salvează"}
        </button>
      </div>

      {/* Editor body */}
      <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
        {/* Left panel - Section list */}
        <div className="w-full lg:w-72 lg:border-r border-border bg-card lg:overflow-y-auto shrink-0 flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-border">
            {(["sections", "theme", "settings"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setSelectedSection(null); }}
                aria-pressed={activeTab === tab}
                className={`flex-1 py-2.5 text-xs font-sans tracking-wide transition-colors ${
                  activeTab === tab ? "text-sage border-b-2 border-sage" : "text-muted-foreground"
                }`}
              >
                {tab === "sections" ? "Secțiuni" : tab === "theme" ? "Temă" : "Setări"}
              </button>
            ))}
          </div>

          <div className="p-3 flex-1 overflow-y-auto">
            {activeTab === "sections" && (
              <div className="space-y-1">
                {sortedSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    aria-pressed={selectedSection === section.id}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-sans transition-colors text-left ${
                      selectedSection === section.id
                        ? "bg-sage/10 text-sage"
                        : "text-card-foreground hover:bg-muted/50"
                    }`}
                  >
                    <GripVertical size={14} className="text-muted-foreground shrink-0" />
                    <span className="flex-1 truncate">{SECTION_LABELS[section.type]}</span>
                    {!section.enabled && <EyeOff size={14} className="text-muted-foreground" />}
                    <ChevronRight size={14} className="text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}

            {activeTab === "theme" && (
              <ThemeEditor
                theme={content.theme}
                onChange={(theme) => updateContent((prev) => ({ ...prev, theme }))}
              />
            )}

            {activeTab === "settings" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">Nume mire</label>
                  <input
                    aria-label="Nume mire" value={content.groomName}
                    onChange={(e) => updateContent((prev) => ({ ...prev, groomName: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">Nume mireasă</label>
                  <input
                    aria-label="Nume mireasă" value={content.brideName}
                    onChange={(e) => updateContent((prev) => ({ ...prev, brideName: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">Data eveniment</label>
                  <input
                    aria-label="Data evenimentului" value={content.weddingDate}
                    onChange={(e) => updateContent((prev) => ({ ...prev, weddingDate: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">Data afișată</label>
                  <input
                    aria-label="Data afișată" value={content.weddingDateDisplay}
                    onChange={(e) => updateContent((prev) => ({ ...prev, weddingDateDisplay: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5">Slug (URL)</label>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">/invite/</span>
                    <input
                      aria-label="Adresă invitație" value={slug}
                      onChange={(e) => setSlug(e.target.value.replace(/[^a-z0-9-]/g, ""))}
                      className="flex-1 px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right panel - Section editor */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-cream/50">
          {selectedSectionData ? (
            <SectionEditor
              section={selectedSectionData}
              onUpdate={(updates) => updateSection(selectedSectionData.id, updates)}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              {activeTab === "sections"
                ? "Selectează o secțiune pentru a o edita"
                : ""}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
