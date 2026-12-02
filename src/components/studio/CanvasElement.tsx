import { useRef, useCallback, useState } from "react";
import { StudioElement } from "@/types/studio";
import { Lock, Trash2 } from "lucide-react";

interface Props {
  element: StudioElement;
  selected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<StudioElement>) => void;
  onDelete: () => void;
  canvasScale: number;
}

const CanvasElement = ({ element, selected, onSelect, onUpdate, onDelete, canvasScale }: Props) => {
  const elRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startPos = useRef({ x: 0, y: 0, elX: 0, elY: 0, elW: 0, elH: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (element.locked) return;
    e.stopPropagation();
    onSelect();
    setDragging(true);
    startPos.current = { x: e.clientX, y: e.clientY, elX: element.x, elY: element.y, elW: element.width, elH: element.height };

    const handleMove = (ev: MouseEvent) => {
      const dx = (ev.clientX - startPos.current.x) / canvasScale;
      const dy = (ev.clientY - startPos.current.y) / canvasScale;
      onUpdate({ x: Math.round(startPos.current.elX + dx), y: Math.round(startPos.current.elY + dy) });
    };
    const handleUp = () => {
      setDragging(false);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
  }, [element, onUpdate, onSelect, canvasScale]);

  const handleResize = useCallback((e: React.MouseEvent) => {
    if (element.locked) return;
    e.stopPropagation();
    e.preventDefault();
    startPos.current = { x: e.clientX, y: e.clientY, elX: element.x, elY: element.y, elW: element.width, elH: element.height };

    const handleMove = (ev: MouseEvent) => {
      const dx = (ev.clientX - startPos.current.x) / canvasScale;
      const dy = (ev.clientY - startPos.current.y) / canvasScale;
      onUpdate({
        width: Math.max(30, Math.round(startPos.current.elW + dx)),
        height: Math.max(20, Math.round(startPos.current.elH + dy)),
      });
    };
    const handleUp = () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
  }, [element, onUpdate, canvasScale]);

  const renderContent = () => {
    const s = element.style;
    const baseStyle: React.CSSProperties = {
      fontFamily: s.fontFamily,
      fontSize: s.fontSize,
      fontWeight: s.fontWeight,
      lineHeight: s.lineHeight ? `${s.lineHeight}` : undefined,
      letterSpacing: s.letterSpacing ? `${s.letterSpacing}px` : undefined,
      color: s.color,
      textAlign: s.textAlign,
      width: "100%",
      height: "100%",
    };

    const inputStyle = "w-full px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-xs placeholder:text-white/30";
    const labelStyle = "block text-[10px] text-white/50 mb-1 tracking-wide uppercase";

    switch (element.type) {
      case "heading":
      case "text":
      case "paragraph":
      case "quote":
        return <div style={baseStyle} className="overflow-hidden select-none">{element.content.text}</div>;
      case "verse":
      case "signature":
        return <div style={{ ...baseStyle, fontFamily: "'Great Vibes', cursive" }} className="overflow-hidden select-none">{element.content.text}</div>;
      case "image":
        return (
          <img
            src={element.content.src}
            alt={element.content.alt || ""}
            className="w-full h-full select-none pointer-events-none"
            style={{ objectFit: s.objectFit || "cover", borderRadius: s.borderRadius }}
            draggable={false}
          />
        );
      case "button":
        return (
          <div
            className="flex items-center justify-center select-none"
            style={{ ...baseStyle, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, color: s.color || "#fff" }}
          >
            {element.content.text}
          </div>
        );
      case "divider":
        return <div className="w-full" style={{ height: "100%", backgroundColor: s.backgroundColor || "#334155" }} />;
      case "spacer":
        return <div className="w-full h-full border border-dashed border-white/10 rounded-lg flex items-center justify-center text-[9px] text-white/20">Spacer</div>;
      case "shape":
        return (
          <div className="w-full h-full" style={{ backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, opacity: s.opacity }} />
        );
      case "coupleNames":
        return (
          <div style={baseStyle} className="flex items-center justify-center gap-3 select-none">
            <span>{element.content.groom}</span>
            <span style={{ color: "#3B82F6" }}>
              {element.content.separator}
            </span>
            <span>{element.content.bride}</span>
          </div>
        );
      case "dateBlock":
        return (
          <div style={baseStyle} className="flex flex-col items-center justify-center select-none">
            <span className="text-xs tracking-[0.3em] opacity-60 mb-1">{element.content.label}</span>
            <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.3em" }}>{element.content.date}</span>
          </div>
        );
      case "countdown":
        return (
          <div style={baseStyle} className="flex items-center justify-center gap-4 select-none">
            {["Zile", "Ore", "Min", "Sec"].map((l) => (
              <div key={l} className="text-center">
                <div className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>00</div>
                <div className="text-[10px] opacity-50">{l}</div>
              </div>
            ))}
          </div>
        );
      case "locationCard":
        return (
          <div style={{ ...baseStyle, padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid" }} className="select-none">
            <div className="text-base font-semibold mb-1">{element.content.name}</div>
            <div className="text-xs opacity-60">{element.content.address}</div>
            <div className="text-xs mt-1" style={{ color: "#3B82F6" }}>{element.content.time}</div>
            {element.content.mapsLink && <div className="text-[10px] mt-2 opacity-40 underline">Deschide în Maps →</div>}
          </div>
        );
      case "rsvpForm":
        return (
          <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid", width: "100%", height: "100%" }} className="select-none overflow-hidden">
            <div className="text-base font-semibold text-center mb-3" style={{ color: s.color || "#F0F4FF" }}>{element.content.title}</div>
            <div className="space-y-2">
              <div>
                <label className={labelStyle}>Nume Complet *</label>
                <div className={inputStyle}>Numele tău</div>
              </div>
              <div>
                <label className={labelStyle}>Participare *</label>
                <div className="flex gap-2">
                  <div className="flex-1 py-1.5 rounded-lg bg-blue-500/20 border border-blue-500/30 text-center text-[10px] text-blue-400">Vin ✓</div>
                  <div className="flex-1 py-1.5 rounded-lg border border-white/10 text-center text-[10px] text-white/40">Nu pot</div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className={labelStyle}>Adulți</label>
                  <div className={inputStyle}>1</div>
                </div>
                <div className="flex-1">
                  <label className={labelStyle}>Copii</label>
                  <div className={inputStyle}>0</div>
                </div>
              </div>
              <div>
                <label className={labelStyle}>Telefon *</label>
                <div className={inputStyle}>07xx xxx xxx</div>
              </div>
              <div>
                <label className={labelStyle}>Mesaj (opțional)</label>
                <div className={inputStyle + " h-10"}>...</div>
              </div>
              <div className="py-2 rounded-lg text-center text-xs font-medium" style={{ backgroundColor: "#3B82F6", color: "#fff" }}>
                TRIMITE CONFIRMAREA
              </div>
            </div>
            {element.content.deadline && <div className="text-[9px] text-center opacity-40 mt-2">Termen: {element.content.deadline}</div>}
          </div>
        );
      case "contactForm":
        return (
          <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid", width: "100%", height: "100%" }} className="select-none overflow-hidden">
            <div className="text-base font-semibold text-center mb-3" style={{ color: s.color || "#F0F4FF" }}>{element.content.title}</div>
            <div className="space-y-2">
              {(element.content.fields || ["name", "email", "message"]).map((field: string) => (
                <div key={field}>
                  <label className={labelStyle}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  {field === "message" ? (
                    <div className={inputStyle + " h-12"}>...</div>
                  ) : (
                    <div className={inputStyle}>{field}</div>
                  )}
                </div>
              ))}
              <div className="py-2 rounded-lg text-center text-xs font-medium" style={{ backgroundColor: "#3B82F6", color: "#fff" }}>
                Trimite
              </div>
            </div>
          </div>
        );
      case "timeline":
        return (
          <div style={{ ...baseStyle, width: "100%", height: "100%" }} className="select-none overflow-hidden p-3">
            <div className="relative pl-6">
              {(element.content.events || []).map((ev, i) => (
                <div key={i} className="mb-4 last:mb-0 relative">
                  <div className="absolute left-[-20px] top-0 w-3 h-3 rounded-full bg-blue-500 border-2 border-blue-500/30" />
                  {i < (element.content.events?.length || 0) - 1 && <div className="absolute left-[-15px] top-3 w-0.5 h-full bg-blue-500/20" />}
                  <div className="text-[10px] text-blue-400 font-mono">{ev.time}</div>
                  <div className="text-xs font-medium">{ev.title}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case "gallery":
        return (
          <div className="grid gap-1 w-full h-full select-none" style={{ gridTemplateColumns: `repeat(${element.content.columns || 2}, 1fr)`, borderRadius: s.borderRadius }}>
            {(element.content.images || []).slice(0, 6).map((src: string, i: number) => (
              <img key={i} src={src} className="w-full h-full object-cover rounded" draggable={false} />
            ))}
          </div>
        );
      case "badge":
        return (
          <div className="flex items-center justify-center w-full h-full select-none" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize }}>
            {element.content.text}
          </div>
        );
      case "chip":
        return (
          <div className="flex items-center justify-center w-full h-full select-none" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize }}>
            {element.content.text}
          </div>
        );
      case "card":
        return (
          <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid", width: "100%", height: "100%" }} className="select-none">
            <div className="font-semibold text-sm mb-1">{element.content.title}</div>
            <div className="text-xs opacity-60">{element.content.description}</div>
          </div>
        );
      case "banner":
        return (
          <div className="flex items-center justify-center w-full h-full select-none" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize, padding: s.padding }}>
            {element.content.text}
          </div>
        );
      case "alert":
        return (
          <div className="flex items-center gap-2 w-full h-full select-none" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, padding: s.padding, fontSize: s.fontSize }}>
            ⓘ {element.content.text}
          </div>
        );
      case "list":
        return (
          <div style={baseStyle} className="select-none overflow-hidden p-2">
            {(element.content.items || []).map((item: string, i: number) => (
              <div key={i} className="flex items-start gap-2 mb-1">
                <span className="opacity-50">{element.content.ordered ? `${i+1}.` : "•"}</span>
                <span className="text-xs">{item}</span>
              </div>
            ))}
          </div>
        );
      case "separator":
        return (
          <div className="w-full h-full flex items-center justify-center select-none">
            <div className="flex items-center gap-2 w-full">
              <div className="flex-1 h-px" style={{ backgroundColor: s.color || "#3B82F6" }} />
              <span style={{ color: s.color || "#3B82F6", fontSize: 16 }}>✦</span>
              <div className="flex-1 h-px" style={{ backgroundColor: s.color || "#3B82F6" }} />
            </div>
          </div>
        );
      case "whatsappButton":
        return (
          <div className="flex items-center justify-center gap-2 w-full h-full select-none" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize }}>
            💬 WhatsApp
          </div>
        );
      case "socialLinks":
        return (
          <div className="flex items-center justify-center gap-3 w-full h-full select-none">
            {(element.content.links || []).map((l, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/60">
                {l.platform?.charAt(0).toUpperCase()}
              </div>
            ))}
          </div>
        );
      case "progressBar":
        return (
          <div className="w-full h-full flex items-center select-none" style={{ borderRadius: s.borderRadius }}>
            <div className="w-full h-full rounded-full overflow-hidden" style={{ backgroundColor: s.backgroundColor }}>
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${(Number(element.content.value ?? 0) / Math.max(1, element.content.max ?? 100)) * 100}%` }} />
            </div>
          </div>
        );
      case "heroSection":
        return (
          <div className="w-full h-full relative select-none overflow-hidden" style={{ borderRadius: s.borderRadius }}>
            <img src={element.content.backgroundImage} className="absolute inset-0 w-full h-full object-cover opacity-30" draggable={false} />
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-4">
              <div className="text-2xl font-bold mb-1">{element.content.title}</div>
              <div className="text-sm opacity-60">{element.content.subtitle}</div>
            </div>
          </div>
        );
      case "testimonial":
        return (
          <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, width: "100%", height: "100%" }} className="select-none">
            <div className="text-xs opacity-70 italic mb-2">"{element.content.quote}"</div>
            <div className="flex items-center gap-2 mt-auto">
              <div className="w-6 h-6 rounded-full bg-blue-500/20" />
              <span className="text-[10px] font-medium">{element.content.author}</span>
            </div>
          </div>
        );
      case "footer":
        return (
          <div className="w-full h-full flex items-center justify-center select-none" style={{ backgroundColor: s.backgroundColor, color: s.color, padding: s.padding, fontSize: s.fontSize }}>
            {element.content.text}
          </div>
        );
      default:
        return <div className="w-full h-full bg-white/5 flex items-center justify-center text-xs text-white/30 select-none border border-dashed border-white/10 rounded-lg">{element.type}</div>;
    }
  };

  return (
    <div
      ref={elRef}
      onMouseDown={handleMouseDown}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
      className={`absolute group ${dragging ? "cursor-grabbing" : "cursor-grab"} ${!element.visible ? "opacity-30" : ""}`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        zIndex: element.zIndex,
        transform: element.style.rotation ? `rotate(${element.style.rotation}deg)` : undefined,
        opacity: element.style.opacity !== undefined ? element.style.opacity : 1,
      }}
    >
      {renderContent()}

      {selected && (
        <>
          <div className="absolute inset-0 border-2 border-primary rounded pointer-events-none" />
          <div
            onMouseDown={handleResize}
            className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-primary rounded-sm cursor-se-resize z-10"
          />
          <div className="absolute -top-9 left-0 flex gap-1 bg-card border border-border rounded-lg p-0.5 shadow-sm">
            <button
              onClick={(e) => { e.stopPropagation(); onUpdate({ locked: !element.locked }); }}
              className={`p-1 rounded hover:bg-muted/50 ${element.locked ? "text-primary" : "text-muted-foreground"}`}
            >
              <Lock size={12} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="p-1 rounded hover:bg-destructive/10 text-destructive"
            >
              <Trash2 size={12} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CanvasElement;
