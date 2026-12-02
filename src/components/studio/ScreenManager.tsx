import { StudioScreen } from "@/types/studio";
import { Plus, Trash2, Copy } from "lucide-react";

interface Props {
  screens: StudioScreen[];
  activeScreenId: string;
  onSelectScreen: (id: string) => void;
  onAddScreen: () => void;
  onDeleteScreen: (id: string) => void;
  onDuplicateScreen: (id: string) => void;
}

const ScreenManager = ({ screens, activeScreenId, onSelectScreen, onAddScreen, onDeleteScreen, onDuplicateScreen }: Props) => {
  const sorted = [...screens].sort((a, b) => a.order - b.order);

  return (
    <div className="border-t border-border bg-card px-3 py-2">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {sorted.map((screen) => (
          <div
            key={screen.id}
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans whitespace-nowrap cursor-pointer transition-colors shrink-0 ${
              screen.id === activeScreenId
                ? "bg-primary/10 text-primary border border-primary/30"
                : "bg-muted/30 text-muted-foreground hover:bg-muted/50 border border-transparent"
            }`}
          >
            <button type="button" aria-pressed={screen.id === activeScreenId}
              onClick={() => onSelectScreen(screen.id)} className="max-w-24 truncate py-1">{screen.name}</button>
            <div className="flex items-center gap-0.5 ml-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDuplicateScreen(screen.id);
                }}
                aria-label={`Duplică ${screen.name}`}
                className="p-1 hover:text-primary"
              >
                <Copy size={10} />
              </button>
              {screens.length > 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); onDeleteScreen(screen.id); }}
                  aria-label={`Șterge ${screen.name}`}
                  className="p-1 hover:text-destructive"
                >
                  <Trash2 size={10} />
                </button>
              )}
            </div>
          </div>
        ))}
        <button
          onClick={onAddScreen}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-sans text-muted-foreground hover:bg-muted/50 border border-dashed border-border shrink-0"
        >
          <Plus size={12} /> Adaugă
        </button>
      </div>
    </div>
  );
};

export default ScreenManager;
