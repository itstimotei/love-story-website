import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Palette, Layout, Users, Smartphone, Download, Check } from "lucide-react";

const features = [
  { icon: Layout, title: "Editor Drag & Drop", description: "Construiește invitații de la zero cu un studio vizual complet — text, imagini, butoane, forme." },
  { icon: Palette, title: "Personalizare Totală", description: "Fonturi, culori, spacing, animații — controlezi fiecare pixel al invitației tale." },
  { icon: Smartphone, title: "Preview Mobile & Desktop", description: "Vezi exact cum arată invitația pe orice dispozitiv, în timp real." },
  { icon: Users, title: "Sistem RSVP Integrat", description: "Colectează confirmări, gestionează invitații și exportă datele în CSV." },
  { icon: Sparkles, title: "Template-uri Gratuite", description: "Pornește de la un template profesional sau creează-ți propriul design unic." },
  { icon: Download, title: "Export & Share", description: "Link public unic pentru fiecare invitație, gata de trimis pe WhatsApp sau social media." },
];

const pricingPlans = [
  { name: "Free", price: "0", period: "pentru totdeauna", features: ["1 invitație", "Template-uri gratuite", "RSVP basic", "Link public"], highlighted: false },
  { name: "Pro", price: "49", period: "per invitație", features: ["Invitații nelimitate", "Studio avansat", "Export CSV", "Domeniu custom", "Fără watermark", "Suport prioritar"], highlighted: true },
  { name: "Business", price: "149", period: "per lună", features: ["Tot din Pro", "White label", "API access", "Multiple conturi", "Analytics avansat"], highlighted: false },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const } }),
};

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="font-serif text-xl text-foreground tracking-wide">
            Wedding<span className="text-primary">Studio</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Funcționalități</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Prețuri</a>
            <a href="#templates" className="hover:text-foreground transition-colors">Template-uri</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Login
            </Link>
            <Link
              to="/auth"
              className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-sans rounded-xl hover:opacity-90 transition-opacity"
            >
              Începe Gratuit
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-sans tracking-wide mb-6">
              <Sparkles size={14} /> Cel mai avansat builder de invitații
            </span>
          </motion.div>

          <motion.h1
            className="font-serif text-5xl md:text-7xl text-foreground leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Invitații digitale care
            <br />
            <span className="text-primary">impresionează</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-sans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Creează invitații de nuntă unice cu editorul nostru vizual — drag & drop, sute de elemente,
            preview live pe mobil și desktop.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/auth"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-sans rounded-2xl text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
            >
              Creează Invitația <ArrowRight size={18} />
            </Link>
            <Link
              to="/admin/templates"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-border text-foreground font-sans rounded-2xl text-base hover:bg-muted/50 transition-colors"
            >
              Vezi Template-uri
            </Link>
          </motion.div>
        </div>

        {/* Hero visual */}
        <motion.div
          className="max-w-5xl mx-auto mt-16 rounded-3xl overflow-hidden border border-border shadow-2xl shadow-foreground/5 bg-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 via-background to-accent/30 flex items-center justify-center p-8">
            <div className="flex gap-4 w-full max-w-3xl">
              {/* Mini sidebar */}
              <div className="w-48 bg-card rounded-2xl border border-border p-3 space-y-2 hidden md:block">
                {["Text", "Image", "Button", "Shape", "Gallery"].map((el) => (
                  <div key={el} className="px-3 py-2 bg-muted/50 rounded-lg text-xs text-muted-foreground font-sans">{el}</div>
                ))}
              </div>
              {/* Mini canvas */}
              <div className="flex-1 bg-card rounded-2xl border border-border p-6 flex flex-col items-center justify-center gap-3">
                <div className="w-32 h-32 rounded-full bg-accent/50" />
                <div className="font-serif text-2xl text-foreground">Denis & Naomi</div>
                <div className="text-xs text-muted-foreground tracking-[0.3em]">SAVE THE DATE</div>
                <div className="font-script text-lg text-primary">5 Iulie 2026</div>
              </div>
              {/* Mini properties */}
              <div className="w-48 bg-card rounded-2xl border border-border p-3 space-y-3 hidden lg:block">
                <div className="text-xs font-sans text-muted-foreground">Properties</div>
                <div className="space-y-2">
                  {["Font Size", "Color", "Alignment", "Spacing"].map((prop) => (
                    <div key={prop} className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{prop}</span>
                      <div className="w-16 h-5 bg-muted/50 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Tot ce ai nevoie</h2>
            <p className="text-muted-foreground font-sans max-w-xl mx-auto">
              Un studio complet pentru invitații digitale — de la design la gestionarea invitaților.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-border bg-background hover:border-primary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Prețuri simple</h2>
            <p className="text-muted-foreground font-sans">Fără costuri ascunse. Începe gratuit.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                    ? "border-primary bg-primary/5 shadow-lg shadow-primary/10 scale-105"
                    : "border-border bg-card"
                }`}
              >
                <h3 className="font-serif text-xl text-foreground mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-serif text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground font-sans">RON</span>
                </div>
                <p className="text-xs text-muted-foreground font-sans mb-6">{plan.period}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground font-sans">
                      <Check size={16} className="text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/auth"
                  className={`block text-center py-3 rounded-xl text-sm font-sans transition-opacity ${
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {plan.highlighted ? "Alege Pro" : "Începe"}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-primary/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Gata să creezi invitația perfectă?</h2>
          <p className="text-muted-foreground font-sans mb-8 max-w-xl mx-auto">
            Alătură-te sutelor de cupluri care au ales să impresioneze cu o invitație digitală unică.
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-sans rounded-2xl text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
          >
            Începe Gratuit <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-foreground">Wedding<span className="text-primary">Studio</span></p>
          <p className="text-xs text-muted-foreground font-sans">© 2026 WeddingStudio. Toate drepturile rezervate.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
