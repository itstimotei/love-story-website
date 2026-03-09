import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";

const InvitationMessage = () => {
  const { invitation } = siteContent;

  return (
    <section className="py-8 px-6">
      <ScrollReveal>
        <h2 className="font-serif text-2xl text-center tracking-[0.15em] text-card-foreground mb-5">
          {invitation.title}
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p className="font-sans text-sm leading-relaxed text-muted-foreground text-center mb-6">
          {invitation.message}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="w-full aspect-[16/10] rounded-xl overflow-hidden">
          <img
            src={invitation.atmospherePhoto}
            alt="Atmosferă"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </ScrollReveal>
    </section>
  );
};

export default InvitationMessage;
