import { StudioElement, StudioElementContent, StudioElementStyle } from "@/types/studio";
import { Eye, EyeOff, Copy, Trash2 } from "lucide-react";

interface Props {
  element: StudioElement | null;
  onUpdate: (updates: Partial<StudioElement>) => void;
}

const inputClass =
  "w-full px-2 py-1.5 rounded-lg border border-border text-xs bg-secondary text-foreground focus:outline-none focus:ring-1 focus:ring-primary";
const labelClass = "text-[10px] text-muted-foreground mb-0.5 block";
const sectionClass = "text-[10px] font-medium text-muted-foreground tracking-widest uppercase mb-2";

const PropertiesPanel = ({ element, onUpdate }: Props) => {
  if (!element) {
    return (
      <div className="flex flex-col items-center justify-center h-40 text-xs text-muted-foreground gap-2">
        <span className="text-lg opacity-30">🎨</span>
        Selectează un element
      </div>
    );
  }

  const updateStyle = (updates: Partial<StudioElementStyle>) => {
    onUpdate({ style: { ...element.style, ...updates } });
  };

  const updateContent = (updates: Partial<StudioElementContent>) => {
    onUpdate({ content: { ...element.content, ...updates } });
  };

  return (
    <div className="space-y-4 text-sm">
      <div className="flex items-center justify-between">
        <div className="bg-secondary rounded-lg px-2 py-1 text-[10px] text-foreground capitalize font-medium">{element.type}</div>
        <div className="flex items-center gap-1">
          <button onClick={() => onUpdate({ visible: !element.visible })} className="p-1 rounded hover:bg-accent text-muted-foreground">
            {element.visible ? <Eye size={12} /> : <EyeOff size={12} />}
          </button>
        </div>
      </div>

      {/* Position */}
      <div>
        <h3 className={sectionClass}>POZIȚIE</h3>
        <div className="grid grid-cols-2 gap-2">
          <div><label className={labelClass}>X</label><input type="number" value={element.x} onChange={(e) => onUpdate({ x: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Y</label><input type="number" value={element.y} onChange={(e) => onUpdate({ y: Number(e.target.value) })} className={inputClass} /></div>
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className={sectionClass}>DIMENSIUNI</h3>
        <div className="grid grid-cols-2 gap-2">
          <div><label className={labelClass}>W</label><input type="number" value={element.width} onChange={(e) => onUpdate({ width: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>H</label><input type="number" value={element.height} onChange={(e) => onUpdate({ height: Number(e.target.value) })} className={inputClass} /></div>
        </div>
      </div>

      {/* Content - text types */}
      {["heading", "text", "paragraph", "quote", "verse", "banner", "alert", "badge", "chip", "signature"].includes(element.type) && (
        <div>
          <h3 className={sectionClass}>CONȚINUT</h3>
          <textarea
            value={element.content.text || ""}
            onChange={(e) => updateContent({ text: e.target.value })}
            rows={3}
            className={inputClass + " resize-none"}
          />
        </div>
      )}

      {/* Content - button */}
      {element.type === "button" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>BUTON</h3>
          <div><label className={labelClass}>Text</label><input value={element.content.text || ""} onChange={(e) => updateContent({ text: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Link</label><input value={element.content.link || ""} onChange={(e) => updateContent({ link: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* Content - image */}
      {element.type === "image" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>IMAGINE</h3>
          <div><label className={labelClass}>URL</label><input value={element.content.src || ""} onChange={(e) => updateContent({ src: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Alt</label><input value={element.content.alt || ""} onChange={(e) => updateContent({ alt: e.target.value })} className={inputClass} /></div>
          <div>
            <label className={labelClass}>Object Fit</label>
            <select value={element.style.objectFit || "cover"} onChange={(e) => updateStyle({ objectFit: e.target.value as StudioElementStyle["objectFit"] })} className={inputClass}>
              {["cover", "contain", "fill", "none"].map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* Content - couple names */}
      {element.type === "coupleNames" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>CUPLU</h3>
          <div><label className={labelClass}>Mire</label><input value={element.content.groom || ""} onChange={(e) => updateContent({ groom: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Mireasă</label><input value={element.content.bride || ""} onChange={(e) => updateContent({ bride: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Separator</label><input value={element.content.separator || "&"} onChange={(e) => updateContent({ separator: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* Content - location */}
      {element.type === "locationCard" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>LOCAȚIE</h3>
          <div><label className={labelClass}>Nume</label><input value={element.content.name || ""} onChange={(e) => updateContent({ name: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Adresă</label><input value={element.content.address || ""} onChange={(e) => updateContent({ address: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Oră</label><input value={element.content.time || ""} onChange={(e) => updateContent({ time: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Maps Link</label><input value={element.content.mapsLink || ""} onChange={(e) => updateContent({ mapsLink: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* Content - dateBlock */}
      {element.type === "dateBlock" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>DATĂ</h3>
          <div><label className={labelClass}>Etichetă</label><input value={element.content.label || ""} onChange={(e) => updateContent({ label: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Data</label><input value={element.content.date || ""} onChange={(e) => updateContent({ date: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* Content - countdown */}
      {element.type === "countdown" && (
        <div>
          <h3 className={sectionClass}>COUNTDOWN</h3>
          <label className={labelClass}>Data țintă</label>
          <input type="date" value={element.content.targetDate || ""} onChange={(e) => updateContent({ targetDate: e.target.value })} className={inputClass} />
        </div>
      )}

      {/* Content - video */}
      {element.type === "video" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>VIDEO</h3>
          <div><label className={labelClass}>URL</label><input value={element.content.url || ""} onChange={(e) => updateContent({ url: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* Content - embed */}
      {element.type === "embed" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>EMBED</h3>
          <div><label className={labelClass}>URL</label><input value={element.content.url || ""} onChange={(e) => updateContent({ url: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* Card content */}
      {element.type === "card" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>CARD</h3>
          <div><label className={labelClass}>Titlu</label><input value={element.content.title || ""} onChange={(e) => updateContent({ title: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Descriere</label><textarea value={element.content.description || ""} onChange={(e) => updateContent({ description: e.target.value })} rows={2} className={inputClass + " resize-none"} /></div>
        </div>
      )}

      {/* Progress bar */}
      {element.type === "progressBar" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>PROGRESS</h3>
          <div><label className={labelClass}>Valoare</label><input type="number" value={element.content.value || 0} onChange={(e) => updateContent({ value: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Max</label><input type="number" value={element.content.max || 100} onChange={(e) => updateContent({ max: Number(e.target.value) })} className={inputClass} /></div>
        </div>
      )}

      {/* RSVP */}
      {element.type === "rsvpForm" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>RSVP</h3>
          <div><label className={labelClass}>Titlu</label><input value={element.content.title || ""} onChange={(e) => updateContent({ title: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Deadline</label><input value={element.content.deadline || ""} onChange={(e) => updateContent({ deadline: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      {/* WhatsApp */}
      {element.type === "whatsappButton" && (
        <div className="space-y-2">
          <h3 className={sectionClass}>WHATSAPP</h3>
          <div><label className={labelClass}>Telefon</label><input value={element.content.phone || ""} onChange={(e) => updateContent({ phone: e.target.value })} className={inputClass} /></div>
          <div><label className={labelClass}>Mesaj</label><input value={element.content.message || ""} onChange={(e) => updateContent({ message: e.target.value })} className={inputClass} /></div>
        </div>
      )}

      <hr className="border-border" />

      {/* Typography */}
      {["heading", "text", "paragraph", "quote", "verse", "button", "coupleNames", "dateBlock", "badge", "chip", "banner", "alert", "signature", "footer"].includes(element.type) && (
        <div>
          <h3 className={sectionClass}>TIPOGRAFIE</h3>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass}>Mărime</label>
                <input type="number" value={element.style.fontSize || 16} onChange={(e) => updateStyle({ fontSize: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Greutate</label>
                <select value={element.style.fontWeight || 400} onChange={(e) => updateStyle({ fontWeight: Number(e.target.value) })} className={inputClass}>
                  {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((w) => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass}>Line Height</label>
                <input type="number" step={0.1} value={element.style.lineHeight || 1.5} onChange={(e) => updateStyle({ lineHeight: Number(e.target.value) })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Spacing</label>
                <input type="number" step={0.5} value={element.style.letterSpacing || 0} onChange={(e) => updateStyle({ letterSpacing: Number(e.target.value) })} className={inputClass} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Aliniere</label>
              <div className="flex gap-1">
                {(["left", "center", "right", "justify"] as const).map((a) => (
                  <button
                    key={a}
                    onClick={() => updateStyle({ textAlign: a })}
                    className={`flex-1 py-1.5 text-[10px] rounded-lg border transition-colors ${element.style.textAlign === a ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:bg-accent"}`}
                  >
                    {a === "left" ? "←" : a === "center" ? "↔" : a === "right" ? "→" : "⇔"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={labelClass}>Transform</label>
              <select value={element.style.textTransform || "none"} onChange={(e) => updateStyle({ textTransform: e.target.value as StudioElementStyle["textTransform"] })} className={inputClass}>
                {["none", "uppercase", "lowercase", "capitalize"].map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Decoration</label>
              <select value={element.style.textDecoration || "none"} onChange={(e) => updateStyle({ textDecoration: e.target.value as StudioElementStyle["textDecoration"] })} className={inputClass}>
                {["none", "underline", "line-through"].map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Font Family</label>
              <select value={element.style.fontFamily || ""} onChange={(e) => updateStyle({ fontFamily: e.target.value })} className={inputClass}>
                <option value="">Default</option>
                <option value="'Cormorant Garamond', serif">Cormorant Garamond</option>
                <option value="'Inter', sans-serif">Inter</option>
                <option value="'Space Grotesk', sans-serif">Space Grotesk</option>
                <option value="'Great Vibes', cursive">Great Vibes</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="'Arial', sans-serif">Arial</option>
                <option value="'Times New Roman', serif">Times New Roman</option>
                <option value="monospace">Monospace</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Colors */}
      <div>
        <h3 className={sectionClass}>CULORI</h3>
        <div className="space-y-2">
          {element.style.color !== undefined && (
            <div className="flex items-center gap-2">
              <label className="text-[10px] text-muted-foreground w-10">Text</label>
              <input type="color" value={element.style.color || "#ffffff"} onChange={(e) => updateStyle({ color: e.target.value })} className="w-7 h-6 rounded border border-border cursor-pointer" />
              <input value={element.style.color || ""} onChange={(e) => updateStyle({ color: e.target.value })} className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-secondary text-foreground font-mono" />
            </div>
          )}
          <div className="flex items-center gap-2">
            <label className="text-[10px] text-muted-foreground w-10">BG</label>
            <input type="color" value={element.style.backgroundColor || "#1E293B"} onChange={(e) => updateStyle({ backgroundColor: e.target.value })} className="w-7 h-6 rounded border border-border cursor-pointer" />
            <input value={element.style.backgroundColor || ""} onChange={(e) => updateStyle({ backgroundColor: e.target.value })} className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-secondary text-foreground font-mono" />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[10px] text-muted-foreground w-10">Border</label>
            <input type="color" value={element.style.borderColor || "#334155"} onChange={(e) => updateStyle({ borderColor: e.target.value })} className="w-7 h-6 rounded border border-border cursor-pointer" />
            <input value={element.style.borderColor || ""} onChange={(e) => updateStyle({ borderColor: e.target.value })} className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-secondary text-foreground font-mono" />
          </div>
        </div>
      </div>

      {/* Border & Radius */}
      <div>
        <h3 className={sectionClass}>BORDURĂ & RAZĂ</h3>
        <div className="grid grid-cols-2 gap-2">
          <div><label className={labelClass}>Radius</label><input type="number" value={element.style.borderRadius || 0} onChange={(e) => updateStyle({ borderRadius: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Width</label><input type="number" value={element.style.borderWidth || 0} onChange={(e) => updateStyle({ borderWidth: Number(e.target.value) })} className={inputClass} /></div>
        </div>
      </div>

      {/* Opacity & Rotation */}
      <div>
        <h3 className={sectionClass}>TRANSFORM</h3>
        <div className="grid grid-cols-2 gap-2">
          <div><label className={labelClass}>Opacitate</label><input type="number" min={0} max={1} step={0.05} value={element.style.opacity ?? 1} onChange={(e) => updateStyle({ opacity: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Rotație °</label><input type="number" value={element.style.rotation || 0} onChange={(e) => updateStyle({ rotation: Number(e.target.value) })} className={inputClass} /></div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div><label className={labelClass}>Skew X</label><input type="number" value={element.style.skewX || 0} onChange={(e) => updateStyle({ skewX: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Skew Y</label><input type="number" value={element.style.skewY || 0} onChange={(e) => updateStyle({ skewY: Number(e.target.value) })} className={inputClass} /></div>
        </div>
      </div>

      {/* Shadow */}
      <div>
        <h3 className={sectionClass}>UMBRĂ</h3>
        <div className="grid grid-cols-2 gap-2">
          <div><label className={labelClass}>X</label><input type="number" value={element.style.shadowX || 0} onChange={(e) => updateStyle({ shadowX: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Y</label><input type="number" value={element.style.shadowY || 0} onChange={(e) => updateStyle({ shadowY: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Blur</label><input type="number" value={element.style.shadowBlur || 0} onChange={(e) => updateStyle({ shadowBlur: Number(e.target.value) })} className={inputClass} /></div>
          <div><label className={labelClass}>Spread</label><input type="number" value={element.style.shadowSpread || 0} onChange={(e) => updateStyle({ shadowSpread: Number(e.target.value) })} className={inputClass} /></div>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <label className="text-[10px] text-muted-foreground w-10">Color</label>
          <input type="color" value={element.style.shadowColor || "#000000"} onChange={(e) => updateStyle({ shadowColor: e.target.value })} className="w-7 h-6 rounded border border-border cursor-pointer" />
          <input value={element.style.shadowColor || ""} onChange={(e) => updateStyle({ shadowColor: e.target.value })} className="flex-1 px-2 py-1 rounded border border-border text-[10px] bg-secondary text-foreground font-mono" />
        </div>
      </div>

      {/* Padding */}
      <div>
        <h3 className={sectionClass}>PADDING</h3>
        <div className="grid grid-cols-2 gap-2">
          <div><label className={labelClass}>Toate</label><input type="number" value={element.style.padding || 0} onChange={(e) => updateStyle({ padding: Number(e.target.value) })} className={inputClass} /></div>
        </div>
      </div>

      {/* Z-Index */}
      <div>
        <h3 className={sectionClass}>LAYER</h3>
        <input type="number" value={element.zIndex} onChange={(e) => onUpdate({ zIndex: Number(e.target.value) })} className={inputClass} />
      </div>
    </div>
  );
};

export default PropertiesPanel;
