import type { Json } from "@/integrations/supabase/types";
import type { StudioLibraryIcon } from "@/components/studio/libraryIcons";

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
  | "whatsappButton"
  | "video"
  | "lottie"
  | "list"
  | "table"
  | "accordion"
  | "tabs"
  | "carousel"
  | "avatar"
  | "badge"
  | "progressBar"
  | "rating"
  | "qrCode"
  | "codeBlock"
  | "embed"
  | "audio"
  | "separator"
  | "grid"
  | "columns"
  | "card"
  | "heroSection"
  | "testimonial"
  | "pricingCard"
  | "contactForm"
  | "newsletter"
  | "footer"
  | "navbar"
  | "iconButton"
  | "chip"
  | "tooltip"
  | "alert"
  | "banner"
  | "timer"
  | "weather"
  | "map"
  | "signature"
  | "confetti";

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
  shadowSpread?: number;
  shadowColor?: string;
  opacity?: number;
  padding?: number;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  margin?: number;
  textAlign?: "left" | "center" | "right" | "justify";
  textDecoration?: "none" | "underline" | "line-through";
  textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";
  objectFit?: "cover" | "contain" | "fill" | "none";
  rotation?: number;
  skewX?: number;
  skewY?: number;
  scaleX?: number;
  scaleY?: number;
  backdropBlur?: number;
  mixBlendMode?: string;
  filter?: string;
  gradient?: string;
  gradientDirection?: string;
  borderTopLeftRadius?: number;
  borderTopRightRadius?: number;
  borderBottomLeftRadius?: number;
  borderBottomRightRadius?: number;
}

export interface StudioElementContent {
  [key: string]: Json | undefined;
  text?: string;
  src?: string;
  alt?: string;
  link?: string;
  groom?: string;
  bride?: string;
  separator?: string;
  label?: string;
  date?: string;
  targetDate?: string;
  name?: string;
  address?: string;
  time?: string;
  mapsLink?: string;
  title?: string;
  deadline?: string;
  description?: string;
  fields?: string[];
  events?: { time: string; title: string; icon: string }[];
  images?: string[];
  columns?: number;
  backgroundImage?: string;
  subtitle?: string;
  phone?: string;
  message?: string;
  links?: { platform: string; url: string }[];
  quote?: string;
  author?: string;
  items?: string[];
  ordered?: boolean;
  value?: string | number;
  max?: number;
  url?: string;
}

