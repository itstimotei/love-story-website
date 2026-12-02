import { InvitationSection, SectionContent, SECTION_LABELS } from "@/types/invitation";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";

interface SectionEditorProps {
  section: InvitationSection;
  onUpdate: (updates: Partial<InvitationSection>) => void;
}

const SectionEditor = ({ section, onUpdate }: SectionEditorProps) => {
  const updateContent = <Key extends keyof SectionContent,>(key: Key, value: SectionContent[Key]) => {
    onUpdate({ content: { ...section.content, [key]: value } });
  };

  return (
    <div className="max-w-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-serif text-xl text-card-foreground">
          {SECTION_LABELS[section.type]}
        </h3>
        <button
          onClick={() => onUpdate({ enabled: !section.enabled })}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans border transition-colors ${
            section.enabled ? "border-sage text-sage" : "border-border text-muted-foreground"
          }`}
        >
          {section.enabled ? <Eye size={12} /> : <EyeOff size={12} />}
          {section.enabled ? "Activă" : "Dezactivată"}
        </button>
      </div>

      <div className="space-y-4">
        {/* Hero */}
        {section.type === "hero" && (
          <>
            <Field label="Subtitlu" value={section.content.subtitle} onChange={(v) => updateContent("subtitle", v)} />
            <Field label="URL foto cuplu" value={section.content.couplePhoto} onChange={(v) => updateContent("couplePhoto", v)} />
            <TextAreaField label="Citat" value={section.content.quote} onChange={(v) => updateContent("quote", v)} />
          </>
        )}

        {/* Gallery */}
        {section.type === "gallery" && (
          <>
            <Field label="Titlu" value={section.content.title} onChange={(v) => updateContent("title", v)} />
            <div>
              <label className="block text-xs text-muted-foreground mb-2">Fotografii (URL-uri)</label>
              {(section.content.photos ?? []).map((photo: string, i: number) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input
                    value={photo}
                    onChange={(e) => {
                      const photos = [...(section.content.photos ?? [])];
                      photos[i] = e.target.value;
                      updateContent("photos", photos);
                    }}
                    className="min-w-0 flex-1 px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                    aria-label={`Foto ${i + 1}`} placeholder={`Foto ${i + 1}`}
                  />
                  <button
                    onClick={() => {
                      const photos = (section.content.photos ?? []).filter((_, idx) => idx !== i);
                      updateContent("photos", photos);
                    }}
                    aria-label={`Șterge foto ${i + 1}`}
                    className="p-2 rounded-lg text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => updateContent("photos", [...(section.content.photos ?? []), "/placeholder.svg"])}
                className="flex items-center gap-1 text-xs text-sage hover:underline"
              >
                <Plus size={12} /> Adaugă foto
              </button>
            </div>
          </>
        )}

        {/* Message */}
        {section.type === "message" && (
          <>
            <Field label="Titlu" value={section.content.title} onChange={(v) => updateContent("title", v)} />
            <TextAreaField label="Mesaj" value={section.content.message} onChange={(v) => updateContent("message", v)} />
            <Field label="URL foto atmosferă" value={section.content.atmospherePhoto} onChange={(v) => updateContent("atmospherePhoto", v)} />
          </>
        )}

        {/* Timeline */}
        {section.type === "timeline" && (
          <>
            <Field label="Titlu" value={section.content.title} onChange={(v) => updateContent("title", v)} />
            <div>
              <label className="block text-xs text-muted-foreground mb-2">Evenimente</label>
              {(section.content.events ?? []).map((event, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-3 mb-2 space-y-2">
                  <div className="flex gap-2">
                    <input
                      value={event.time}
                      onChange={(e) => {
                        const events = [...(section.content.events ?? [])];
                        events[i] = { ...events[i], time: e.target.value };
                        updateContent("events", events);
                      }}
                      aria-label="Ora" placeholder="Ora"
                      className="w-20 px-2 py-1.5 rounded border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                    />
                    <input
                      value={event.title}
                      onChange={(e) => {
                        const events = [...(section.content.events ?? [])];
                        events[i] = { ...events[i], title: e.target.value };
                        updateContent("events", events);
                      }}
                      aria-label="Titlul evenimentului" placeholder="Titlu"
                      className="min-w-0 flex-1 px-2 py-1.5 rounded border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                    />
                    <button
                      onClick={() => {
                        const events = (section.content.events ?? []).filter((_, idx) => idx !== i);
                        updateContent("events", events);
                      }}
                      aria-label="Șterge evenimentul" className="p-1 text-destructive"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <input
                    value={event.description}
                    onChange={(e) => {
                      const events = [...(section.content.events ?? [])];
                      events[i] = { ...events[i], description: e.target.value };
                      updateContent("events", events);
                    }}
                    aria-label="Descrierea evenimentului" placeholder="Descriere"
                    className="w-full px-2 py-1.5 rounded border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                  <select
                    aria-label="Simbolul evenimentului" value={event.icon}
                    onChange={(e) => {
                      const events = [...(section.content.events ?? [])];
                      events[i] = { ...events[i], icon: e.target.value };
                      updateContent("events", events);
                    }}
                    className="w-full px-2 py-1.5 rounded border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
                  >
                    <option value="wine">Pahar</option>
                    <option value="church">Biserică</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="cake">Tort</option>
                    <option value="party">Petrecere</option>
                  </select>
                </div>
              ))}
              <button
                onClick={() => updateContent("events", [...(section.content.events ?? []), { time: "", title: "", description: "", icon: "wine" }])}
                className="flex items-center gap-1 text-xs text-sage hover:underline"
              >
                <Plus size={12} /> Adaugă eveniment
              </button>
            </div>
          </>
        )}

        {/* Dress Code */}
        {section.type === "dressCode" && (
          <>
            <Field label="Titlu" value={section.content.title} onChange={(v) => updateContent("title", v)} />
            <TextAreaField label="Descriere" value={section.content.description} onChange={(v) => updateContent("description", v)} />
            <div>
              <label className="block text-xs text-muted-foreground mb-2">Culori paletă</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {(section.content.swatches ?? []).map((color: string, i: number) => (
                  <div key={i} className="flex items-center gap-1">
                    <input
                      type="color" aria-label={`Culoare ${i + 1}`}
                      value={color}
                      onChange={(e) => {
                        const swatches = [...(section.content.swatches ?? [])];
                        swatches[i] = e.target.value;
                        updateContent("swatches", swatches);
                      }}
                      className="w-8 h-8 rounded cursor-pointer border border-border"
                    />
                    <button
                      onClick={() => updateContent("swatches", (section.content.swatches ?? []).filter((_, idx) => idx !== i))}
                      aria-label="Șterge culoarea" className="text-destructive"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => updateContent("swatches", [...(section.content.swatches ?? []), "#cccccc"])}
                className="flex items-center gap-1 text-xs text-sage hover:underline"
              >
                <Plus size={12} /> Adaugă culoare
              </button>
            </div>
          </>
        )}

        {/* Locations */}
        {section.type === "locations" && (
          <>
            <Field label="Titlu secțiune" value={section.content.title} onChange={(v) => updateContent("title", v)} />
            {(["church", "restaurant"] as const).map((loc) => (
              <div key={loc} className="bg-card border border-border rounded-lg p-3 space-y-2">
                <p className="text-xs font-sans text-sage uppercase tracking-wide">{loc === "church" ? "Biserică" : "Restaurant"}</p>
                <Field label="Nume" value={section.content[loc]?.name || ""} onChange={(v) => updateContent(loc, { ...section.content[loc], name: v })} />
                <Field label="Adresă" value={section.content[loc]?.address || ""} onChange={(v) => updateContent(loc, { ...section.content[loc], address: v })} />
                <Field label="Ora" value={section.content[loc]?.time || ""} onChange={(v) => updateContent(loc, { ...section.content[loc], time: v })} />
                <Field label="URL foto" value={section.content[loc]?.photo || ""} onChange={(v) => updateContent(loc, { ...section.content[loc], photo: v })} />
                <Field label="Link Google Maps" value={section.content[loc]?.mapsLink || ""} onChange={(v) => updateContent(loc, { ...section.content[loc], mapsLink: v })} />
                <Field label="Link Waze" value={section.content[loc]?.wazeLink || ""} onChange={(v) => updateContent(loc, { ...section.content[loc], wazeLink: v })} />
              </div>
            ))}
          </>
        )}

        {/* RSVP */}
        {section.type === "rsvp" && (
          <>
            <Field label="Titlu" value={section.content.title} onChange={(v) => updateContent("title", v)} />
            <Field label="Deadline" value={section.content.deadline} onChange={(v) => updateContent("deadline", v)} />
            <Field label="Descriere" value={section.content.description} onChange={(v) => updateContent("description", v)} />
          </>
        )}

        {/* Footer */}
        {section.type === "footer" && (
          <>
            <Field label="Text cursiv" value={section.content.topText} onChange={(v) => updateContent("topText", v)} />
            <Field label="Mesaj" value={section.content.message} onChange={(v) => updateContent("message", v)} />
          </>
        )}
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <label className="block">
    <span className="block text-xs text-muted-foreground mb-1.5">{label}</span>
    <input
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
    />
  </label>
);

const TextAreaField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <label className="block">
    <span className="block text-xs text-muted-foreground mb-1.5">{label}</span>
    <textarea
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      className="w-full px-3 py-2 rounded-lg border border-border text-sm resize-none focus:outline-none focus:ring-1 focus:ring-sage"
    />
  </label>
);

export default SectionEditor;
