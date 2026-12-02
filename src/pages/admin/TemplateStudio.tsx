import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Smartphone, Monitor, ZoomIn, ZoomOut, Layers, Settings2, Paintbrush, Eye } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import type { Json } from "@/integrations/supabase/types";
import {
  StudioTemplate,
  StudioScreen,
  StudioElement,
  StudioElementType,
  PreviewMode,
  ELEMENT_LIBRARY,
  createDefaultScreen,
  createDefaultTemplate,
} from "@/types/studio";
import CanvasElement from "@/components/studio/CanvasElement";
import ElementLibrary from "@/components/studio/ElementLibrary";
import PropertiesPanel from "@/components/studio/PropertiesPanel";
import ScreenManager from "@/components/studio/ScreenManager";

const TemplateStudio = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id: editId } = useParams();
  const [template, setTemplate] = useState<StudioTemplate>(createDefaultTemplate());
  const [activeScreenId, setActiveScreenId] = useState(template.screens[0].id);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<PreviewMode>("mobile");
  const [zoom, setZoom] = useState(0.85);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(!editId);
  const [leftTab, setLeftTab] = useState<"elements" | "layers">("elements");
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!editId) return;
    const load = async () => {
      const { data, error } = await supabase
        .from("invitations")
        .select("*")
        .eq("id", editId)
        .single();
      if (error || !data) {
        toast.error("Template-ul nu a fost găsit");
        navigate("/admin/templates");
        return;
      }
      const content = data.content as unknown as StudioTemplate;
      if (content.screens) {
        setTemplate(content);
        setActiveScreenId(content.screens[0]?.id || "");
      }
      setLoaded(true);
    };
    load();
  }, [editId, navigate]);

  const activeScreen = template.screens.find((s) => s.id === activeScreenId) || template.screens[0];
  const selectedElement = activeScreen?.elements.find((e) => e.id === selectedElementId) || null;
  const canvasWidth = previewMode === "mobile" ? 400 : 1024;

  // Auto-calculate canvas height based on elements
  const canvasHeight = useMemo(() => {
    if (!activeScreen) return 700;
    const minHeight = activeScreen.height || 700;
    if (activeScreen.elements.length === 0) return minHeight;
    const maxBottom = Math.max(...activeScreen.elements.map(el => el.y + el.height));
    return Math.max(minHeight, maxBottom + 100); // 100px padding at bottom
  }, [activeScreen]);

  const updateScreen = useCallback((screenId: string, updater: (screen: StudioScreen) => StudioScreen) => {
    setTemplate((prev) => ({
      ...prev,
      screens: prev.screens.map((s) => (s.id === screenId ? updater(s) : s)),
    }));
  }, []);

  const updateElement = useCallback((elementId: string, updates: Partial<StudioElement>) => {
    updateScreen(activeScreenId, (screen) => ({
      ...screen,
      elements: screen.elements.map((el) => el.id === elementId ? { ...el, ...updates } : el),
    }));
  }, [activeScreenId, updateScreen]);

  const addElement = useCallback((type: StudioElementType) => {
    const lib = ELEMENT_LIBRARY.flatMap((c) => c.items).find((i) => i.type === type);
    if (!lib) return;

    // Find the lowest point of existing elements to stack new ones below
    const lowestY = activeScreen.elements.length > 0
      ? Math.max(...activeScreen.elements.map(el => el.y + el.height))
      : 0;

    const newEl: StudioElement = {
      id: crypto.randomUUID(),
      type,
      x: Math.round((canvasWidth - lib.defaultWidth) / 2),
      y: lowestY + 20,
      width: lib.defaultWidth,
      height: lib.defaultHeight,
      content: { ...lib.defaultContent },
      style: { ...lib.defaultStyle },
      locked: false,
      visible: true,
      zIndex: activeScreen.elements.length + 1,
    };
    updateScreen(activeScreenId, (screen) => ({ ...screen, elements: [...screen.elements, newEl] }));
    setSelectedElementId(newEl.id);

    // Auto-scroll canvas to new element
    setTimeout(() => {
      canvasRef.current?.scrollTo({ top: canvasRef.current.scrollHeight, behavior: "smooth" });
    }, 50);
  }, [activeScreenId, activeScreen, canvasWidth, updateScreen]);

  const deleteElement = useCallback((elementId: string) => {
    updateScreen(activeScreenId, (screen) => ({
      ...screen,
      elements: screen.elements.filter((e) => e.id !== elementId),
    }));
    if (selectedElementId === elementId) setSelectedElementId(null);
  }, [activeScreenId, selectedElementId, updateScreen]);

  const duplicateElement = useCallback((elementId: string) => {
    const el = activeScreen.elements.find((e) => e.id === elementId);
    if (!el) return;
    const newEl = { ...el, id: crypto.randomUUID(), x: el.x + 20, y: el.y + 20, zIndex: activeScreen.elements.length + 1 };
    updateScreen(activeScreenId, (screen) => ({ ...screen, elements: [...screen.elements, newEl] }));
    setSelectedElementId(newEl.id);
  }, [activeScreenId, activeScreen, updateScreen]);

  const addScreen = useCallback(() => {
    const newScreen = createDefaultScreen(template.screens.length);
    setTemplate((prev) => ({ ...prev, screens: [...prev.screens, newScreen] }));
    setActiveScreenId(newScreen.id);
  }, [template.screens.length]);

  const deleteScreen = useCallback((screenId: string) => {
    if (template.screens.length <= 1) return;
    setTemplate((prev) => ({ ...prev, screens: prev.screens.filter((s) => s.id !== screenId) }));
    if (activeScreenId === screenId) setActiveScreenId(template.screens.find((s) => s.id !== screenId)!.id);
  }, [template.screens, activeScreenId]);

  const duplicateScreen = useCallback((screenId: string) => {
    const screen = template.screens.find((s) => s.id === screenId);
    if (!screen) return;
    const dup: StudioScreen = {
      ...screen,
      id: crypto.randomUUID(),
      name: `${screen.name} (copy)`,
      order: template.screens.length,
      elements: screen.elements.map((e) => ({ ...e, id: crypto.randomUUID() })),
    };
    setTemplate((prev) => ({ ...prev, screens: [...prev.screens, dup] }));
    setActiveScreenId(dup.id);
  }, [template.screens]);

  const saveTemplate = async () => {
    if (!user) { toast.error("Trebuie să fii conectat"); return; }
    setSaving(true);

    if (editId) {
      const { error } = await supabase
        .from("invitations")
        .update({
          title: template.name,
          template_name: template.name,
          content: template as unknown as Json,
        })
        .eq("id", editId);
      if (error) { toast.error("Eroare: " + error.message); }
      else { toast.success("Salvat cu succes!"); }
    } else {
      const slug = `template-${crypto.randomUUID()}`;
      const { data, error } = await supabase.from("invitations").insert({
        title: template.name,
        slug,
        user_id: user.id,
        is_template: true,
        template_name: template.name,
        content: template as unknown as Json,
      }).select("id").single();
      if (error) { toast.error("Eroare: " + error.message); }
      else {
        toast.success("Template salvat!");
        navigate(`/admin/studio/${data.id}`);
      }
    }
    setSaving(false);
  };

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="animate-pulse text-muted-foreground text-sm">Se încarcă...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 h-11 border-b border-border bg-card/80 backdrop-blur-sm shrink-0 z-20">
        <Link to="/admin/templates" className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
          <ArrowLeft size={16} />
        </Link>
        <input
          value={template.name}
          onChange={(e) => setTemplate((p) => ({ ...p, name: e.target.value }))}
          className="font-medium text-sm text-foreground bg-transparent border-none focus:outline-none w-44"
          placeholder="Nume template"
        />
        <div className="flex-1" />

        <div className="flex items-center gap-0.5 bg-secondary rounded-lg p-0.5">
          <button
            onClick={() => setPreviewMode("mobile")}
            className={`p-1.5 rounded-md transition-colors ${previewMode === "mobile" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Smartphone size={13} />
          </button>
          <button
            onClick={() => setPreviewMode("desktop")}
            className={`p-1.5 rounded-md transition-colors ${previewMode === "desktop" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Monitor size={13} />
          </button>
        </div>

        <div className="flex items-center gap-0.5">
          <button onClick={() => setZoom((z) => Math.max(0.3, z - 0.1))} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
            <ZoomOut size={13} />
          </button>
          <span className="text-[10px] text-muted-foreground font-mono w-9 text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(2, z + 0.1))} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
            <ZoomIn size={13} />
          </button>
        </div>

        <button
          onClick={saveTemplate}
          disabled={saving}
          className="flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 disabled:opacity-60 shadow-lg shadow-primary/20"
        >
          <Save size={12} />{" "}
          {saving ? "Salvare..." : editId ? "Actualizează" : "Salvează"}
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar */}
        <div className="w-56 border-r border-border bg-card/50 overflow-y-auto shrink-0 hidden md:flex flex-col">
          <div className="flex border-b border-border">
            <button
              onClick={() => setLeftTab("elements")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${leftTab === "elements" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Paintbrush size={12} /> Elemente
            </button>
            <button
              onClick={() => setLeftTab("layers")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${leftTab === "layers" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Layers size={12} /> Straturi
            </button>
          </div>
          <div className="p-3 flex-1 overflow-y-auto">
            {leftTab === "elements" ? (
              <ElementLibrary onAddElement={addElement} />
            ) : (
              <div className="space-y-1">
                <h3 className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase px-1 mb-2">LAYERS</h3>
                {[...activeScreen.elements].reverse().map((el) => (
                  <button
                    key={el.id}
                    onClick={() => setSelectedElementId(el.id)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                      el.id === selectedElementId
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    <span className="truncate flex-1 text-left capitalize">{el.type}</span>
                    <span className="text-[9px] opacity-50">z{el.zIndex}</span>
                  </button>
                ))}
                {activeScreen.elements.length === 0 && (
                  <p className="text-[10px] text-muted-foreground px-1">Niciun element</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Canvas area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div
            ref={canvasRef}
            className="flex-1 overflow-auto flex justify-center p-8"
            style={{ background: "radial-gradient(circle at 50% 30%, hsl(222 44% 14%), hsl(222 47% 6%))" }}
            onClick={() => setSelectedElementId(null)}
          >
            <div
              className="relative border border-border/50 rounded-2xl shadow-2xl shrink-0"
              style={{
                width: canvasWidth,
                minHeight: canvasHeight,
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
                backgroundColor: activeScreen.backgroundColor,
                boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
              }}
            >
              {activeScreen.elements
                .filter((e) => e.visible)
                .map((element) => (
                  <CanvasElement
                    key={element.id}
                    element={element}
                    selected={element.id === selectedElementId}
                    onSelect={() => setSelectedElementId(element.id)}
                    onUpdate={(updates) => updateElement(element.id, updates)}
                    onDelete={() => deleteElement(element.id)}
                    canvasScale={zoom}
                  />
                ))}
              {activeScreen.elements.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground gap-3">
                  <Paintbrush size={32} className="opacity-30" />
                  <span className="text-xs">Adaugă elemente din stânga</span>
                </div>
              )}
            </div>
          </div>

          <ScreenManager
            screens={template.screens}
            activeScreenId={activeScreenId}
            onSelectScreen={setActiveScreenId}
            onAddScreen={addScreen}
            onDeleteScreen={deleteScreen}
            onDuplicateScreen={duplicateScreen}
            onRenameScreen={(id, name) => updateScreen(id, (s) => ({ ...s, name }))}
          />
        </div>

        {/* Right sidebar */}
        <div className="w-64 border-l border-border bg-card/50 overflow-y-auto shrink-0 p-3 hidden lg:block">
          <PropertiesPanel
            element={selectedElement}
            onUpdate={(updates) => selectedElementId && updateElement(selectedElementId, updates)}
          />
          <div className="mt-6 pt-4 border-t border-border space-y-3">
            <h3 className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase flex items-center gap-1.5">
              <Settings2 size={11} /> SCREEN
            </h3>
            <div>
              <label className="text-[10px] text-muted-foreground mb-1 block">Nume</label>
              <input
                value={activeScreen.name}
                onChange={(e) => updateScreen(activeScreenId, (s) => ({ ...s, name: e.target.value }))}
                className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-secondary text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-1 block">Fundal</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={activeScreen.backgroundColor}
                  onChange={(e) => updateScreen(activeScreenId, (s) => ({ ...s, backgroundColor: e.target.value }))}
                  className="w-8 h-6 rounded border border-border cursor-pointer"
                />
                <input
                  value={activeScreen.backgroundColor}
                  onChange={(e) => updateScreen(activeScreenId, (s) => ({ ...s, backgroundColor: e.target.value }))}
                  className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-secondary text-foreground font-mono"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-1 block">Înălțime min.</label>
              <input
                type="number"
                value={activeScreen.height}
                onChange={(e) => updateScreen(activeScreenId, (s) => ({ ...s, height: Number(e.target.value) }))}
                className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-secondary text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateStudio;
