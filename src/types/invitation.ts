import type { Json } from "@/integrations/supabase/types";

interface Venue {
  name?: string;
  address?: string;
  time?: string;
  photo?: string;
  mapsLink?: string;
  wazeLink?: string;
}

export interface SectionContent {
  title?: string;
  subtitle?: string;
  couplePhoto?: string;
  quote?: string;
  photos?: string[];
  message?: string;
  atmospherePhoto?: string;
  events?: { time: string; title: string; description: string; icon: string }[];
  description?: string;
  swatches?: string[];
  church?: Venue;
  restaurant?: Venue;
  deadline?: string;
  topText?: string;
}

export interface InvitationSection {
  id: string;
  type: "hero" | "gallery" | "message" | "timeline" | "dressCode" | "locations" | "rsvp" | "footer";
  enabled: boolean;
  order: number;
  content: SectionContent;
  style: Record<string, Json>;
}

export interface InvitationContent {
  groomName: string;
  brideName: string;
  weddingDate: string;
  weddingDateDisplay: string;
  sections: InvitationSection[];
  theme: InvitationTheme;
}

export interface InvitationTheme {
  primaryColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  fontSerif: string;
  fontSans: string;
  fontScript: string;
}

export const DEFAULT_THEME: InvitationTheme = {
  primaryColor: "#4F6B5A",
  backgroundColor: "#F6F1E8",
  cardColor: "#ffffff",
  textColor: "#2B2B2B",
  mutedColor: "#5A5A5A",
  accentColor: "#E9E1D6",
  fontSerif: "Cormorant Garamond",
  fontSans: "Inter",
  fontScript: "Great Vibes",
};

export const DEFAULT_SECTIONS: InvitationSection[] = [
  {
    id: "hero",
    type: "hero",
    enabled: true,
    order: 0,
    content: {
      subtitle: "SAVE THE DATE",
      couplePhoto: "/placeholder.svg",
      quote:
        "Cu dragoste vă invităm să ne fiți alături în cea mai frumoasă zi din viața noastră…",
    },
    style: {},
  },
  {
    id: "gallery",
    type: "gallery",
    enabled: true,
    order: 1,
    content: {
      title: "GALERIE FOTO",
      photos: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    },
    style: {},
  },
  {
    id: "message",
    type: "message",
    enabled: true,
    order: 2,
    content: {
      title: "DRAGI INVITAȚI",
      message: "Ne bucurăm să împărtășim cu voi această zi specială. Prezența voastră înseamnă enorm pentru noi și ne dorim ca împreună să creăm amintiri de neuitat. Vă așteptăm cu drag!",
      atmospherePhoto: "/placeholder.svg",
    },
    style: {},
  },
  {
    id: "timeline",
    type: "timeline",
    enabled: true,
    order: 3,
    content: {
      title: "PROGRAMUL ZILEI",
      events: [
        { time: "12:00", title: "Sosirea invitaților", description: "Welcome", icon: "wine" },
        { time: "13:00", title: "Slujba la biserică", description: "Ceremonia religioasă", icon: "church" },
        { time: "15:00", title: "Masa la restaurant", description: "Recepția", icon: "restaurant" },
        { time: "20:00", title: "Tort", description: "Momentul dulce", icon: "cake" },
        { time: "22:00", title: "Petrecere", description: "Afterparty", icon: "party" },
      ],
    },
    style: {},
  },
  {
    id: "dressCode",
    type: "dressCode",
    enabled: true,
    order: 4,
    content: {
      title: "DRESS CODE",
      description: "Vă rugăm să respectați paleta cromatică pentru a crea o atmosferă armonioasă.",
      swatches: ["#4F6B5A", "#7A8E7F", "#B5C4B1", "#F6F1E8", "#E9E1D6", "#D8D1C6"],
    },
    style: {},
  },
  {
    id: "locations",
    type: "locations",
    enabled: true,
    order: 5,
    content: {
      title: "LOCAȚIE",
      church: {
        name: "Biserica Sf. Nicolae",
        address: "Strada Principală nr. 12, București",
        time: "13:00",
        photo: "/placeholder.svg",
        mapsLink: "https://maps.google.com",
        wazeLink: "https://waze.com",
      },
      restaurant: {
        name: "Restaurant La Noi",
        address: "Bulevardul Unirii nr. 45, București",
        time: "15:00",
        photo: "/placeholder.svg",
        mapsLink: "https://maps.google.com",
        wazeLink: "https://waze.com",
      },
    },
    style: {},
  },
  {
    id: "rsvp",
    type: "rsvp",
    enabled: true,
    order: 6,
    content: {
      title: "CONFIRMARE PREZENȚĂ",
      deadline: "20 Iunie 2026",
      description: "Vă rugăm confirmați prezența până la",
    },
    style: {},
  },
  {
    id: "footer",
    type: "footer",
    enabled: true,
    order: 7,
    content: {
      topText: "Wedding Day",
      message: "Cu dragoste,",
    },
    style: {},
  },
];

export const DEFAULT_INVITATION_CONTENT: InvitationContent = {
  groomName: "DENIS",
  brideName: "NAOMI",
  weddingDate: "05/07/2026",
  weddingDateDisplay: "5 Iulie 2026",
  sections: DEFAULT_SECTIONS,
  theme: DEFAULT_THEME,
};

export const SECTION_LABELS: Record<string, string> = {
  hero: "Hero / Save the Date",
  gallery: "Galerie Foto",
  message: "Mesaj Invitație",
  timeline: "Programul Zilei",
  dressCode: "Dress Code",
  locations: "Locații",
  rsvp: "Confirmare Prezență",
  footer: "Footer",
};
