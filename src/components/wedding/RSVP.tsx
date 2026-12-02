import { useState, FormEvent } from "react";
import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";
import { toast } from "sonner";

interface GuestName {
  type: "adult" | "child";
  name: string;
}

const RSVP = () => {
  const { rsvp } = siteContent;
  const [fullName, setFullName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no" | "">("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [guestNames, setGuestNames] = useState<GuestName[]>([]);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const updateGuestNames = (newAdults: number, newChildren: number) => {
    const names: GuestName[] = [];
    for (let i = 0; i < newAdults; i++) {
      names.push({ type: "adult", name: guestNames[i]?.type === "adult" ? guestNames[i].name : "" });
    }
    for (let i = 0; i < newChildren; i++) {
      const existingChild = guestNames.filter((g) => g.type === "child")[i];
      names.push({ type: "child", name: existingChild?.name || "" });
    }
    setGuestNames(names);
  };

  const handleAdultsChange = (val: number) => {
    const v = Math.max(1, Math.min(10, val));
    setAdults(v);
    updateGuestNames(v, children);
  };

  const handleChildrenChange = (val: number) => {
    const v = Math.max(0, Math.min(10, val));
    setChildren(v);
    updateGuestNames(adults, v);
  };

  const setGuestName = (index: number, name: string) => {
    setGuestNames(prev => prev.map((g, i) => (i === index ? { ...g, name } : g)));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !attendance || !phone.trim()) {
      toast.error("Completează toate câmpurile obligatorii.");
      return;
    }
    if (!/^[\d\s+()-]{7,15}$/.test(phone.trim())) {
      toast.error("Numărul de telefon nu este valid.");
      return;
    }

    setSubmitting(true);

    // Store locally for now (connect Lovable Cloud for persistence)
    const data = { fullName, attendance, adults, children, guestNames, phone, message, timestamp: new Date().toISOString() };
    const existing = JSON.parse(localStorage.getItem("wedding_rsvp") || "[]");
    existing.push(data);
    localStorage.setItem("wedding_rsvp", JSON.stringify(existing));

    await new Promise(r => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Mulțumim! Am primit răspunsul tău.");
  };

  if (submitted) {
    return (
      <section className="py-10 px-6">
        <ScrollReveal>
          <div className="text-center py-12">
            <p className="font-script text-3xl text-sage mb-3">Mulțumim!</p>
            <p className="font-sans text-sm text-muted-foreground">Am primit răspunsul tău. Abia așteptăm!</p>
          </div>
        </ScrollReveal>
      </section>
    );
  }

  return (
    <section className="py-8 px-6">
      <ScrollReveal>
        <h2 className="font-serif text-2xl text-center tracking-[0.15em] text-card-foreground mb-2">
          {rsvp.title}
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p className="font-sans text-sm text-muted-foreground text-center mb-6">
          {rsvp.description} <span className="font-medium text-card-foreground">{rsvp.deadline}</span>
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nume */}
          <div>
            <label className="block text-xs font-sans text-muted-foreground mb-1.5 tracking-wide">
              NUME COMPLET *
            </label>
            <input
              type="text"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-card-foreground font-sans text-sm focus:outline-none focus:ring-1 focus:ring-sage"
              placeholder="Numele tău"
              required
              maxLength={100}
            />
          </div>

          {/* Participare */}
          <div>
            <label className="block text-xs font-sans text-muted-foreground mb-1.5 tracking-wide">
              PARTICIPARE *
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setAttendance("yes")}
                className={`flex-1 py-3 rounded-xl border text-sm font-sans tracking-wide transition-colors ${
                  attendance === "yes"
                    ? "bg-sage text-primary-foreground border-sage"
                    : "border-border text-muted-foreground hover:border-sage/50"
                }`}
              >
                Vin ✓
              </button>
              <button
                type="button"
                onClick={() => setAttendance("no")}
                className={`flex-1 py-3 rounded-xl border text-sm font-sans tracking-wide transition-colors ${
                  attendance === "no"
                    ? "bg-sage text-primary-foreground border-sage"
                    : "border-border text-muted-foreground hover:border-sage/50"
                }`}
              >
                Nu pot ajunge
              </button>
            </div>
          </div>

          {/* Număr persoane */}
          {attendance === "yes" && (
            <>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-sans text-muted-foreground mb-1.5 tracking-wide">
                    ADULȚI
                  </label>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => handleAdultsChange(adults - 1)} className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:border-sage/50">−</button>
                    <span className="w-8 text-center font-sans text-sm text-card-foreground">{adults}</span>
                    <button type="button" onClick={() => handleAdultsChange(adults + 1)} className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:border-sage/50">+</button>
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-sans text-muted-foreground mb-1.5 tracking-wide">
                    COPII
                  </label>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => handleChildrenChange(children - 1)} className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:border-sage/50">−</button>
                    <span className="w-8 text-center font-sans text-sm text-card-foreground">{children}</span>
                    <button type="button" onClick={() => handleChildrenChange(children + 1)} className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:border-sage/50">+</button>
                  </div>
                </div>
              </div>

              {/* Guest names */}
              {(adults > 1 || children > 0) && (
                <div className="space-y-2">
                  <label className="block text-xs font-sans text-muted-foreground mb-1 tracking-wide">
                    NUMELE INVITAȚILOR
                  </label>
                  {guestNames.map((guest, i) => (
                    <input
                      key={i}
                      type="text"
                      value={guest.name}
                      onChange={e => setGuestName(i, e.target.value)}
                      placeholder={guest.type === "adult" ? `Adult ${i + 1}` : `Copil ${i + 1 - adults}`}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-card text-card-foreground font-sans text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                      maxLength={100}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* Telefon */}
          <div>
            <label className="block text-xs font-sans text-muted-foreground mb-1.5 tracking-wide">
              TELEFON *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-card-foreground font-sans text-sm focus:outline-none focus:ring-1 focus:ring-sage"
              placeholder="07xx xxx xxx"
              required
              maxLength={15}
            />
          </div>

          {/* Mesaj */}
          <div>
            <label className="block text-xs font-sans text-muted-foreground mb-1.5 tracking-wide">
              MESAJ (opțional)
            </label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-border bg-card text-card-foreground font-sans text-sm resize-none focus:outline-none focus:ring-1 focus:ring-sage"
              placeholder="Orice ne-ai vrea spune…"
              maxLength={500}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-sage text-primary-foreground font-sans text-sm tracking-[0.15em] hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {submitting ? "Se trimite…" : "TRIMITE CONFIRMAREA"}
          </button>
        </form>
      </ScrollReveal>
    </section>
  );
};

export default RSVP;
