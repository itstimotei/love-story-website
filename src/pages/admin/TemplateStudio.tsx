import { useState, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Smartphone, Monitor, ZoomIn, ZoomOut, Undo, Redo, Copy } from "lucide-react";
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
  const [template, setTemplate] = useState<StudioTemplate>(createDefaultTemplate());
  const [activeScreenId, setActiveScreenId] = useState(template.screens[0].id);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<PreviewMode>("mobile");
  const [zoom, setZoom] = useState(1);
  const [saving, setSaving] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const activeScreen = template.screens.find((s) => s.id === activeScreenId)!;
  const selectedElement = activeScreen?.elements.find((e) => e.id === selectedElementId) || null;

  const canvasWidth = previewMode === "mobile" ? 400 : 1024;
  const canvasHeight = activeScreen?.height || 700;

  const updateScreen = useCallback((screenId: string, updater: (screen: StudioScreen) => StudioScreen) => {
    setTemplate((prev) => ({
      ...prev,
      screens: prev.screens.map((s) => (s.id === screenId ? updater(s) : s)),
    }));
  }, []);

  const updateElement = useCallback((elementId: string, updates: Partial<StudioElement>) => {
    updateScreen(activeScreenId, (screen) => ({
      ...screen,
      elements: screen.elements.map((el) =>
        el.id === elementId ? { ...el, ...updates } : el
      ),
    }));
  }, [activeScreenId, updateScreen]);

  const addElement = useCallback((type: StudioElementType) => {
    const lib = ELEMENT_LIBRARY.flatMap((c) => c.items).find((i) => i.type === type);
    if (!lib) return;

    const newEl: StudioElement = {
      id: crypto.randomUUID(),
      type,
      x: Math.round((canvasWidth - lib.defaultWidth) / 2),
      y: 100 + activeScreen.elements.length * 20,
      width: lib.defaultWidth,
      height: lib.defaultHeight,
      content: { ...lib.defaultContent },
      style: { ...lib.defaultStyle } as any,
      locked: false,
      visible: true,
      zIndex: activeScreen.elements.length + 1,
    };

    updateScreen(activeScreenId, (screen) => ({
      ...screen,
      elements: [...screen.elements, newEl],
    }));
    setSelectedElementId(newEl.id);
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
    updateScreen(activeScreenId, (screen) => ({
      ...screen,
      elements: [...screen.elements, newEl],
    }));
    setSelectedElementId(newEl.id);
  }, [activeScreenId, activeScreen, updateScreen]);

  const addScreen = useCallback(() => {
    const newScreen = createDefaultScreen(template.screens.length);
    setTemplate((prev) => ({ ...prev, screens: [...prev.screens, newScreen] }));
    setActiveScreenId(newScreen.id);
  }, [template.screens.length]);

  const deleteScreen = useCallback((screenId: string) => {
    if (template.screens.length <= 1) return;
    setTemplate((prev) => {
      const filtered = prev.screens.filter((s) => s.id !== screenId);
      return { ...prev, screens: filtered };
    });
    if (activeScreenId === screenId) {
      setActiveScreenId(template.screens.find((s) => s.id !== screenId)!.id);
    }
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

  const saveAsTemplate = async () => {
    if (!user) { toast.error("Trebuie să fii conectat"); return; }
    setSaving(true);
    const slug = `template-${Date.now()}`;
    const { error } = await supabase.from("invitations").insert({
      title: template.name,
      slug,
      user_id: user.id,
      is_template: true,
      template_name: template.name,
      content: template as unknown as Json,
    });
    if (error) {
      toast.error("Eroare: " + error.message);
    } else {
      toast.success("Template salvat cu succes!");
      navigate("/admin/templates");
    }
    setSaving(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 h-12 border-b border-border bg-card shrink-0 z-20">
        <Link to="/admin/templates" className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground">
          <ArrowLeft size={16} />
        </Link>
        <input
          value={template.name}
          onChange={(e) => setTemplate((p) => ({ ...p, name: e.target.value }))}
          className="font-sans text-sm text-foreground bg-transparent border-none focus:outline-none w-40"
          placeholder="Nume template"
        />

        <div className="flex-1" />

        {/* Preview toggle */}
        <div className="flex items-center gap-1 bg-muted/30 rounded-lg p-0.5">
          <button
            onClick={() => setPreviewMode("mobile")}
            className={`p-1.5 rounded-md transition-colors ${previewMode === "mobile" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
          >
            <Smartphone size={14} />
          </button>
          <button
            onClick={() => setPreviewMode("desktop")}
            className={`p-1.5 rounded-md transition-colors ${previewMode === "desktop" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}
          >
            <Monitor size={14} />
          </button>
        </div>

        {/* Zoom */}
        <div className="flex items-center gap-1">
          <button onClick={() => setZoom((z) => Math.max(0.3, z - 0.1))} className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground">
            <ZoomOut size={14} />
          </button>
          <span className="text-xs text-muted-foreground font-sans w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(2, z + 0.1))} className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground">
            <ZoomIn size={14} />
          </button>
        </div>

        <button
          onClick={saveAsTemplate}
          disabled={saving}
          className="flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-sans hover:opacity-90 disabled:opacity-60"
        >
          <Save size={12} /> {saving ? "Salvare..." : "Salvează Template"}
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left sidebar - Element Library */}
        <div className="w-56 border-r border-border bg-card overflow-y-auto shrink-0 p-3 hidden md:block">
          <ElementLibrary onAddElement={addElement} />
        </div>

        {/* Canvas area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div
            className="flex-1 overflow-auto flex items-start justify-center p-8"
            style={{ backgroundColor: "hsl(var(--muted) / 0.3)" }}
            onClick={() => setSelectedElementId(null)}
          >
            <div
              ref={canvasRef}
              className="relative bg-card border border-border rounded-2xl shadow-lg overflow-hidden"
              style={{
                width: canvasWidth,
                height: canvasHeight,
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
                backgroundColor: activeScreen.backgroundColor,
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
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm font-sans">
                  Adaugă elemente din biblioteca din stânga
                </div>
              )}
            </div>
          </div>

          {/* Screen manager */}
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

        {/* Right sidebar - Properties */}
        <div className="w-64 border-l border-border bg-card overflow-y-auto shrink-0 p-3 hidden lg:block">
          <PropertiesPanel
            element={selectedElement}
            onUpdate={(updates) => selectedElementId && updateElement(selectedElementId, updates)}
          />

          {/* Screen settings */}
          <div className="mt-6 pt-4 border-t border-border space-y-3">
            <h3 className="text-xs font-sans text-muted-foreground tracking-wide">SCREEN</h3>
            <div>
              <label className="text-xs text-muted-foreground font-sans mb-1 block">Nume</label>
              <input
                value={activeScreen.name}
                onChange={(e) => updateScreen(activeScreenId, (s) => ({ ...s, name: e.target.value }))}
                className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-sans mb-1 block">Fundal</label>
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
                  className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-card"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-sans mb-1 block">Înălțime canvas</label>
              <input
                type="number"
                value={activeScreen.height}
                onChange={(e) => updateScreen(activeScreenId, (s) => ({ ...s, height: Number(e.target.value) }))}
                className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateStudio;
