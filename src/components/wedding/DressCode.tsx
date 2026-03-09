import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";

const DressCode = () => {
  const { dressCode } = siteContent;

  return (
    <section className="py-8 px-6">
      <ScrollReveal>
        <h2 className="font-serif text-2xl text-center tracking-[0.15em] text-card-foreground mb-4">
          {dressCode.title}
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p className="font-sans text-sm text-muted-foreground text-center mb-6">
          {dressCode.description}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="flex justify-center gap-3">
          {dressCode.swatches.map((color, i) => (
            <div
              key={i}
              className="w-10 h-14 rounded-lg shadow-sm border border-border"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};

export default DressCode;
