import { InvitationTheme } from "@/types/invitation";

interface ThemeEditorProps {
  theme: InvitationTheme;
  onChange: (theme: InvitationTheme) => void;
}

const ColorField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <div className="flex items-center gap-3">
    <input type="color" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="w-8 h-8 rounded-lg border border-border cursor-pointer" />
    <div className="flex-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-xs font-mono text-card-foreground">{value}</p>
    </div>
  </div>
);

const ThemeEditor = ({ theme, onChange }: ThemeEditorProps) => {
  const update = (key: keyof InvitationTheme, value: string) => {
    onChange({ ...theme, [key]: value });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-sans text-muted-foreground tracking-wide uppercase">Culori</h3>
      <ColorField label="Culoare primară" value={theme.primaryColor} onChange={(v) => update("primaryColor", v)} />
      <ColorField label="Fundal" value={theme.backgroundColor} onChange={(v) => update("backgroundColor", v)} />
      <ColorField label="Card" value={theme.cardColor} onChange={(v) => update("cardColor", v)} />
      <ColorField label="Text" value={theme.textColor} onChange={(v) => update("textColor", v)} />
      <ColorField label="Text secundar" value={theme.mutedColor} onChange={(v) => update("mutedColor", v)} />
      <ColorField label="Accent" value={theme.accentColor} onChange={(v) => update("accentColor", v)} />

      <div className="pt-2 border-t border-border">
        <h3 className="text-xs font-sans text-muted-foreground tracking-wide uppercase mb-3">
          Fonturi
        </h3>
        {(["fontSerif", "fontSans", "fontScript"] as const).map((key) => (
          <div key={key} className="mb-3">
            <label htmlFor={key} className="block text-xs text-muted-foreground mb-1">
              {key === "fontSerif" ? "Titluri (Serif)" : key === "fontSans" ? "Body (Sans)" : "Cursiv (Script)"}
            </label>
            <input
              id={key}
              value={theme[key]}
              onChange={(e) => update(key, e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-sage"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemeEditor;