export interface StudioElement {
  id: string;
  type: StudioElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  content: StudioElementContent;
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

export const ELEMENT_LIBRARY: { category: string; items: { type: StudioElementType; label: string; icon: StudioLibraryIcon; defaultWidth: number; defaultHeight: number; defaultContent: StudioElementContent; defaultStyle: Partial<StudioElementStyle> }[] }[] = [
  {
    category: "Text",
    items: [
      { type: "heading", label: "Heading", icon: "Type", defaultWidth: 300, defaultHeight: 60, defaultContent: { text: "Heading Text" }, defaultStyle: { fontSize: 36, fontWeight: 700, textAlign: "center", color: "#F0F4FF" } },
      { type: "text", label: "Subheading", icon: "Type", defaultWidth: 280, defaultHeight: 40, defaultContent: { text: "Subheading" }, defaultStyle: { fontSize: 20, fontWeight: 500, textAlign: "center", color: "#94A3B8" } },
      { type: "paragraph", label: "Paragraph", icon: "AlignLeft", defaultWidth: 320, defaultHeight: 80, defaultContent: { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }, defaultStyle: { fontSize: 14, fontWeight: 400, textAlign: "left", color: "#E2E8F0" } },
      { type: "quote", label: "Quote", icon: "Quote", defaultWidth: 300, defaultHeight: 60, defaultContent: { text: "O zi specială..." }, defaultStyle: { fontSize: 18, fontWeight: 400, textAlign: "center", color: "#60A5FA" } },
      { type: "verse", label: "Script Text", icon: "PenTool", defaultWidth: 250, defaultHeight: 50, defaultContent: { text: "Cu dragoste" }, defaultStyle: { fontSize: 32, fontWeight: 400, textAlign: "center", color: "#60A5FA" } },
      { type: "list", label: "List", icon: "List", defaultWidth: 280, defaultHeight: 120, defaultContent: { items: ["Item 1", "Item 2", "Item 3"], ordered: false }, defaultStyle: { fontSize: 14, color: "#E2E8F0" } },
      { type: "badge", label: "Badge", icon: "Tag", defaultWidth: 120, defaultHeight: 32, defaultContent: { text: "New", variant: "default" }, defaultStyle: { fontSize: 12, backgroundColor: "#3B82F6", color: "#fff", borderRadius: 999, textAlign: "center" } },
      { type: "chip", label: "Chip / Tag", icon: "Hash", defaultWidth: 100, defaultHeight: 28, defaultContent: { text: "#wedding" }, defaultStyle: { fontSize: 11, backgroundColor: "#1E3A5F", color: "#60A5FA", borderRadius: 999, textAlign: "center" } },
    ],
  },
  {
    category: "Media",
    items: [
      { type: "image", label: "Image", icon: "Image", defaultWidth: 300, defaultHeight: 200, defaultContent: { src: "/placeholder.svg", alt: "Image" }, defaultStyle: { borderRadius: 12, objectFit: "cover" } },
      { type: "gallery", label: "Gallery Grid", icon: "Grid3X3", defaultWidth: 340, defaultHeight: 240, defaultContent: { images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"], columns: 2 }, defaultStyle: { borderRadius: 8 } },
      { type: "video", label: "Video", icon: "Play", defaultWidth: 320, defaultHeight: 200, defaultContent: { url: "", poster: "/placeholder.svg" }, defaultStyle: { borderRadius: 12 } },
      { type: "carousel", label: "Carousel", icon: "GalleryHorizontalEnd", defaultWidth: 340, defaultHeight: 220, defaultContent: { images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"], autoPlay: true }, defaultStyle: { borderRadius: 12 } },
      { type: "avatar", label: "Avatar", icon: "CircleUser", defaultWidth: 80, defaultHeight: 80, defaultContent: { src: "/placeholder.svg", name: "User" }, defaultStyle: { borderRadius: 999, objectFit: "cover" } },
      { type: "audio", label: "Audio Player", icon: "Music", defaultWidth: 300, defaultHeight: 60, defaultContent: { url: "", title: "Background Music" }, defaultStyle: { borderRadius: 12, backgroundColor: "#1E293B" } },
      { type: "icon", label: "Icon", icon: "Star", defaultWidth: 48, defaultHeight: 48, defaultContent: { iconName: "Heart", size: 32 }, defaultStyle: { color: "#60A5FA" } },
      { type: "qrCode", label: "QR Code", icon: "QrCode", defaultWidth: 120, defaultHeight: 120, defaultContent: { value: "https://example.com" }, defaultStyle: {} },
    ],
  },
  {
    category: "Layout",
    items: [
      { type: "divider", label: "Divider", icon: "Minus", defaultWidth: 200, defaultHeight: 2, defaultContent: {}, defaultStyle: { backgroundColor: "#334155" } },
      { type: "separator", label: "Fancy Separator", icon: "SeparatorHorizontal", defaultWidth: 240, defaultHeight: 20, defaultContent: { style: "ornament" }, defaultStyle: { color: "#60A5FA" } },
      { type: "spacer", label: "Spacer", icon: "Space", defaultWidth: 100, defaultHeight: 40, defaultContent: {}, defaultStyle: {} },
      { type: "shape", label: "Shape", icon: "Square", defaultWidth: 100, defaultHeight: 100, defaultContent: { shape: "rectangle" }, defaultStyle: { backgroundColor: "#3B82F6", borderRadius: 12, opacity: 0.2 } },
      { type: "grid", label: "Grid Container", icon: "LayoutGrid", defaultWidth: 340, defaultHeight: 200, defaultContent: { columns: 2, rows: 2 }, defaultStyle: { backgroundColor: "transparent" } },
      { type: "columns", label: "Columns", icon: "Columns3", defaultWidth: 340, defaultHeight: 120, defaultContent: { count: 3 }, defaultStyle: {} },
      { type: "card", label: "Card", icon: "CreditCard", defaultWidth: 280, defaultHeight: 180, defaultContent: { title: "Card Title", description: "Card description text" }, defaultStyle: { backgroundColor: "#1E293B", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#334155" } },
    ],
  },
  {
    category: "Wedding",
    items: [
      { type: "coupleNames", label: "Couple Names", icon: "Heart", defaultWidth: 320, defaultHeight: 80, defaultContent: { groom: "DENIS", bride: "NAOMI", separator: "&" }, defaultStyle: { fontSize: 42, fontWeight: 600, textAlign: "center", color: "#F0F4FF" } },
      { type: "dateBlock", label: "Date Block", icon: "Calendar", defaultWidth: 240, defaultHeight: 70, defaultContent: { date: "5 Iulie 2026", label: "SAVE THE DATE" }, defaultStyle: { fontSize: 14, textAlign: "center", color: "#94A3B8" } },
      { type: "countdown", label: "Countdown", icon: "Clock", defaultWidth: 300, defaultHeight: 80, defaultContent: { targetDate: "2026-07-05" }, defaultStyle: { textAlign: "center", color: "#F0F4FF" } },
      { type: "locationCard", label: "Location Card", icon: "MapPin", defaultWidth: 320, defaultHeight: 140, defaultContent: { name: "Restaurant La Noi", address: "Bulevardul Unirii nr. 45", time: "15:00", mapsLink: "" }, defaultStyle: { backgroundColor: "#1E293B", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#334155" } },
      { type: "rsvpForm", label: "RSVP Form", icon: "CheckSquare", defaultWidth: 320, defaultHeight: 300, defaultContent: { title: "CONFIRMARE PREZENȚĂ", deadline: "20 Iunie 2026" }, defaultStyle: { backgroundColor: "#1E293B", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#334155" } },
      { type: "timeline", label: "Timeline", icon: "GitBranch", defaultWidth: 300, defaultHeight: 300, defaultContent: { events: [{ time: "15:00", title: "Ceremonie", icon: "Church" }, { time: "17:00", title: "Recepție", icon: "PartyPopper" }, { time: "20:00", title: "Petrecere", icon: "Music" }] }, defaultStyle: { color: "#E2E8F0" } },
      { type: "confetti", label: "Confetti Effect", icon: "PartyPopper", defaultWidth: 340, defaultHeight: 60, defaultContent: { trigger: "onView" }, defaultStyle: {} },
      { type: "signature", label: "Signature", icon: "Pen", defaultWidth: 200, defaultHeight: 60, defaultContent: { text: "Cu drag," }, defaultStyle: { fontSize: 28, color: "#60A5FA" } },
    ],
  },
  {
    category: "Interactive",
    items: [
      { type: "button", label: "Button", icon: "RectangleHorizontal", defaultWidth: 180, defaultHeight: 44, defaultContent: { text: "Click Me", link: "#" }, defaultStyle: { backgroundColor: "#3B82F6", color: "#ffffff", borderRadius: 12, fontSize: 14, fontWeight: 500, textAlign: "center" } },
      { type: "iconButton", label: "Icon Button", icon: "MousePointerClick", defaultWidth: 48, defaultHeight: 48, defaultContent: { iconName: "ArrowRight", link: "#" }, defaultStyle: { backgroundColor: "#3B82F6", color: "#fff", borderRadius: 999 } },
      { type: "socialLinks", label: "Social Links", icon: "Share2", defaultWidth: 200, defaultHeight: 40, defaultContent: { links: [{ platform: "instagram", url: "" }, { platform: "facebook", url: "" }] }, defaultStyle: { textAlign: "center" } },
      { type: "whatsappButton", label: "WhatsApp", icon: "MessageCircle", defaultWidth: 200, defaultHeight: 44, defaultContent: { phone: "", message: "Salut!" }, defaultStyle: { backgroundColor: "#25D366", color: "#ffffff", borderRadius: 12, fontSize: 14, textAlign: "center" } },
      { type: "map", label: "Map Embed", icon: "Map", defaultWidth: 320, defaultHeight: 200, defaultContent: { lat: 44.4268, lng: 26.1025, zoom: 14 }, defaultStyle: { borderRadius: 16 } },
      { type: "timer", label: "Timer / Clock", icon: "Timer", defaultWidth: 200, defaultHeight: 60, defaultContent: { format: "HH:mm:ss" }, defaultStyle: { fontSize: 28, textAlign: "center", color: "#60A5FA" } },
    ],
  },
  {
    category: "Sections",
    items: [
      { type: "heroSection", label: "Hero Section", icon: "Layers", defaultWidth: 340, defaultHeight: 300, defaultContent: { title: "Welcome", subtitle: "Your special day", backgroundImage: "/placeholder.svg" }, defaultStyle: { borderRadius: 16 } },
      { type: "testimonial", label: "Testimonial", icon: "MessageSquareQuote", defaultWidth: 300, defaultHeight: 160, defaultContent: { quote: "The best day of our lives!", author: "Happy Couple", avatar: "/placeholder.svg" }, defaultStyle: { backgroundColor: "#1E293B", borderRadius: 16, padding: 20 } },
      { type: "contactForm", label: "Contact Form", icon: "Mail", defaultWidth: 320, defaultHeight: 280, defaultContent: { title: "Contact Us", fields: ["name", "email", "message"] }, defaultStyle: { backgroundColor: "#1E293B", borderRadius: 16, padding: 20 } },
      { type: "banner", label: "Banner", icon: "Flag", defaultWidth: 340, defaultHeight: 80, defaultContent: { text: "🎉 Save the Date!", closable: false }, defaultStyle: { backgroundColor: "#1E40AF", color: "#fff", borderRadius: 12, textAlign: "center", fontSize: 16, padding: 16 } },
      { type: "footer", label: "Footer", icon: "PanelBottom", defaultWidth: 340, defaultHeight: 100, defaultContent: { text: "Made with ❤️", links: [] }, defaultStyle: { backgroundColor: "#0F172A", color: "#64748B", textAlign: "center", padding: 20 } },
      { type: "alert", label: "Alert / Notice", icon: "AlertCircle", defaultWidth: 300, defaultHeight: 60, defaultContent: { text: "Important notice!", variant: "info" }, defaultStyle: { backgroundColor: "#1E3A5F", color: "#60A5FA", borderRadius: 12, padding: 12 } },
    ],
  },
  {
    category: "Advanced",
    items: [
      { type: "embed", label: "Embed / iFrame", icon: "Code", defaultWidth: 320, defaultHeight: 200, defaultContent: { url: "", html: "" }, defaultStyle: { borderRadius: 12 } },
      { type: "codeBlock", label: "Code Block", icon: "FileCode", defaultWidth: 300, defaultHeight: 120, defaultContent: { code: "console.log('hello')", language: "javascript" }, defaultStyle: { backgroundColor: "#0F172A", color: "#E2E8F0", borderRadius: 8, padding: 12, fontSize: 12 } },
      { type: "progressBar", label: "Progress Bar", icon: "Loader", defaultWidth: 240, defaultHeight: 16, defaultContent: { value: 65, max: 100 }, defaultStyle: { backgroundColor: "#1E293B", borderRadius: 999 } },
      { type: "rating", label: "Star Rating", icon: "Star", defaultWidth: 160, defaultHeight: 32, defaultContent: { value: 4, max: 5 }, defaultStyle: { color: "#FBBF24" } },
      { type: "tooltip", label: "Tooltip", icon: "Info", defaultWidth: 32, defaultHeight: 32, defaultContent: { text: "More info here", iconName: "Info" }, defaultStyle: { color: "#94A3B8" } },
    ],
  },
];

export function createDefaultScreen(order: number): StudioScreen {
  return {
    id: crypto.randomUUID(),
    name: `Screen ${order + 1}`,
    order,
    elements: [],
    backgroundColor: "#0F172A",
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
      primaryColor: "#3B82F6",
      secondaryColor: "#1E293B",
      backgroundColor: "#0F172A",
    },
  };
}
