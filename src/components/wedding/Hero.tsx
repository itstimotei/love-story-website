import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";
import DecorativeBranch from "./DecorativeBranch";

const Hero = () => {
  const { hero, groomName, brideName, weddingDateDisplay } = siteContent;

  return (
    <section className="flex flex-col items-center pt-10 pb-6 px-6 relative">
      <DecorativeBranch className="absolute top-2 left-2 opacity-60" />
      <DecorativeBranch className="absolute top-2 right-2 opacity-60" flip />

      <ScrollReveal>
        <p className="text-xs tracking-[0.35em] text-muted-foreground font-sans uppercase mb-6">
          {hero.subtitle}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="w-full max-w-[320px] aspect-[3/4] rounded-xl overflow-hidden mb-6 shadow-sm">
          <img
            src={hero.couplePhoto}
            alt={`${groomName} & ${brideName}`}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <p className="text-sm tracking-[0.2em] text-muted-foreground font-sans mb-3">
          {weddingDateDisplay}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <h1 className="font-serif text-4xl md:text-5xl font-light tracking-wide text-card-foreground mb-4">
          {groomName}{" "}
          <span className="font-script text-3xl md:text-4xl text-sage">&</span>{" "}
          {brideName}
        </h1>
      </ScrollReveal>

      <ScrollReveal delay={0.4}>
        <p className="font-script text-xl md:text-2xl text-sage-light text-center leading-relaxed max-w-[300px]">
          {hero.quote}
        </p>
      </ScrollReveal>
    </section>
  );
};

export default Hero;
