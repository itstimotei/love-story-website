import { safeHref } from "@/lib/safeHref";
import { StudioTemplate, StudioScreen, StudioElement, StudioElementContent, StudioElementStyle } from "@/types/studio";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface Props {
  template: StudioTemplate;
  invitationId: string | null;
}

const StudioRenderer = ({ template, invitationId }: Props) => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      {[...template.screens]
        .sort((a, b) => a.order - b.order)
        .map((screen) => (
          <ScreenRenderer key={screen.id} screen={screen} template={template} invitationId={invitationId} />
        ))}
    </div>
  );
};

const ScreenRenderer = ({ screen, template, invitationId }: { screen: StudioScreen; template: StudioTemplate; invitationId: string | null }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const width = Math.max(screen.width || 400, ...screen.elements.filter(({ visible }) => visible).map(({ x, width }) => x + width));
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / width));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [width]);

  const maxBottom = screen.elements.length > 0
    ? Math.max(...screen.elements.map(el => el.y + el.height))
    : screen.height;
  const height = Math.max(screen.height, maxBottom + 40);

  return (
    <div ref={containerRef} className="w-full overflow-hidden" style={{ maxWidth: width, height: height * scale }}>
      <div className="relative" style={{
        width,
        height,
        backgroundColor: screen.backgroundColor,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
      }}>
      {screen.elements
        .filter((el) => el.visible)
        .sort((a, b) => a.zIndex - b.zIndex)
        .map(el => (
          <ElementRenderer key={el.id} element={el} template={template} invitationId={invitationId} />
        ))}
      </div>
    </div>
  );
};

