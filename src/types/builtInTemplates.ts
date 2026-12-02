import { StudioTemplate } from "./studio";

const uid = () => crypto.randomUUID();

export const BUILT_IN_STUDIO_TEMPLATES: { name: string; description: string; preview: { bg: string; accent: string; style: string }; template: StudioTemplate }[] = [
  {
    name: "Midnight Elegance",
    description:
      "Dark blue cu auriu, tipografie serif elegantă și countdown live.",
    preview: { bg: "#0F172A", accent: "#D4AF37", style: "Elegant · Dark" },
    template: {
      name: "Midnight Elegance",
      screens: [{
        id: uid(), name: "Main", order: 0, backgroundColor: "#0F172A", width: 400, height: 700,
        elements: [
          { id: uid(), type: "shape", x: 0, y: 0, width: 400, height: 700, content: { shape: "rectangle" }, style: { backgroundColor: "#0F172A", opacity: 1 }, locked: false, visible: true, zIndex: 0 },
          { id: uid(), type: "separator", x: 60, y: 40, width: 280, height: 20, content: { style: "ornament" }, style: { color: "#D4AF37" }, locked: false, visible: true, zIndex: 1 },
          { id: uid(), type: "text", x: 80, y: 70, width: 240, height: 30, content: { text: "SAVE THE DATE" }, style: { fontSize: 12, fontWeight: 400, textAlign: "center", color: "#D4AF37", letterSpacing: 6 }, locked: false, visible: true, zIndex: 2 },
          { id: uid(), type: "coupleNames", x: 20, y: 110, width: 360, height: 80, content: { groom: "ALEXANDRU", bride: "MARIA", separator: "&" }, style: { fontSize: 42, fontWeight: 600, textAlign: "center", color: "#F5F0E8" }, locked: false, visible: true, zIndex: 3 },
          { id: uid(), type: "dateBlock", x: 80, y: 200, width: 240, height: 70, content: { date: "15 Septembrie 2026", label: "VĂ INVITĂ LA NUNTA LOR" }, style: { fontSize: 14, textAlign: "center", color: "#94A3B8" }, locked: false, visible: true, zIndex: 4 },
          { id: uid(), type: "separator", x: 100, y: 280, width: 200, height: 20, content: { style: "ornament" }, style: { color: "#D4AF37" }, locked: false, visible: true, zIndex: 5 },
          { id: uid(), type: "countdown", x: 40, y: 310, width: 320, height: 80, content: { targetDate: "2026-09-15" }, style: { textAlign: "center", color: "#F5F0E8" }, locked: false, visible: true, zIndex: 6 },
          { id: uid(), type: "timeline", x: 40, y: 410, width: 320, height: 200, content: { events: [{ time: "14:00", title: "Ceremonie Religioasă", icon: "Church" }, { time: "16:00", title: "Recepție", icon: "PartyPopper" }, { time: "21:00", title: "Petrecere", icon: "Music" }] }, style: { color: "#E2E8F0" }, locked: false, visible: true, zIndex: 7 },
          { id: uid(), type: "locationCard", x: 30, y: 630, width: 340, height: 120, content: { name: "Palatul Mogoșoaia", address: "Str. Valea Parcului nr. 1", time: "16:00", mapsLink: "" }, style: { backgroundColor: "#1E293B", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#D4AF3733" }, locked: false, visible: true, zIndex: 8 },
          { id: uid(), type: "rsvpForm", x: 30, y: 770, width: 340, height: 320, content: { title: "CONFIRMARE PREZENȚĂ", deadline: "1 Septembrie 2026" }, style: { backgroundColor: "#1E293B", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#D4AF3733", color: "#F5F0E8" }, locked: false, visible: true, zIndex: 9 },
          { id: uid(), type: "footer", x: 0, y: 1110, width: 400, height: 80, content: { text: "Cu drag, Alexandru & Maria ♥" }, style: { backgroundColor: "#0B1120", color: "#64748B", textAlign: "center", padding: 20, fontSize: 12 }, locked: false, visible: true, zIndex: 10 },
        ],
      }],
      globalStyles: { fontSerif: "Cormorant Garamond", fontSans: "Inter", fontScript: "Great Vibes", primaryColor: "#D4AF37", secondaryColor: "#1E293B", backgroundColor: "#0F172A" },
    },
  },
  {
    name: "Sage Garden",
    description: "Tonuri naturale de verde cu fundal crem, atmosferă organică și caldă.",
    preview: { bg: "#F6F1E8", accent: "#4F6B5A", style: "Natural · Light" },
    template: {
      name: "Sage Garden",
      screens: [{
        id: uid(), name: "Main", order: 0, backgroundColor: "#F6F1E8", width: 400, height: 700,
        elements: [
          { id: uid(), type: "shape", x: 0, y: 0, width: 400, height: 700, content: { shape: "rectangle" }, style: { backgroundColor: "#F6F1E8", opacity: 1 }, locked: false, visible: true, zIndex: 0 },
          { id: uid(), type: "text", x: 80, y: 50, width: 240, height: 30, content: { text: "SAVE THE DATE" }, style: { fontSize: 11, fontWeight: 400, textAlign: "center", color: "#4F6B5A", letterSpacing: 5 }, locked: false, visible: true, zIndex: 1 },
          { id: uid(), type: "image", x: 40, y: 90, width: 320, height: 280, content: { src: "/placeholder.svg", alt: "Cuplu" }, style: { borderRadius: 16, objectFit: "cover" }, locked: false, visible: true, zIndex: 2 },
          { id: uid(), type: "coupleNames", x: 20, y: 390, width: 360, height: 70, content: { groom: "ANDREI", bride: "ELENA", separator: "&" }, style: { fontSize: 38, fontWeight: 600, textAlign: "center", color: "#2B2B2B" }, locked: false, visible: true, zIndex: 3 },
          { id: uid(), type: "verse", x: 40, y: 470, width: 320, height: 50, content: { text: "Cu dragoste vă invităm..." }, style: { fontSize: 24, textAlign: "center", color: "#4F6B5A" }, locked: false, visible: true, zIndex: 4 },
          { id: uid(), type: "dateBlock", x: 80, y: 530, width: 240, height: 60, content: { date: "20 August 2026", label: "DATA EVENIMENTULUI" }, style: { fontSize: 13, textAlign: "center", color: "#5A5A5A" }, locked: false, visible: true, zIndex: 5 },
          { id: uid(), type: "divider", x: 150, y: 600, width: 100, height: 2, content: {}, style: { backgroundColor: "#4F6B5A" }, locked: false, visible: true, zIndex: 6 },
          { id: uid(), type: "timeline", x: 40, y: 620, width: 320, height: 220, content: { events: [{ time: "12:00", title: "Sosirea invitaților", icon: "Wine" }, { time: "13:00", title: "Ceremonie", icon: "Church" }, { time: "15:00", title: "Recepție", icon: "PartyPopper" }, { time: "22:00", title: "Petrecere", icon: "Music" }] }, style: { color: "#2B2B2B" }, locked: false, visible: true, zIndex: 7 },
          { id: uid(), type: "locationCard", x: 30, y: 860, width: 340, height: 110, content: { name: "Restaurant La Grădină", address: "Str. Florilor nr. 23, București", time: "15:00", mapsLink: "" }, style: { backgroundColor: "#ffffff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#E9E1D6", color: "#2B2B2B" }, locked: false, visible: true, zIndex: 8 },
          { id: uid(), type: "rsvpForm", x: 30, y: 990, width: 340, height: 310, content: { title: "CONFIRMARE PREZENȚĂ", deadline: "5 August 2026" }, style: { backgroundColor: "#ffffff", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#E9E1D6", color: "#2B2B2B" }, locked: false, visible: true, zIndex: 9 },
          { id: uid(), type: "footer", x: 0, y: 1320, width: 400, height: 70, content: { text: "Cu drag, Andrei & Elena 🌿" }, style: { backgroundColor: "#E9E1D6", color: "#5A5A5A", textAlign: "center", padding: 20, fontSize: 12 }, locked: false, visible: true, zIndex: 10 },
        ],
      }],
      globalStyles: { fontSerif: "Cormorant Garamond", fontSans: "Inter", fontScript: "Great Vibes", primaryColor: "#4F6B5A", secondaryColor: "#E9E1D6", backgroundColor: "#F6F1E8" },
    },
  },
  {
    name: "Rosé Blush",
    description: "Roz pudrat și burgundy, romantic și modern cu detalii fine.",
    preview: { bg: "#FFF5F5", accent: "#BE185D", style: "Romantic · Light" },
    template: {
      name: "Rosé Blush",
      screens: [{
        id: uid(), name: "Main", order: 0, backgroundColor: "#FFF5F5", width: 400, height: 700,
        elements: [
          { id: uid(), type: "shape", x: 0, y: 0, width: 400, height: 700, content: { shape: "rectangle" }, style: { backgroundColor: "#FFF5F5", opacity: 1 }, locked: false, visible: true, zIndex: 0 },
          { id: uid(), type: "text", x: 80, y: 40, width: 240, height: 25, content: { text: "VĂ INVITĂM LA NUNTA NOASTRĂ" }, style: { fontSize: 10, fontWeight: 400, textAlign: "center", color: "#BE185D", letterSpacing: 4 }, locked: false, visible: true, zIndex: 1 },
          { id: uid(), type: "coupleNames", x: 20, y: 80, width: 360, height: 80, content: { groom: "VLAD", bride: "IOANA", separator: "♥" }, style: { fontSize: 40, fontWeight: 600, textAlign: "center", color: "#1F2937" }, locked: false, visible: true, zIndex: 2 },
          { id: uid(), type: "dateBlock", x: 80, y: 170, width: 240, height: 60, content: { date: "12 Iunie 2026", label: "SAVE THE DATE" }, style: { fontSize: 13, textAlign: "center", color: "#6B7280" }, locked: false, visible: true, zIndex: 3 },
          { id: uid(), type: "countdown", x: 40, y: 240, width: 320, height: 80, content: { targetDate: "2026-06-12" }, style: { textAlign: "center", color: "#1F2937" }, locked: false, visible: true, zIndex: 4 },
          { id: uid(), type: "image", x: 30, y: 340, width: 340, height: 200, content: { src: "/placeholder.svg", alt: "Cuplu" }, style: { borderRadius: 20, objectFit: "cover" }, locked: false, visible: true, zIndex: 5 },
          { id: uid(), type: "paragraph", x: 40, y: 560, width: 320, height: 70, content: { text: "Ne bucurăm să împărtășim această zi specială cu voi. Prezența voastră înseamnă totul pentru noi!" }, style: { fontSize: 13, textAlign: "center", color: "#6B7280" }, locked: false, visible: true, zIndex: 6 },
          { id: uid(), type: "timeline", x: 40, y: 650, width: 320, height: 200, content: { events: [{ time: "14:00", title: "Ceremonie Civilă", icon: "Heart" }, { time: "16:00", title: "Petrecere", icon: "PartyPopper" }, { time: "20:00", title: "Dans & Distracție", icon: "Music" }] }, style: { color: "#1F2937" }, locked: false, visible: true, zIndex: 7 },
          { id: uid(), type: "locationCard", x: 30, y: 870, width: 340, height: 110, content: { name: "Villa Rosa Events", address: "Str. Trandafirilor nr. 8, Cluj", time: "14:00", mapsLink: "" }, style: { backgroundColor: "#ffffff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#FECDD3", color: "#1F2937" }, locked: false, visible: true, zIndex: 8 },
          { id: uid(), type: "rsvpForm", x: 30, y: 1000, width: 340, height: 310, content: { title: "CONFIRMARE PREZENȚĂ", deadline: "1 Iunie 2026" }, style: { backgroundColor: "#ffffff", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#FECDD3", color: "#1F2937" }, locked: false, visible: true, zIndex: 9 },
          { id: uid(), type: "footer", x: 0, y: 1330, width: 400, height: 70, content: { text: "Cu dragoste, Vlad & Ioana 💕" }, style: { backgroundColor: "#FFF1F2", color: "#9CA3AF", textAlign: "center", padding: 20, fontSize: 12 }, locked: false, visible: true, zIndex: 10 },
        ],
      }],
      globalStyles: { fontSerif: "Playfair Display", fontSans: "Inter", fontScript: "Dancing Script", primaryColor: "#BE185D", secondaryColor: "#FFF1F2", backgroundColor: "#FFF5F5" },
    },
  },
  {
    name: "Modern Minimal",
    description: "Alb-negru minimalist cu accente subtile, design curat.",
    preview: { bg: "#FFFFFF", accent: "#18181B", style: "Minimalist · Clean" },
    template: {
      name: "Modern Minimal",
      screens: [{
        id: uid(), name: "Main", order: 0, backgroundColor: "#FFFFFF", width: 400, height: 700,
        elements: [
          { id: uid(), type: "spacer", x: 0, y: 0, width: 400, height: 60, content: {}, style: {}, locked: false, visible: true, zIndex: 0 },
          { id: uid(), type: "coupleNames", x: 20, y: 60, width: 360, height: 80, content: { groom: "MIHAI", bride: "ANA", separator: "×" }, style: { fontSize: 44, fontWeight: 300, textAlign: "center", color: "#18181B", letterSpacing: 4 }, locked: false, visible: true, zIndex: 1 },
          { id: uid(), type: "divider", x: 180, y: 150, width: 40, height: 1, content: {}, style: { backgroundColor: "#18181B" }, locked: false, visible: true, zIndex: 2 },
          { id: uid(), type: "dateBlock", x: 80, y: 165, width: 240, height: 50, content: { date: "03.10.2026", label: "" }, style: { fontSize: 16, textAlign: "center", color: "#71717A", letterSpacing: 3 }, locked: false, visible: true, zIndex: 3 },
          { id: uid(), type: "image", x: 50, y: 230, width: 300, height: 300, content: { src: "/placeholder.svg", alt: "Cuplu" }, style: { borderRadius: 0, objectFit: "cover" }, locked: false, visible: true, zIndex: 4 },
          { id: uid(), type: "paragraph", x: 50, y: 550, width: 300, height: 60, content: { text: "Vă invităm cu drag să fiți alături de noi în această zi importantă." }, style: { fontSize: 13, textAlign: "center", color: "#52525B" }, locked: false, visible: true, zIndex: 5 },
          { id: uid(), type: "timeline", x: 50, y: 630, width: 300, height: 180, content: { events: [{ time: "11:00", title: "Ceremonie", icon: "Heart" }, { time: "13:00", title: "Recepție", icon: "PartyPopper" }] }, style: { color: "#18181B" }, locked: false, visible: true, zIndex: 6 },
          { id: uid(), type: "locationCard", x: 40, y: 830, width: 320, height: 100, content: { name: "The Grand Hall", address: "Bulevardul Victoriei nr. 100", time: "13:00", mapsLink: "" }, style: { backgroundColor: "#F4F4F5", borderRadius: 8, padding: 16, borderWidth: 0, borderColor: "transparent", color: "#18181B" }, locked: false, visible: true, zIndex: 7 },
          { id: uid(), type: "rsvpForm", x: 40, y: 950, width: 320, height: 300, content: { title: "RSVP", deadline: "20 Septembrie 2026" }, style: { backgroundColor: "#F4F4F5", borderRadius: 8, padding: 20, borderWidth: 0, borderColor: "transparent", color: "#18181B" }, locked: false, visible: true, zIndex: 8 },
          { id: uid(), type: "footer", x: 0, y: 1270, width: 400, height: 60, content: { text: "M × A — 03.10.2026" }, style: { backgroundColor: "#FFFFFF", color: "#A1A1AA", textAlign: "center", padding: 16, fontSize: 11 }, locked: false, visible: true, zIndex: 9 },
        ],
      }],
      globalStyles: { fontSerif: "Cormorant Garamond", fontSans: "Inter", fontScript: "Great Vibes", primaryColor: "#18181B", secondaryColor: "#F4F4F5", backgroundColor: "#FFFFFF" },
    },
  },
  {
    name: "Royal Navy",
    description: "Bleumarin regal cu argintiu, sofisticat și grandios.",
    preview: { bg: "#1E2A4A", accent: "#C0C0C0", style: "Royal · Dark" },
    template: {
      name: "Royal Navy",
      screens: [{
        id: uid(), name: "Main", order: 0, backgroundColor: "#1E2A4A", width: 400, height: 700,
        elements: [
          { id: uid(), type: "shape", x: 0, y: 0, width: 400, height: 700, content: { shape: "rectangle" }, style: { backgroundColor: "#1E2A4A", opacity: 1 }, locked: false, visible: true, zIndex: 0 },
          { id: uid(), type: "separator", x: 60, y: 40, width: 280, height: 20, content: { style: "ornament" }, style: { color: "#C0C0C0" }, locked: false, visible: true, zIndex: 1 },
          { id: uid(), type: "text", x: 60, y: 70, width: 280, height: 30, content: { text: "THE WEDDING OF" }, style: { fontSize: 11, fontWeight: 400, textAlign: "center", color: "#C0C0C0", letterSpacing: 6 }, locked: false, visible: true, zIndex: 2 },
          { id: uid(), type: "coupleNames", x: 10, y: 110, width: 380, height: 80, content: { groom: "GEORGE", bride: "DIANA", separator: "&" }, style: { fontSize: 44, fontWeight: 600, textAlign: "center", color: "#E8E8E8" }, locked: false, visible: true, zIndex: 3 },
          { id: uid(), type: "verse", x: 60, y: 200, width: 280, height: 40, content: { text: "Together forever" }, style: { fontSize: 26, textAlign: "center", color: "#C0C0C0" }, locked: false, visible: true, zIndex: 4 },
          { id: uid(), type: "dateBlock", x: 80, y: 260, width: 240, height: 60, content: { date: "28 Noiembrie 2026", label: "SAVE THE DATE" }, style: { fontSize: 13, textAlign: "center", color: "#8899AA" }, locked: false, visible: true, zIndex: 5 },
          { id: uid(), type: "countdown", x: 40, y: 340, width: 320, height: 80, content: { targetDate: "2026-11-28" }, style: { textAlign: "center", color: "#E8E8E8" }, locked: false, visible: true, zIndex: 6 },
          { id: uid(), type: "timeline", x: 40, y: 440, width: 320, height: 200, content: { events: [{ time: "15:00", title: "Ceremonie", icon: "Church" }, { time: "17:00", title: "Cocktail", icon: "Wine" }, { time: "19:00", title: "Cină", icon: "UtensilsCrossed" }, { time: "22:00", title: "Party", icon: "Music" }] }, style: { color: "#D1D5DB" }, locked: false, visible: true, zIndex: 7 },
          { id: uid(), type: "locationCard", x: 30, y: 660, width: 340, height: 120, content: { name: "Castelul Peleș", address: "Aleea Peleșului nr. 2, Sinaia", time: "15:00", mapsLink: "" }, style: { backgroundColor: "#263555", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#C0C0C033" }, locked: false, visible: true, zIndex: 8 },
          { id: uid(), type: "rsvpForm", x: 30, y: 800, width: 340, height: 310, content: { title: "CONFIRMARE PREZENȚĂ", deadline: "15 Noiembrie 2026" }, style: { backgroundColor: "#263555", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#C0C0C033", color: "#E8E8E8" }, locked: false, visible: true, zIndex: 9 },
          { id: uid(), type: "footer", x: 0, y: 1130, width: 400, height: 70, content: { text: "George & Diana · 2026 ✦" }, style: { backgroundColor: "#152035", color: "#6B7280", textAlign: "center", padding: 20, fontSize: 12 }, locked: false, visible: true, zIndex: 10 },
        ],
      }],
      globalStyles: { fontSerif: "Cormorant Garamond", fontSans: "Inter", fontScript: "Great Vibes", primaryColor: "#C0C0C0", secondaryColor: "#263555", backgroundColor: "#1E2A4A" },
    },
  },
];
