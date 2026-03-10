export type StudioElementType =
  | "text"
  | "heading"
  | "paragraph"
  | "image"
  | "button"
  | "shape"
  | "divider"
  | "spacer"
  | "icon"
  | "countdown"
  | "coupleNames"
  | "dateBlock"
  | "timeline"
  | "locationCard"
  | "rsvpForm"
  | "gallery"
  | "quote"
  | "verse"
  | "mapEmbed"
  | "socialLinks"
  | "whatsappButton";

export interface StudioElementStyle {
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: number;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: string;
  shadowX?: number;
  shadowY?: number;
  shadowBlur?: number;
  shadowColor?: string;
  opacity?: number;
  padding?: number;
  textAlign?: "left" | "center" | "right";
  objectFit?: "cover" | "contain" | "fill";
  rotation?: number;
}

export interface StudioElement {
  id: string;
  type: StudioElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  content: Record<string, any>;
  style: StudioElementStyle;
  locked: boolean;
  visible: boolean;
  zIndex: number;
}

export interface StudioScreen {
  id: string;
  name: string;
  order: number;
  elements: StudioElement[];
  backgroundColor: string;
  width: number;
  height: number;
}

export interface StudioTemplate {
  id?: string;
  name: string;
  screens: StudioScreen[];
  globalStyles: {
    fontSerif: string;
    fontSans: string;
    fontScript: string;
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
  };
}

export type PreviewMode = "mobile" | "desktop";

export const ELEMENT_LIBRARY: { category: string; items: { type: StudioElementType; label: string; icon: string; defaultWidth: number; defaultHeight: number; defaultContent: Record<string, any>; defaultStyle: Partial<StudioElementStyle> }[] }[] = [
  {
    category: "Text",
    items: [
      { type: "heading", label: "Heading", icon: "Type", defaultWidth: 300, defaultHeight: 60, defaultContent: { text: "Heading Text" }, defaultStyle: { fontSize: 36, fontWeight: 700, textAlign: "center", color: "#2B2B2B" } },
      { type: "text", label: "Subheading", icon: "Type", defaultWidth: 280, defaultHeight: 40, defaultContent: { text: "Subheading" }, defaultStyle: { fontSize: 20, fontWeight: 500, textAlign: "center", color: "#5A5A5A" } },
      { type: "paragraph", label: "Paragraph", icon: "AlignLeft", defaultWidth: 320, defaultHeight: 80, defaultContent: { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }, defaultStyle: { fontSize: 14, fontWeight: 400, textAlign: "left", color: "#2B2B2B" } },
      { type: "quote", label: "Quote", icon: "Quote", defaultWidth: 300, defaultHeight: 60, defaultContent: { text: "„O zi specială..."" }, defaultStyle: { fontSize: 18, fontWeight: 400, textAlign: "center", color: "#4F6B5A" } },
      { type: "verse", label: "Script Text", icon: "PenTool", defaultWidth: 250, defaultHeight: 50, defaultContent: { text: "Cu dragoste" }, defaultStyle: { fontSize: 32, fontWeight: 400, textAlign: "center", color: "#4F6B5A" } },
    ],
  },
  {
    category: "Media",
    items: [
      { type: "image", label: "Image", icon: "Image", defaultWidth: 300, defaultHeight: 200, defaultContent: { src: "/placeholder.svg", alt: "Image" }, defaultStyle: { borderRadius: 12, objectFit: "cover" } },
      { type: "gallery", label: "Gallery Grid", icon: "Grid3X3", defaultWidth: 340, defaultHeight: 240, defaultContent: { images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"], columns: 2 }, defaultStyle: { borderRadius: 8 } },
    ],
  },
  {
    category: "Layout",
    items: [
      { type: "divider", label: "Divider", icon: "Minus", defaultWidth: 200, defaultHeight: 2, defaultContent: {}, defaultStyle: { backgroundColor: "#E9E1D6" } },
      { type: "spacer", label: "Spacer", icon: "Space", defaultWidth: 100, defaultHeight: 40, defaultContent: {}, defaultStyle: {} },
      { type: "shape", label: "Shape", icon: "Square", defaultWidth: 100, defaultHeight: 100, defaultContent: { shape: "rectangle" }, defaultStyle: { backgroundColor: "#4F6B5A", borderRadius: 12, opacity: 0.2 } },
    ],
  },
  {
    category: "Wedding",
    items: [
      { type: "coupleNames", label: "Couple Names", icon: "Heart", defaultWidth: 320, defaultHeight: 80, defaultContent: { groom: "DENIS", bride: "NAOMI", separator: "&" }, defaultStyle: { fontSize: 42, fontWeight: 600, textAlign: "center", color: "#2B2B2B" } },
      { type: "dateBlock", label: "Date Block", icon: "Calendar", defaultWidth: 240, defaultHeight: 70, defaultContent: { date: "5 Iulie 2026", label: "SAVE THE DATE" }, defaultStyle: { fontSize: 14, textAlign: "center", color: "#5A5A5A" } },
      { type: "countdown", label: "Countdown", icon: "Clock", defaultWidth: 300, defaultHeight: 80, defaultContent: { targetDate: "2026-07-05" }, defaultStyle: { textAlign: "center", color: "#2B2B2B" } },
      { type: "locationCard", label: "Location Card", icon: "MapPin", defaultWidth: 320, defaultHeight: 140, defaultContent: { name: "Restaurant La Noi", address: "Bulevardul Unirii nr. 45", time: "15:00", mapsLink: "" }, defaultStyle: { backgroundColor: "#ffffff", borderRadius: 16, padding: 16 } },
      { type: "rsvpForm", label: "RSVP Form", icon: "CheckSquare", defaultWidth: 320, defaultHeight: 300, defaultContent: { title: "CONFIRMARE PREZENȚĂ", deadline: "20 Iunie 2026" }, defaultStyle: { backgroundColor: "#ffffff", borderRadius: 16, padding: 20 } },
    ],
  },
  {
    category: "Interactive",
    items: [
      { type: "button", label: "Button", icon: "RectangleHorizontal", defaultWidth: 180, defaultHeight: 44, defaultContent: { text: "Click Me", link: "#" }, defaultStyle: { backgroundColor: "#4F6B5A", color: "#ffffff", borderRadius: 12, fontSize: 14, fontWeight: 500, textAlign: "center" } },
      { type: "socialLinks", label: "Social Links", icon: "Share2", defaultWidth: 200, defaultHeight: 40, defaultContent: { links: [] }, defaultStyle: { textAlign: "center" } },
      { type: "whatsappButton", label: "WhatsApp", icon: "MessageCircle", defaultWidth: 200, defaultHeight: 44, defaultContent: { phone: "", message: "Salut!" }, defaultStyle: { backgroundColor: "#25D366", color: "#ffffff", borderRadius: 12, fontSize: 14, textAlign: "center" } },
    ],
  },
];

export function createDefaultScreen(order: number): StudioScreen {
  return {
    id: crypto.randomUUID(),
    name: `Screen ${order + 1}`,
    order,
    elements: [],
    backgroundColor: "#F6F1E8",
    width: 400,
    height: 700,
  };
}

export function createDefaultTemplate(): StudioTemplate {
  return {
    name: "New Template",
    screens: [createDefaultScreen(0)],
    globalStyles: {
      fontSerif: "Cormorant Garamond",
      fontSans: "Inter",
      fontScript: "Great Vibes",
      primaryColor: "#4F6B5A",
      secondaryColor: "#E9E1D6",
      backgroundColor: "#F6F1E8",
    },
  };
}