const ElementRenderer = ({ element, template, invitationId }: { element: StudioElement; template: StudioTemplate; invitationId: string | null }) => {
  const s = element.style;

  const wrapStyle: React.CSSProperties = {
    position: "absolute",
    left: element.x,
    top: element.y,
    width: element.width,
    height: element.height,
    zIndex: element.zIndex,
    transform: s.rotation ? `rotate(${s.rotation}deg)` : undefined,
    opacity: s.opacity !== undefined ? s.opacity : 1,
  };

  const baseText: React.CSSProperties = {
    fontFamily: s.fontFamily,
    fontSize: s.fontSize,
    fontWeight: s.fontWeight,
    lineHeight: s.lineHeight ? `${s.lineHeight}` : undefined,
    letterSpacing: s.letterSpacing ? `${s.letterSpacing}px` : undefined,
    color: s.color,
    textAlign: s.textAlign,
    textDecoration: s.textDecoration,
    textTransform: s.textTransform,
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: s.textAlign === "left" ? "flex-start" : s.textAlign === "right" ? "flex-end" : "center",
  };

  const content = element.content;

  const renderInner = () => {
    switch (element.type) {
      case "heading":
      case "text":
      case "paragraph":
      case "quote":
        return <div style={baseText} className="overflow-hidden">{content.text}</div>;

      case "verse":
      case "signature":
        return <div style={{ ...baseText, fontFamily: `'${template.globalStyles.fontScript}', cursive` }} className="overflow-hidden">{content.text}</div>;

      case "image":
        return <img src={content.src} alt={content.alt || ""} loading="lazy" decoding="async" className="w-full h-full" style={{ objectFit: s.objectFit || "cover", borderRadius: s.borderRadius }} draggable={false} />;

      case "button":
        return (
          <a href={safeHref(content.link)} className="flex items-center justify-center w-full h-full cursor-pointer hover:opacity-90 transition-opacity"
            style={{ backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, color: s.color || "#fff", fontSize: s.fontSize, fontWeight: s.fontWeight }}>
            {content.text}
          </a>
        );

      case "divider":
        return <div className="w-full" style={{ height: "100%", backgroundColor: s.backgroundColor || "#334155" }} />;

      case "spacer":
        return <div className="w-full h-full" />;

      case "shape":
        return <div className="w-full h-full" style={{ backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, opacity: s.opacity }} />;

      case "coupleNames":
        return (
          <div style={baseText} className="gap-3">
            <span>{content.groom}</span>
            <span style={{ color: template.globalStyles.primaryColor }}>{content.separator}</span>
            <span>{content.bride}</span>
          </div>
        );

      case "dateBlock":
        return (
          <div style={{ ...baseText, flexDirection: "column" }}>
            <span className="tracking-[0.3em] opacity-60 mb-1" style={{ fontSize: (s.fontSize || 14) * 0.75 }}>{content.label}</span>
            <span style={{ fontFamily: `'${template.globalStyles.fontScript}', cursive`, fontSize: (s.fontSize || 14) * 1.3 }}>{content.date}</span>
          </div>
        );

      case "countdown":
        return <CountdownElement targetDate={content.targetDate} style={baseText} />;

      case "locationCard":
        return (
          <div className="overflow-hidden" style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid", width: "100%", height: "100%", color: s.color || "#F0F4FF" }}>
            <div className="text-base font-semibold mb-1">{content.name}</div>
            <div className="text-xs opacity-60">{content.address}</div>
            <div className="text-xs mt-1" style={{ color: template.globalStyles.primaryColor }}>{content.time}</div>
            {safeHref(content.mapsLink) && (
              <a href={safeHref(content.mapsLink)} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-xs underline opacity-70 hover:opacity-100">
                Deschide în Maps →
              </a>
            )}
          </div>
        );

      case "rsvpForm":
        return <RsvpFormElement content={content} style={s} invitationId={invitationId} primaryColor={template.globalStyles.primaryColor} />;

      case "timeline":
        return (
          <div className="overflow-hidden p-3 w-full h-full" style={{ color: s.color }}>
            <div className="relative pl-6">
              {(content.events || []).map((ev, i) => (
                <div key={i} className="mb-4 last:mb-0 relative">
                  <div className="absolute left-[-20px] top-0.5 w-3 h-3 rounded-full" style={{ backgroundColor: template.globalStyles.primaryColor, boxShadow: `0 0 0 3px ${template.globalStyles.primaryColor}33` }} />
                  {i < (content.events?.length || 0) - 1 && <div className="absolute left-[-15px] top-3 w-0.5 h-full" style={{ backgroundColor: `${template.globalStyles.primaryColor}33` }} />}
                  <div className="text-[11px] font-mono" style={{ color: template.globalStyles.primaryColor }}>{ev.time}</div>
                  <div className="text-sm font-medium">{ev.title}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case "gallery":
        return (
          <div className="grid gap-1 w-full h-full" style={{ gridTemplateColumns: `repeat(${content.columns || 2}, 1fr)`, borderRadius: s.borderRadius }}>
            {(content.images || []).slice(0, 6).map((src: string, i: number) => (
              <img key={i} src={src} className="w-full h-full object-cover rounded" draggable={false} />
            ))}
          </div>
        );

      case "separator":
        return (
          <div className="w-full h-full flex items-center justify-center">
            <div className="flex items-center gap-2 w-full">
              <div className="flex-1 h-px" style={{ backgroundColor: s.color || template.globalStyles.primaryColor }} />
              <span style={{ color: s.color || template.globalStyles.primaryColor, fontSize: 16 }}>✦</span>
              <div className="flex-1 h-px" style={{ backgroundColor: s.color || template.globalStyles.primaryColor }} />
            </div>
          </div>
        );

      case "badge":
      case "chip":
        return (
          <div className="flex items-center justify-center w-full h-full" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize }}>
            {content.text}
          </div>
        );

      case "banner":
      case "alert":
        return (
          <div className="flex items-center justify-center w-full h-full" style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize, padding: s.padding }}>
            {content.text}
          </div>
        );

      case "card":
        return (
          <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid", width: "100%", height: "100%", color: s.color || "#F0F4FF" }}>
            <div className="font-semibold text-sm mb-1">{content.title}</div>
            <div className="text-xs opacity-60">{content.description}</div>
          </div>
        );

      case "heroSection":
        return (
          <div className="w-full h-full relative overflow-hidden" style={{ borderRadius: s.borderRadius }}>
            <img src={content.backgroundImage} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-30" draggable={false} />
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-4">
              <div className="text-2xl font-bold mb-1">{content.title}</div>
              <div className="text-sm opacity-60">{content.subtitle}</div>
            </div>
          </div>
        );

      case "whatsappButton":
        return (
          <a href={`https://wa.me/${(content.phone ?? "").replace(/\D/g, "")}?text=${encodeURIComponent(content.message || "")}`} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full h-full hover:opacity-90 transition-opacity"
            style={{ backgroundColor: s.backgroundColor, color: s.color, borderRadius: s.borderRadius, fontSize: s.fontSize }}>
            💬 WhatsApp
          </a>
        );

      case "socialLinks":
        return (
          <div className="flex items-center justify-center gap-3 w-full h-full">
            {(content.links || []).map((l, i) => (
              <a key={i} href={safeHref(l.url)} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/60 hover:bg-white/20 transition-colors">
                {l.platform?.charAt(0).toUpperCase()}
              </a>
            ))}
          </div>
        );

      case "footer":
        return (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: s.backgroundColor, color: s.color, padding: s.padding, fontSize: s.fontSize }}>
            {content.text}
          </div>
        );

      case "testimonial":
        return (
          <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, width: "100%", height: "100%", color: s.color || "#ccc" }}>
            <div className="text-xs opacity-70 italic mb-2">"{content.quote}"</div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-6 h-6 rounded-full bg-white/10" />
              <span className="text-[10px] font-medium">{content.author}</span>
            </div>
          </div>
        );

      case "list":
        return (
          <div style={baseText} className="flex-col items-start justify-start overflow-hidden p-2">
            {(content.items || []).map((item: string, i: number) => (
              <div key={i} className="flex items-start gap-2 mb-1">
                <span className="opacity-50">{content.ordered ? `${i+1}.` : "•"}</span>
                <span className="text-xs">{item}</span>
              </div>
            ))}
          </div>
        );

      case "progressBar":
        return (
          <div className="w-full h-full flex items-center" style={{ borderRadius: s.borderRadius }}>
            <div className="w-full h-full rounded-full overflow-hidden" style={{ backgroundColor: s.backgroundColor }}>
              <div className="h-full rounded-full" style={{ width: `${(Number(content.value ?? 0) / Math.max(1, content.max ?? 100)) * 100}%`, backgroundColor: template.globalStyles.primaryColor }} />
            </div>
          </div>
        );

      default:
        return <div className="w-full h-full" />;
    }
  };

  return (
    <motion.div
      style={wrapStyle}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: s.opacity !== undefined ? s.opacity : 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {renderInner()}
    </motion.div>
  );
};

