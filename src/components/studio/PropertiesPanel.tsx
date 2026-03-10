import { StudioElement, StudioElementStyle } from "@/types/studio";

interface Props {
  element: StudioElement | null;
  onUpdate: (updates: Partial<StudioElement>) => void;
}

const PropertiesPanel = ({ element, onUpdate }: Props) => {
  if (!element) {
    return (
      <div className="flex items-center justify-center h-full text-xs text-muted-foreground font-sans">
        Selectează un element
      </div>
    );
  }

  const updateStyle = (updates: Partial<StudioElementStyle>) => {
    onUpdate({ style: { ...element.style, ...updates } });
  };

  const updateContent = (updates: Record<string, any>) => {
    onUpdate({ content: { ...element.content, ...updates } });
  };

  return (
    <div className="space-y-4 text-sm">
      <div>
        <h3 className="text-xs font-sans text-muted-foreground tracking-wide mb-2">PROPRIETĂȚI</h3>
        <div className="bg-muted/30 rounded-lg p-2 text-xs text-foreground font-sans capitalize">{element.type}</div>
      </div>

      {/* Position */}
      <div>
        <label className="text-xs text-muted-foreground font-sans mb-1 block">Poziție</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-[10px] text-muted-foreground">X</span>
            <input
              type="number"
              value={element.x}
              onChange={(e) => onUpdate({ x: Number(e.target.value) })}
              className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <span className="text-[10px] text-muted-foreground">Y</span>
            <input
              type="number"
              value={element.y}
              onChange={(e) => onUpdate({ y: Number(e.target.value) })}
              className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Size */}
      <div>
        <label className="text-xs text-muted-foreground font-sans mb-1 block">Dimensiuni</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-[10px] text-muted-foreground">W</span>
            <input
              type="number"
              value={element.width}
              onChange={(e) => onUpdate({ width: Number(e.target.value) })}
              className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <span className="text-[10px] text-muted-foreground">H</span>
            <input
              type="number"
              value={element.height}
              onChange={(e) => onUpdate({ height: Number(e.target.value) })}
              className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Content - text types */}
      {["heading", "text", "paragraph", "quote", "verse"].includes(element.type) && (
        <div>
          <label className="text-xs text-muted-foreground font-sans mb-1 block">Text</label>
          <textarea
            value={element.content.text || ""}
            onChange={(e) => updateContent({ text: e.target.value })}
            rows={3}
            className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
        </div>
      )}

      {/* Content - button */}
      {element.type === "button" && (
        <>
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Text buton</label>
            <input
              value={element.content.text || ""}
              onChange={(e) => updateContent({ text: e.target.value })}
              className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Link</label>
            <input
              value={element.content.link || ""}
              onChange={(e) => updateContent({ link: e.target.value })}
              className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </>
      )}

      {/* Content - image */}
      {element.type === "image" && (
        <div>
          <label className="text-xs text-muted-foreground font-sans mb-1 block">URL Imagine</label>
          <input
            value={element.content.src || ""}
            onChange={(e) => updateContent({ src: e.target.value })}
            className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      )}

      {/* Content - couple names */}
      {element.type === "coupleNames" && (
        <div className="space-y-2">
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Mire</label>
            <input value={element.content.groom || ""} onChange={(e) => updateContent({ groom: e.target.value })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Mireasă</label>
            <input value={element.content.bride || ""} onChange={(e) => updateContent({ bride: e.target.value })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
        </div>
      )}

      {/* Content - location */}
      {element.type === "locationCard" && (
        <div className="space-y-2">
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Nume locație</label>
            <input value={element.content.name || ""} onChange={(e) => updateContent({ name: e.target.value })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Adresă</label>
            <input value={element.content.address || ""} onChange={(e) => updateContent({ address: e.target.value })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-sans mb-1 block">Oră</label>
            <input value={element.content.time || ""} onChange={(e) => updateContent({ time: e.target.value })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
        </div>
      )}

      <hr className="border-border" />

      {/* Typography */}
      {["heading", "text", "paragraph", "quote", "verse", "button", "coupleNames", "dateBlock"].includes(element.type) && (
        <div>
          <label className="text-xs text-muted-foreground font-sans mb-1 block">Tipografie</label>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-muted-foreground">Mărime</span>
                <input type="number" value={element.style.fontSize || 16} onChange={(e) => updateStyle({ fontSize: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground">Greutate</span>
                <select value={element.style.fontWeight || 400} onChange={(e) => updateStyle({ fontWeight: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary">
                  {[300, 400, 500, 600, 700].map((w) => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground">Aliniere</span>
              <div className="flex gap-1">
                {(["left", "center", "right"] as const).map((a) => (
                  <button
                    key={a}
                    onClick={() => updateStyle({ textAlign: a })}
                    className={`flex-1 py-1 text-[10px] rounded border ${element.style.textAlign === a ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}
                  >
                    {a === "left" ? "←" : a === "center" ? "↔" : "→"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Colors */}
      <div>
        <label className="text-xs text-muted-foreground font-sans mb-1 block">Culori</label>
        <div className="space-y-2">
          {element.style.color !== undefined && (
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground w-12">Text</span>
              <input type="color" value={element.style.color || "#2B2B2B"} onChange={(e) => updateStyle({ color: e.target.value })} className="w-8 h-6 rounded border border-border cursor-pointer" />
              <input value={element.style.color || ""} onChange={(e) => updateStyle({ color: e.target.value })} className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-card" />
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground w-12">Fundal</span>
            <input type="color" value={element.style.backgroundColor || "#ffffff"} onChange={(e) => updateStyle({ backgroundColor: e.target.value })} className="w-8 h-6 rounded border border-border cursor-pointer" />
            <input value={element.style.backgroundColor || ""} onChange={(e) => updateStyle({ backgroundColor: e.target.value })} className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-card" />
          </div>
        </div>
      </div>

      {/* Border & Radius */}
      <div>
        <label className="text-xs text-muted-foreground font-sans mb-1 block">Bordură & Rază</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-[10px] text-muted-foreground">Radius</span>
            <input type="number" value={element.style.borderRadius || 0} onChange={(e) => updateStyle({ borderRadius: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
          <div>
            <span className="text-[10px] text-muted-foreground">Opacitate</span>
            <input type="number" min={0} max={1} step={0.1} value={element.style.opacity ?? 1} onChange={(e) => updateStyle({ opacity: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>
        </div>
      </div>

      {/* Rotation */}
      <div>
        <label className="text-xs text-muted-foreground font-sans mb-1 block">Rotație (°)</label>
        <input type="number" value={element.style.rotation || 0} onChange={(e) => updateStyle({ rotation: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
      </div>

      {/* Z-Index */}
      <div>
        <label className="text-xs text-muted-foreground font-sans mb-1 block">Layer (Z-Index)</label>
        <input type="number" value={element.zIndex} onChange={(e) => onUpdate({ zIndex: Number(e.target.value) })} className="w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
      </div>
    </div>
  );
};

export default PropertiesPanel;
