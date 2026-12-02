import { safeHref } from "@/lib/safeHref";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { InvitationContent, InvitationSection, InvitationTheme } from "@/types/invitation";
import { StudioTemplate } from "@/types/studio";
import StudioRenderer from "@/components/studio/StudioRenderer";
import { motion } from "framer-motion";
import { Wine, Church, UtensilsCrossed, Cake, PartyPopper, MapPin, Clock, Navigation } from "lucide-react";
import { toast } from "sonner";
import type { CSSProperties, FormEvent } from "react";

const iconMap: Record<string, typeof Wine> = {
  wine: Wine, church: Church, restaurant: UtensilsCrossed, cake: Cake, party: PartyPopper,
};

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const PublicInvitation = () => {
  const { slug } = useParams<{ slug: string }>();
  const [content, setContent] = useState<InvitationContent | null>(null);
  const [studioContent, setStudioContent] = useState<StudioTemplate | null>(null);
  const [invitationId, setInvitationId] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "error">("loading");

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setStatus("loading");
    setContent(null);
    setStudioContent(null);
    setInvitationId(null);

    void supabase.rpc("get_public_invitation", { invitation_slug: slug }).maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) {
          setStatus(error ? "error" : "missing");
          return;
        }
        const raw = data.content;
        if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
          setStatus("error");
          return;
        }
        if (Array.isArray(raw.screens) && raw.globalStyles && typeof raw.globalStyles === "object"
          && raw.screens.every((screen) => screen && typeof screen === "object"
            && !Array.isArray(screen) && Array.isArray(screen.elements))) {
          setStudioContent(raw as unknown as StudioTemplate);
        } else if (Array.isArray(raw.sections) && raw.theme && typeof raw.theme === "object"
          && raw.sections.every((section) => section && typeof section === "object"
            && !Array.isArray(section) && section.content && typeof section.content === "object")) {
          setContent(raw as unknown as InvitationContent);
        } else {
          setStatus("error");
          return;
        }
        setInvitationId(data.id);
        setStatus("ready");
      });

    return () => { active = false; };
  }, [slug]);

  if (status !== "ready") {
    const messages = {
      loading: "Se încarcă…",
      missing: "Invitație negăsită",
      error: "Invitația nu a putut fi încărcată.",
    };
    return (
      <main className="min-h-dvh grid place-items-center bg-cream p-4 text-center">
        <p role={status === "loading" ? "status" : "alert"} className="text-sm text-muted-foreground">
          {messages[status]}
        </p>
      </main>
    );
  }

  if (studioContent) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: studioContent.globalStyles.backgroundColor }}>
        <div className="flex justify-center">
          <StudioRenderer template={studioContent} invitationId={invitationId} />
        </div>
      </div>
    );
  }

  if (!content) return null;

  const sections = [...content.sections].filter((s) => s.enabled).sort((a, b) => a.order - b.order);
  const theme = content.theme;
  const themeFonts = {
    "--invitation-font-serif": JSON.stringify(theme.fontSerif || "Cormorant Garamond"),
    "--invitation-font-sans": JSON.stringify(theme.fontSans || "Inter"),
    "--invitation-font-script": JSON.stringify(theme.fontScript || "Great Vibes"),
  } as CSSProperties;

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 z-0" style={{ backgroundColor: theme.backgroundColor, filter: "blur(20px) saturate(0.4)" }} />
      <div className="fixed inset-0 z-0" style={{ backgroundColor: `${theme.backgroundColor}cc` }} />

      <div className="relative z-10 flex justify-center px-3 py-6 md:py-12">
        <div className="w-full overflow-hidden" style={{ ...themeFonts, maxWidth: 480, background: theme.cardColor, borderRadius: 28, boxShadow: "0 4px 40px rgba(0,0,0,0.06)" }}>
          {sections.map((section, idx) => (
            <div key={section.id}>
              {idx > 0 && <div className="w-16 h-px mx-auto" style={{ backgroundColor: theme.accentColor }} />}
              <RenderSection section={section} content={content} theme={theme} invitationId={invitationId} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RenderSection = ({ section, content, theme, invitationId }: { section: InvitationSection; content: InvitationContent; theme: InvitationTheme; invitationId: string | null }) => {
  switch (section.type) {
    case "hero": return <HeroSection s={section} c={content} t={theme} />;
    case "gallery": return <GallerySection s={section} t={theme} />;
    case "message": return <MessageSection s={section} t={theme} />;
    case "timeline": return <TimelineSection s={section} t={theme} />;
    case "dressCode": return <DressCodeSection s={section} t={theme} />;
    case "locations": return <LocationsSection s={section} t={theme} />;
    case "rsvp": return <RsvpSection s={section} t={theme} invitationId={invitationId} />;
    case "footer": return <FooterSection s={section} c={content} t={theme} />;
    default: return null;
  }
};

type SectionProps = { s: InvitationSection; t: InvitationTheme };

const HeroSection = ({ s, c, t }: SectionProps & { c: InvitationContent }) => (
  <section className="flex flex-col items-center pt-10 pb-6 px-6">
    <Reveal><p className="text-xs tracking-[0.35em] mb-6" style={{ color: t.mutedColor }}>{s.content.subtitle}</p></Reveal>
    <Reveal delay={0.1}>
      <div className="w-full max-w-[320px] aspect-[3/4] rounded-xl overflow-hidden mb-6 shadow-sm">
        <img src={s.content.couplePhoto} alt="Cuplu" className="w-full h-full object-cover" />
      </div>
    </Reveal>
    <Reveal delay={0.2}><p className="text-sm tracking-[0.2em] mb-3" style={{ color: t.mutedColor }}>{c.weddingDateDisplay}</p></Reveal>
    <Reveal delay={0.3}>
      <h1 className="font-serif text-4xl md:text-5xl font-light tracking-wide mb-4 text-center" style={{ color: t.textColor }}>
        {c.groomName} <span className="font-script text-3xl" style={{ color: t.primaryColor }}>&</span> {c.brideName}
      </h1>
    </Reveal>
    <Reveal delay={0.4}><p className="font-script text-xl md:text-2xl text-center leading-relaxed max-w-[300px]" style={{ color: t.primaryColor }}>{s.content.quote}</p></Reveal>
  </section>
);

const GallerySection = ({ s, t }: SectionProps) => {
  const [idx, setIdx] = useState(0);
  const photos = s.content.photos ?? [];
  if (!photos.length) return null;
  return (
    <section className="py-8 px-6">
      <Reveal><h2 className="font-serif text-2xl text-center tracking-[0.15em] mb-6" style={{ color: t.textColor }}>{s.content.title}</h2></Reveal>
      <Reveal>
        <div className="relative overflow-hidden rounded-xl aspect-square">
          <img src={photos[idx] ?? photos[0]} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="flex flex-wrap justify-center mt-4">
          {photos.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Foto ${i + 1}`} aria-pressed={i === idx} className="grid size-7 place-items-center rounded-full"><span className="size-2 rounded-full" style={{ backgroundColor: i === idx ? t.primaryColor : t.accentColor }} /></button>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

const MessageSection = ({ s, t }: SectionProps) => (
  <section className="py-8 px-6">
    <Reveal><h2 className="font-serif text-2xl text-center tracking-[0.15em] mb-5" style={{ color: t.textColor }}>{s.content.title}</h2></Reveal>
    <Reveal delay={0.1}><p className="font-sans text-sm leading-relaxed text-center mb-6" style={{ color: t.mutedColor }}>{s.content.message}</p></Reveal>
    <Reveal delay={0.2}>
      <div className="w-full aspect-[16/10] rounded-xl overflow-hidden">
        <img src={s.content.atmospherePhoto} alt="Atmosferă" className="w-full h-full object-cover" loading="lazy" />
      </div>
    </Reveal>
  </section>
);

const TimelineSection = ({ s, t }: SectionProps) => (
  <section className="py-8 px-6">
    <Reveal><h2 className="font-serif text-2xl text-center tracking-[0.15em] mb-8" style={{ color: t.textColor }}>{s.content.title}</h2></Reveal>
    <div className="relative">
      <div className="absolute left-[22px] top-2 bottom-2 w-px" style={{ backgroundColor: t.accentColor }} />
      <div className="flex flex-col gap-6">
        {(s.content.events ?? []).map((event, i) => {
          const Icon = iconMap[event.icon] || Wine;
          return (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex items-start gap-4 relative">
                <div className="relative z-10 w-11 h-11 rounded-full border flex items-center justify-center shrink-0 shadow-sm" style={{ backgroundColor: t.cardColor, borderColor: t.accentColor }}>
                  <Icon size={18} style={{ color: t.primaryColor }} />
                </div>
                <div className="pt-1.5">
                  <span className="text-xs tracking-[0.2em] font-sans font-medium" style={{ color: t.primaryColor }}>{event.time}</span>
                  <h3 className="font-serif text-lg leading-tight" style={{ color: t.textColor }}>{event.title}</h3>
                  <p className="text-xs font-sans" style={{ color: t.mutedColor }}>{event.description}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

const DressCodeSection = ({ s, t }: SectionProps) => (
  <section className="py-8 px-6">
    <Reveal><h2 className="font-serif text-2xl text-center tracking-[0.15em] mb-4" style={{ color: t.textColor }}>{s.content.title}</h2></Reveal>
    <Reveal delay={0.1}><p className="font-sans text-sm text-center mb-6" style={{ color: t.mutedColor }}>{s.content.description}</p></Reveal>
    <Reveal delay={0.2}>
      <div className="flex flex-wrap justify-center gap-3">
        {(s.content.swatches ?? []).map((color: string, i: number) => (
          <div key={i} className="w-10 h-14 rounded-lg shadow-sm border" style={{ backgroundColor: color, borderColor: t.accentColor }} />
        ))}
      </div>
    </Reveal>
  </section>
);

const LocationsSection = ({ s, t }: SectionProps) => (
  <section className="py-8 px-6">
    <Reveal><h2 className="font-serif text-2xl text-center tracking-[0.15em] mb-6" style={{ color: t.textColor }}>{s.content.title}</h2></Reveal>
    {(["church", "restaurant"] as const).map((key) => {
      const loc = s.content[key];
      if (!loc) return null;
      return (
        <Reveal key={key} delay={0.1}>
          <div className="mb-6">
            <p className="text-xs tracking-[0.2em] font-sans uppercase mb-2" style={{ color: t.primaryColor }}>{key === "church" ? "Ceremonie" : "Recepție"}</p>
            <div className="rounded-xl overflow-hidden mb-3 aspect-[16/10]">
              <img src={loc.photo} alt={loc.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <h3 className="font-serif text-xl mb-1" style={{ color: t.textColor }}>{loc.name}</h3>
            <div className="flex items-center gap-1.5 text-xs font-sans mb-1" style={{ color: t.mutedColor }}><MapPin size={12} /> {loc.address}</div>
            <div className="flex items-center gap-1.5 text-xs font-sans mb-4" style={{ color: t.mutedColor }}><Clock size={12} /> {loc.time}</div>
            {safeHref(loc.mapsLink) && <a href={safeHref(loc.mapsLink)} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm tracking-wide mb-2"
              style={{ backgroundColor: t.primaryColor, color: t.cardColor }}
            >
              <MapPin size={16} /> VEZI PE HARTĂ
            </a>}
            {safeHref(loc.wazeLink) && <a href={safeHref(loc.wazeLink)} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border text-sm tracking-wide"
              style={{ borderColor: t.primaryColor, color: t.primaryColor }}>
              <Navigation size={16} /> Deschide în Waze
            </a>}
          </div>
        </Reveal>
      );
    })}
  </section>
);

interface GuestName { type: "adult" | "child"; name: string; }

const RsvpSection = ({ s, t, invitationId }: SectionProps & { invitationId: string | null }) => {
  const [fullName, setFullName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no" | "">("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [guestNames, setGuestNames] = useState<GuestName[]>([]);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const updateGuestNames = (a: number, c: number) => {
    const names: GuestName[] = [];
    for (let i = 0; i < a; i++) names.push({ type: "adult", name: guestNames.filter(g => g.type === "adult")[i]?.name || "" });
    for (let i = 0; i < c; i++) names.push({ type: "child", name: guestNames.filter(g => g.type === "child")[i]?.name || "" });
    setGuestNames(names);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !attendance || !phone.trim() || !invitationId) {
      toast.error("Completează toate câmpurile obligatorii.");
      return;
    }
    if (!/^[\d\s+()-]{7,15}$/.test(phone.trim())) {
      toast.error("Numărul de telefon nu este valid.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("rsvp_responses").insert({
      invitation_id: invitationId,
      full_name: fullName.trim(),
      attendance,
      adults: attendance === "yes" ? adults : 0,
      children: attendance === "yes" ? children : 0,
      guest_names: attendance === "yes"
        ? guestNames.map(({ type, name }) => ({ type, name: name.trim() })).filter(({ name }) => name)
        : [],
      phone: phone.trim(),
      message: message.trim() || null,
    });
    setSubmitting(false);
    if (error) { toast.error("Eroare la trimitere."); return; }
    setSubmitted(true);
    toast.success("Mulțumim!");
  };

  if (submitted) {
    return (
      <section className="py-10 px-6">
        <Reveal>
          <div role="status" className="text-center py-12">
            <p className="font-script text-3xl mb-3" style={{ color: t.primaryColor }}>Mulțumim!</p>
            <p className="font-sans text-sm" style={{ color: t.mutedColor }}>Am primit răspunsul tău. Abia așteptăm!</p>
          </div>
        </Reveal>
      </section>
    );
  }

  const inputStyle = { borderColor: t.accentColor, color: t.textColor };

  return (
    <section className="py-8 px-6">
      <Reveal><h2 className="font-serif text-2xl text-center tracking-[0.15em] mb-2" style={{ color: t.textColor }}>{s.content.title}</h2></Reveal>
      <Reveal delay={0.1}><p className="font-sans text-sm text-center mb-6" style={{ color: t.mutedColor }}>{s.content.description} <span style={{ color: t.textColor }}>{s.content.deadline}</span></p></Reveal>
      <Reveal delay={0.2}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-sans mb-1.5 tracking-wide" style={{ color: t.mutedColor }}>NUME COMPLET *</label>
            <input type="text" aria-label="Nume complet" autoComplete="name" value={fullName} onChange={e => setFullName(e.target.value)} required maxLength={100}
              className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none" style={inputStyle} placeholder="Numele tău" />
          </div>
          <div>
            <label className="block text-xs font-sans mb-1.5 tracking-wide" style={{ color: t.mutedColor }}>PARTICIPARE *</label>
            <div className="flex gap-3">
              {(["yes", "no"] as const).map(v => (
                <button key={v} type="button" onClick={() => setAttendance(v)} aria-pressed={attendance === v}
                  className="flex-1 py-3 rounded-xl border text-sm tracking-wide transition-colors"
                  style={attendance === v ? { backgroundColor: t.primaryColor, color: t.cardColor, borderColor: t.primaryColor } : { borderColor: t.accentColor, color: t.mutedColor }}>
                  {v === "yes" ? "Vin ✓" : "Nu pot ajunge"}
                </button>
              ))}
            </div>
          </div>
          {attendance === "yes" && (
            <>
              <div className="flex gap-4">
                {[{ label: "ADULȚI", val: adults, set: (v: number) => { setAdults(v); updateGuestNames(v, children); }, min: 1 },
                  { label: "COPII", val: children, set: (v: number) => { setChildren(v); updateGuestNames(adults, v); }, min: 0 }].map(f => (
                  <div key={f.label} className="flex-1">
                    <label className="block text-xs font-sans mb-1.5 tracking-wide" style={{ color: t.mutedColor }}>{f.label}</label>
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label={"Scade numărul de " + f.label.toLowerCase()} onClick={() => f.set(Math.max(f.min, f.val - 1))} className="w-9 h-9 rounded-lg border flex items-center justify-center" style={{ borderColor: t.accentColor, color: t.mutedColor }}>−</button>
                      <span className="w-8 text-center text-sm" style={{ color: t.textColor }}>{f.val}</span>
                      <button type="button" aria-label={"Crește numărul de " + f.label.toLowerCase()} onClick={() => f.set(Math.min(10, f.val + 1))} className="w-9 h-9 rounded-lg border flex items-center justify-center" style={{ borderColor: t.accentColor, color: t.mutedColor }}>+</button>
                    </div>
                  </div>
                ))}
              </div>
              {(adults > 1 || children > 0) && (
                <div className="space-y-2">
                  <label className="block text-xs font-sans mb-1 tracking-wide" style={{ color: t.mutedColor }}>NUMELE INVITAȚILOR</label>
                  {guestNames.map((g, i) => (
                    <input key={i} type="text" aria-label={"Numele invitatului " + (i + 1)} value={g.name}
                      onChange={e => setGuestNames(prev => prev.map((gg, ii) => ii === i ? { ...gg, name: e.target.value } : gg))}
                      placeholder={g.type === "adult" ? `Adult ${i + 1}` : `Copil`}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none" style={inputStyle} maxLength={100} />
                  ))}
                </div>
              )}
            </>
          )}
          <div>
            <label className="block text-xs font-sans mb-1.5 tracking-wide" style={{ color: t.mutedColor }}>TELEFON *</label>
            <input type="tel" aria-label="Telefon" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} required maxLength={15}
              className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none" style={inputStyle} placeholder="07xx xxx xxx" />
          </div>
          <div>
            <label className="block text-xs font-sans mb-1.5 tracking-wide" style={{ color: t.mutedColor }}>MESAJ (opțional)</label>
            <textarea aria-label="Mesaj (opțional)" value={message} onChange={e => setMessage(e.target.value)} rows={3} maxLength={500}
              className="w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none" style={inputStyle} />
          </div>
          <button type="submit" disabled={submitting}
            className="w-full py-3.5 rounded-xl text-sm tracking-[0.15em] hover:opacity-90 transition-opacity disabled:opacity-60"
            style={{ backgroundColor: t.primaryColor, color: t.cardColor }}>
            {submitting ? "Se trimite…" : "TRIMITE CONFIRMAREA"}
          </button>
        </form>
      </Reveal>
    </section>
  );
};

const FooterSection = ({ s, c, t }: SectionProps & { c: InvitationContent }) => (
  <section className="py-12 px-6 text-center">
    <Reveal><p className="font-script text-4xl mb-3" style={{ color: t.primaryColor }}>{s.content.topText}</p></Reveal>
    <Reveal delay={0.1}><p className="font-sans text-sm mb-2" style={{ color: t.mutedColor }}>{s.content.message}</p></Reveal>
    <Reveal delay={0.2}><h2 className="font-serif text-3xl tracking-wide" style={{ color: t.textColor }}>{c.groomName} & {c.brideName}</h2></Reveal>
  </section>
);

export default PublicInvitation;
