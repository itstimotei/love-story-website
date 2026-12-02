import { MapPin, Clock, Navigation } from "lucide-react";
import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";

interface LocationCardProps {
  name: string;
  address: string;
  time: string;
  photo: string;
  mapsLink: string;
  wazeLink: string;
  label: string;
}

const LocationCard = ({ name, address, time, photo, mapsLink, wazeLink, label }: LocationCardProps) => (
  <div className="mb-6">
    <p className="text-xs tracking-[0.2em] text-sage font-sans uppercase mb-2">
      {label}
    </p>
    <div className="rounded-xl overflow-hidden mb-3 aspect-[16/10]">
      <img src={photo} alt={name} className="w-full h-full object-cover" loading="lazy" />
    </div>
    <h3 className="font-serif text-xl text-card-foreground mb-1">{name}</h3>
    <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-sans mb-1">
      <MapPin size={12} /> {address}
    </div>
    <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-sans mb-4">
      <Clock size={12} /> {time}
    </div>
    <div className="flex flex-col gap-2">
      <a
        href={mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-sage text-primary-foreground font-sans text-sm tracking-wide hover:opacity-90 transition-opacity"
      >
        <MapPin size={16} /> VEZI PE HARTĂ
      </a>
      <a
        href={wazeLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-sage text-sage font-sans text-sm tracking-wide hover:bg-sage/5 transition-colors"
      >
        <Navigation size={16} /> Deschide în Waze
      </a>
    </div>
  </div>
);

const Locations = () => {
  const { locations } = siteContent;

  return (
    <section className="py-8 px-6">
      <ScrollReveal>
        <h2 className="font-serif text-2xl text-center tracking-[0.15em] text-card-foreground mb-6">
          {locations.title}
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <LocationCard {...locations.church} label="Ceremonie" />
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <LocationCard {...locations.restaurant} label="Recepție" />
      </ScrollReveal>
    </section>
  );
};

export default Locations;
