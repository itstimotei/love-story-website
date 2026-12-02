import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";
import DecorativeBranch from "./DecorativeBranch";

const Footer = () => {
  const { footer, groomName, brideName } = siteContent;

  return (
    <section className="py-12 px-6 text-center relative">
      <DecorativeBranch className="absolute bottom-2 left-4 rotate-180 opacity-40" />
      <DecorativeBranch className="absolute bottom-2 right-4 rotate-180 opacity-40" flip />

      <ScrollReveal>
        <p className="font-script text-4xl text-sage mb-3">{footer.topText}</p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="font-sans text-sm text-muted-foreground mb-2">
          {footer.message}
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <h2 className="font-serif text-3xl tracking-wide text-card-foreground">
          {groomName} & {brideName}
        </h2>
      </ScrollReveal>
    </section>
  );
};

export default Footer;
