import { siteContent } from "@/config/siteContent";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const Gallery = () => {
  const { gallery } = siteContent;
  const [currentIdx, setCurrentIdx] = useState(0);

  return (
    <section className="py-8 px-6">
      <ScrollReveal>
        <h2 className="font-serif text-2xl text-center tracking-[0.15em] text-card-foreground mb-6">
          {gallery.title}
        </h2>
      </ScrollReveal>

      {/* Mobile carousel */}
      <div className="md:hidden">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-xl aspect-square">
            <img
              src={gallery.photos[currentIdx]}
              alt={`Foto ${currentIdx + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex justify-center gap-1.5 mt-4">
            {gallery.photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentIdx ? "bg-sage" : "bg-accent"
                }`}
                aria-label={`Foto ${i + 1}`}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Desktop grid */}
      <div className="hidden md:grid grid-cols-3 gap-3">
        {gallery.photos.map((photo, i) => (
          <ScrollReveal key={i} delay={i * 0.05}>
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={photo}
                alt={`Foto ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
