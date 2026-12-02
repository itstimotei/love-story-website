import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Palette, Layout, Users, Smartphone, Download, Check, Zap, Layers, Shield, Globe, Star, ChevronRight } from "lucide-react";

const features = [
  { icon: Layout, title: "Editor Drag & Drop", description: "Construiește invitații de la zero cu un studio vizual complet — text, imagini, butoane, forme." },
  { icon: Palette, title: "Personalizare Totală", description: "Fonturi, culori, spacing, animații — controlezi fiecare pixel al invitației tale." },
  { icon: Smartphone, title: "Preview Mobile & Desktop", description: "Vezi exact cum arată invitația pe orice dispozitiv, în timp real." },
  { icon: Users, title: "Sistem RSVP Integrat", description: "Colectează confirmări, gestionează invitații și exportă datele în CSV sau Google Sheets." },
  { icon: Sparkles, title: "Template-uri Gratuite", description: "Pornește de la un template profesional sau creează-ți propriul design unic." },
  { icon: Download, title: "Export & Share", description: "Link public unic pentru fiecare invitație, gata de trimis pe WhatsApp sau social media." },
  { icon: Shield, title: "Securitate & Backup", description: "Datele tale sunt în siguranță. Backup automat și protecție completă." },
  { icon: Globe, title: "Domeniu Personalizat", description: "Conectează propriul tău domeniu pentru un look profesional complet." },
];

const pricingPlans = [
  { name: "Free", price: "0", period: "pentru totdeauna", features: ["1 invitație activă", "Template-uri gratuite", "RSVP basic (50 răspunsuri)", "Link public", "Watermark WeddingStudio"], highlighted: false, cta: "Începe Gratuit" },
  { name: "Pro", price: "49", period: "per invitație", features: ["Invitații nelimitate", "Studio avansat complet", "RSVP nelimitat + Google Sheets", "Export CSV", "Fără watermark", "Suport prioritar", "Domeniu custom"], highlighted: true, cta: "Alege Pro" },
  { name: "Business", price: "149", period: "per lună", features: ["Tot din Pro", "White label complet", "API access", "Multiple conturi admin", "Analytics avansat", "Integrări custom", "SLA garantat"], highlighted: false, cta: "Contactează-ne" },
];

const stats = [
  { value: "2,500+", label: "Invitații Create" },
  { value: "98%", label: "Satisfacție Clienți" },
  { value: "50k+", label: "RSVP-uri Colectate" },
  { value: "4.9★", label: "Rating Mediu" },
];

const testimonials = [
  { name: "Maria & Andrei", text: "Am creat invitația perfectă în mai puțin de o oră. Invitații au fost impresionați!", avatar: "MA" },
  { name: "Elena & Cristian", text: "Sistemul RSVP cu Google Sheets ne-a salvat enorm de mult timp cu organizarea.", avatar: "EC" },
  { name: "Ioana & Dan", text: "Template-urile sunt superbe. Am personalizat totul exact cum ne-am dorit.", avatar: "ID" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const } }),
};

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="font-bold text-lg text-foreground tracking-wide">
            Wedding<span className="text-primary">Studio</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Funcționalități</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Prețuri</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Recenzii</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Login
            </Link>
            <Link
              to="/auth"
              className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
            >
              Începe Gratuit
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium tracking-wide mb-6">
              <Zap size={14} /> Cel mai avansat builder de invitații
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold text-foreground leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Invitații digitale care
            <br />
            <span className="text-primary">impresionează</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Creează invitații de nuntă unice cu editorul nostru vizual — drag & drop, sute de elemente,
            preview live pe mobil și desktop. RSVP integrat cu Google Sheets.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/auth"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-2xl text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              Creează Invitația <ArrowRight size={18} />
            </Link>
            <Link
              to="/admin/templates"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground rounded-2xl text-base hover:bg-accent transition-colors"
            >
              <Layers size={18} /> Vezi Template-uri
            </Link>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          className="max-w-4xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Tot ce ai nevoie</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Un studio complet pentru invitații digitale — de la design la
              gestionarea invitaților.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Cum funcționează</h2>
            <p className="text-muted-foreground">3 pași simpli pentru invitația perfectă</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Alege sau Creează", desc: "Pornește de la un template sau deschide Studio-ul și creează de la zero." },
              { step: "02", title: "Personalizează", desc: "Drag & drop, schimbă culori, fonturi, adaugă imagini și formulare RSVP." },
              { step: "03", title: "Trimite & Colectează", desc: "Generează link-ul public, trimite-l invitaților și urmărește confirmările." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 text-primary font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ce spun cuplurile</h2>
            <p className="text-muted-foreground">Mii de cupluri fericite au ales WeddingStudio</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-border bg-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-foreground text-sm">{t.name}</div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-primary text-primary" />)}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Prețuri simple</h2>
            <p className="text-muted-foreground">Fără costuri ascunse. Începe gratuit.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`p-8 rounded-2xl border ${
                  plan.highlighted
                    ? "border-primary bg-primary/5 shadow-xl shadow-primary/10 scale-[1.03]"
                    : "border-border bg-card"
                }`}
              >
                <h3 className="font-bold text-xl text-foreground mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">RON</span>
                </div>
                <p className="text-xs text-muted-foreground mb-6">{plan.period}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <Check size={16} className="text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/auth"
                  className={`block text-center py-3 rounded-xl text-sm font-medium transition-all ${
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20"
                      : "bg-secondary text-foreground hover:bg-accent"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center bg-card border border-border rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative">Gata să creezi invitația perfectă?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto relative">
            Alătură-te sutelor de cupluri care au ales să impresioneze cu o invitație digitală unică.
          </p>
          <Link
            to="/auth"
            className="relative inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-2xl text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            Începe Gratuit <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-bold text-foreground">Wedding<span className="text-primary">Studio</span></p>
          <p className="text-xs text-muted-foreground">© 2026 WeddingStudio. Toate drepturile rezervate.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