// Live countdown
const CountdownElement = ({ targetDate, style }: { targetDate: string; style: React.CSSProperties }) => {
  const [diff, setDiff] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const calc = () => {
      const t = new Date(targetDate).getTime() - Date.now();
      if (t <= 0) { setDiff({ days: 0, hours: 0, mins: 0, secs: 0 }); return; }
      setDiff({
        days: Math.floor(t / 86400000),
        hours: Math.floor((t % 86400000) / 3600000),
        mins: Math.floor((t % 3600000) / 60000),
        secs: Math.floor((t % 60000) / 1000),
      });
    };
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div style={style} className="gap-4">
      {[
        { label: "Zile", val: diff.days },
        { label: "Ore", val: diff.hours },
        { label: "Min", val: diff.mins },
        { label: "Sec", val: diff.secs },
      ].map(({ label, val }) => (
        <div key={label} className="text-center">
          <div className="text-2xl font-bold font-mono">{String(val).padStart(2, "0")}</div>
          <div className="text-[10px] opacity-50">{label}</div>
        </div>
      ))}
    </div>
  );
};

// Functional RSVP form
const RsvpFormElement = ({ content, style: s, invitationId, primaryColor }: { content: StudioElementContent; style: StudioElementStyle; invitationId: string | null; primaryColor: string }) => {
  const [fullName, setFullName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no" | "">("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invitationId || !fullName.trim() || !attendance || !phone.trim()) {
      toast.error("Completează toate câmpurile obligatorii.");
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("rsvp_responses").insert({
      invitation_id: invitationId,
      full_name: fullName.trim(),
      attendance,
      adults: attendance === "yes" ? adults : 0,
      children: attendance === "yes" ? children : 0,
      phone: phone.trim(),
      message: message.trim() || null,
    });
    if (error) {
      toast.error("Eroare la trimitere.");
      setSubmitting(false);
      return;
    }

    setSubmitted(true);
    setSubmitting(false);
    toast.success("Mulțumim pentru confirmare!");
  };

  if (submitted) {
    return (
      <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, width: "100%", height: "100%", color: s.color || "#F0F4FF" }}
        role="status" className="flex flex-col items-center justify-center">
        <div className="text-2xl mb-2">✓</div>
        <div className="text-base font-semibold">Mulțumim!</div>
        <div className="text-xs opacity-60 mt-1">Am primit răspunsul tău.</div>
      </div>
    );
  }

  const inputCls = "w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:ring-1 transition-colors";

  return (
    <div style={{ padding: s.padding, backgroundColor: s.backgroundColor, borderRadius: s.borderRadius, borderWidth: s.borderWidth, borderColor: s.borderColor, borderStyle: "solid", width: "100%", height: "100%", color: s.color || "#F0F4FF" }}
      className="overflow-auto">
      <div className="text-base font-semibold text-center mb-3">{content.title}</div>
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div>
          <label className="block text-[10px] opacity-50 mb-1 tracking-wide uppercase">Nume Complet *</label>
          <input type="text" aria-label="Nume complet" autoComplete="name" maxLength={100} value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Numele tău" required
            className={inputCls} style={{ borderColor: s.borderColor || "#ffffff20", backgroundColor: "rgba(255,255,255,0.05)", color: s.color || "#F0F4FF" }} />
        </div>
        <div>
          <label className="block text-[10px] opacity-50 mb-1 tracking-wide uppercase">Participare *</label>
          <div className="flex gap-2">
            <button type="button" aria-pressed={attendance === "yes"} onClick={() => setAttendance("yes")}
              className="flex-1 py-2 rounded-lg text-[11px] border transition-colors"
              style={attendance === "yes" ? { backgroundColor: primaryColor, color: "#fff", borderColor: primaryColor } : { borderColor: s.borderColor || "#ffffff20", color: s.color || "#F0F4FF" }}>
              Vin ✓
            </button>
            <button type="button" aria-pressed={attendance === "no"} onClick={() => setAttendance("no")}
              className="flex-1 py-2 rounded-lg text-[11px] border transition-colors"
              style={attendance === "no" ? { backgroundColor: "#ef4444", color: "#fff", borderColor: "#ef4444" } : { borderColor: s.borderColor || "#ffffff20", color: s.color || "#F0F4FF" }}>
              Nu pot
            </button>
          </div>
        </div>
        {attendance === "yes" && (
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-[10px] opacity-50 mb-1 tracking-wide uppercase">Adulți</label>
              <input type="number" aria-label="Adulți" min={1} max={10} value={adults} onChange={e => setAdults(Number(e.target.value))}
                className={inputCls} style={{ borderColor: s.borderColor || "#ffffff20", backgroundColor: "rgba(255,255,255,0.05)", color: s.color || "#F0F4FF" }} />
            </div>
            <div className="flex-1">
              <label className="block text-[10px] opacity-50 mb-1 tracking-wide uppercase">Copii</label>
              <input type="number" aria-label="Copii" min={0} max={10} value={children} onChange={e => setChildren(Number(e.target.value))}
                className={inputCls} style={{ borderColor: s.borderColor || "#ffffff20", backgroundColor: "rgba(255,255,255,0.05)", color: s.color || "#F0F4FF" }} />
            </div>
          </div>
        )}
        <div>
          <label className="block text-[10px] opacity-50 mb-1 tracking-wide uppercase">Telefon *</label>
          <input type="tel" aria-label="Telefon" autoComplete="tel" maxLength={30} value={phone} onChange={e => setPhone(e.target.value)} placeholder="07xx xxx xxx" required
            className={inputCls} style={{ borderColor: s.borderColor || "#ffffff20", backgroundColor: "rgba(255,255,255,0.05)", color: s.color || "#F0F4FF" }} />
        </div>
        <div>
          <label className="block text-[10px] opacity-50 mb-1 tracking-wide uppercase">Mesaj (opțional)</label>
          <textarea aria-label="Mesaj (opțional)" maxLength={500} value={message} onChange={e => setMessage(e.target.value)} rows={2}
            className={inputCls + " resize-none"} style={{ borderColor: s.borderColor || "#ffffff20", backgroundColor: "rgba(255,255,255,0.05)", color: s.color || "#F0F4FF" }} />
        </div>
        <button type="submit" disabled={submitting || !invitationId}
          className="w-full py-2.5 rounded-lg text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          style={{ backgroundColor: primaryColor, color: "#fff" }}>
          {submitting ? "Se trimite..." : "TRIMITE CONFIRMAREA"}
        </button>
      </form>
      {content.deadline && <div className="text-[9px] text-center opacity-40 mt-2">Termen: {content.deadline}</div>}
    </div>
  );
};

export default StudioRenderer;
