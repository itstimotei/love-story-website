import { Wine, Church, UtensilsCrossed, Cake, PartyPopper } from "lucide-react";
import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";

const iconMap = {
  wine: Wine,
  church: Church,
  restaurant: UtensilsCrossed,
  cake: Cake,
  party: PartyPopper,
};

const Timeline = () => {
  const { timeline } = siteContent;

  return (
    <section className="py-8 px-6">
      <ScrollReveal>
        <h2 className="font-serif text-2xl text-center tracking-[0.15em] text-card-foreground mb-8">
          {timeline.title}
        </h2>
      </ScrollReveal>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[22px] top-2 bottom-2 w-px bg-accent" />

        <div className="flex flex-col gap-6">
          {timeline.events.map((event, i) => {
            const Icon = iconMap[event.icon];
            return (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4 relative">
                  {/* Icon circle */}
                  <div className="relative z-10 w-11 h-11 rounded-full bg-card border border-accent flex items-center justify-center shrink-0 shadow-sm">
                    <Icon size={18} className="text-sage" />
                  </div>

                  {/* Content */}
                  <div className="pt-1.5">
                    <span className="text-xs tracking-[0.2em] text-sage font-sans font-medium">
                      {event.time}
                    </span>
                    <h3 className="font-serif text-lg text-card-foreground leading-tight">
                      {event.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-sans">
                      {event.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
