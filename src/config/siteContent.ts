export const siteContent = {
  // ─── Couple Info ───
  groomName: "DENIS",
  brideName: "NAOMI",
  weddingDate: "05/07/2026",
  weddingDateDisplay: "5 Iulie 2026",

  // ─── Hero ───
  hero: {
    subtitle: "SAVE THE DATE",
    couplePhoto: "/placeholder.svg",
    quote:
      "Cu dragoste vă invităm să ne fiți alături în cea mai frumoasă zi din viața noastră…",
  },

  // ─── Gallery ───
  gallery: {
    title: "GALERIE FOTO",
    photos: [
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
      "/placeholder.svg",
    ],
  },

  // ─── Invitation Message ───
  invitation: {
    title: "DRAGI INVITAȚI",
    message:
      "Ne bucurăm să împărtășim cu voi această zi specială. Prezența voastră înseamnă enorm pentru noi și ne dorim ca împreună să creăm amintiri de neuitat. Vă așteptăm cu drag!",
    atmospherePhoto: "/placeholder.svg",
  },

  // ─── Timeline ───
  timeline: {
    title: "PROGRAMUL ZILEI",
    events: [
      { time: "12:00", title: "Sosirea invitaților", description: "Welcome", icon: "wine" as const },
      { time: "13:00", title: "Slujba la biserică", description: "Ceremonia religioasă", icon: "church" as const },
      { time: "15:00", title: "Masa la restaurant", description: "Recepția", icon: "restaurant" as const },
      { time: "20:00", title: "Tort", description: "Momentul dulce", icon: "cake" as const },
      { time: "22:00", title: "Petrecere", description: "Afterparty", icon: "party" as const },
    ],
  },

  // ─── Dress Code ───
  dressCode: {
    title: "DRESS CODE",
    description: "Vă rugăm să respectați paleta cromatică pentru a crea o atmosferă armonioasă.",
    swatches: ["#4F6B5A", "#7A8E7F", "#B5C4B1", "#F6F1E8", "#E9E1D6", "#D8D1C6"],
  },

  // ─── Locations ───
  locations: {
    title: "LOCAȚIE",
    church: {
      name: "Biserica Sf. Nicolae",
      address: "Strada Principală nr. 12, București",
      time: "13:00",
      photo: "/placeholder.svg",
      mapsLink: "https://maps.google.com/?q=Biserica+Sf+Nicolae+Bucuresti",
      wazeLink: "https://waze.com/ul?q=Biserica+Sf+Nicolae+Bucuresti",
    },
    restaurant: {
      name: "Restaurant La Noi",
      address: "Bulevardul Unirii nr. 45, București",
      time: "15:00",
      photo: "/placeholder.svg",
      mapsLink: "https://maps.google.com/?q=Restaurant+La+Noi+Bucuresti",
      wazeLink: "https://waze.com/ul?q=Restaurant+La+Noi+Bucuresti",
    },
  },

  // ─── RSVP ───
  rsvp: {
    title: "CONFIRMARE PREZENȚĂ",
    deadline: "20 Iunie 2026",
    description: "Vă rugăm confirmați prezența până la",
  },

  // ─── Footer ───
  footer: {
    topText: "Wedding Day",
    message: "Cu dragoste,",
  },
};
