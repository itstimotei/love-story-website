import { ELEMENT_LIBRARY, StudioElementType } from "@/types/studio";
import { studioLibraryIcons, type StudioLibraryIcon } from "./libraryIcons";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface Props {
  onAddElement: (type: StudioElementType) => void;
}

const ElementLibrary = ({ onAddElement }: Props) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ Text: true, Media: true, Layout: true, Wedding: true, Interactive: true });

  const toggle = (cat: string) =>
    setExpanded((p) => ({ ...p, [cat]: !p[cat] }));

  const getIcon = (iconName: StudioLibraryIcon) => {
    const Icon = studioLibraryIcons[iconName];
    return <Icon size={16} aria-hidden="true" />;
  };

  return (
    <div className="space-y-1">
      <h3 className="text-xs font-sans text-muted-foreground tracking-wide px-1 mb-2">ELEMENTE</h3>
      {ELEMENT_LIBRARY.map((category) => (
        <div key={category.category}>
          <button
            onClick={() => toggle(category.category)}
            aria-expanded={!!expanded[category.category]}
            className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-sans text-foreground hover:bg-muted/50 rounded-lg transition-colors"
          >
            {expanded[category.category] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            {category.category}
          </button>
          {expanded[category.category] && (
            <div className="grid grid-cols-2 gap-1 px-1 py-1">
              {category.items.map((item) => (
                <button
                  key={item.type}
                  onClick={() => onAddElement(item.type)}
                  className="flex flex-col items-center gap-1 p-2.5 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-colors text-center"
                >
                  <span className="text-muted-foreground">{getIcon(item.icon)}</span>
                  <span className="text-[10px] text-foreground font-sans leading-tight">{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ElementLibrary;
