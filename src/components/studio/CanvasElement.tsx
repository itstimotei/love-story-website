import { useRef, useCallback, useState } from "react";
import { StudioElement } from "@/types/studio";
import { Move, RotateCcw, Lock, Trash2 } from "lucide-react";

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
  const [resizing, setResizing] = useState(false);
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
    setResizing(true);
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
      setResizing(false);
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

    switch (element.type) {
      case "heading":
      case "text":
      case "paragraph":
      case "quote":
        return <div style={baseStyle} className="overflow-hidden select-none">{element.content.text}</div>;
      case "verse":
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
        return <div className="w-full" style={{ height: "100%", backgroundColor: s.backgroundColor || "#E9E1D6" }} />;
      case "spacer":
        return <div />;
      case "shape":
        return (
          <div
            className="w-full h-full"
            style={{ backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, opacity: s.opacity }}
          />
        );
      case "coupleNames":
        return (
          <div style={baseStyle} className="flex items-center justify-center gap-3 select-none">
            <span>{element.content.groom}</span>
            <span className="text-primary">{element.content.separator}</span>
            <span>{element.content.bride}</span>
          </div>
        );
      case "dateBlock":
        return (
          <div style={baseStyle} className="flex flex-col items-center justify-center select-none">
            <span className="text-xs tracking-[0.3em] text-muted-foreground mb-1">{element.content.label}</span>
            <span className="font-script text-lg">{element.content.date}</span>
          </div>
        );
      case "countdown":
        return (
          <div style={baseStyle} className="flex items-center justify-center gap-4 select-none">
            {["Zile", "Ore", "Min", "Sec"].map((l) => (
              <div key={l} className="text-center">
                <div className="text-2xl font-serif">00</div>
                <div className="text-[10px] text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        );
      case "locationCard":
        return (
          <div style={{ ...baseStyle, padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius }} className="select-none">
            <div className="font-serif text-base mb-1">{element.content.name}</div>
            <div className="text-xs text-muted-foreground">{element.content.address}</div>
            <div className="text-xs text-primary mt-1">{element.content.time}</div>
          </div>
        );
      case "rsvpForm":
        return (
          <div style={{ ...baseStyle, padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius }} className="select-none">
            <div className="font-serif text-base text-center mb-2">{element.content.title}</div>
            <div className="space-y-2">
              <div className="h-8 bg-muted/30 rounded-lg" />
              <div className="h-8 bg-muted/30 rounded-lg" />
              <div className="h-8 bg-primary/80 rounded-lg" />
            </div>
          </div>
        );
      case "gallery":
        return (
          <div className="grid gap-1 w-full h-full select-none" style={{ gridTemplateColumns: `repeat(${element.content.columns || 2}, 1fr)`, borderRadius: s.borderRadius }}>
            {(element.content.images || []).slice(0, 4).map((src: string, i: number) => (
              <img key={i} src={src} className="w-full h-full object-cover rounded" draggable={false} />
            ))}
          </div>
        );
      default:
        return <div className="w-full h-full bg-muted/30 flex items-center justify-center text-xs text-muted-foreground select-none">{element.type}</div>;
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

      {/* Selection frame */}
      {selected && (
        <>
          <div className="absolute inset-0 border-2 border-primary rounded pointer-events-none" />
          {/* Resize handle */}
          <div
            onMouseDown={handleResize}
            className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-primary rounded-sm cursor-se-resize z-10"
          />
          {/* Quick actions */}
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
