// Shape of all wedding-specific content. Components read ONLY from this.
export interface ProgramItem { icon: 'arrival' | 'ceremony' | 'cocktail' | 'dinner' | 'dance' | 'party'; title: string; time: string }

export interface WeddingEvent {
  id: string
  title: string            // e.g. "Ceremony & Reception"
  kicker: string           // small caps line under title
  venueName: string
  locality: string         // lines shown under venue name
  city: string
  address: string
  addressLine2: string
  mapsUrl: string
  description?: string
  image: string            // illustration shown at bottom of the frame
  frameImage: string       // stained-glass frame
  start: string; end: string       // ISO with offset: drives displayed date, time and "Add to calendar"
}

export interface WeddingData {
  meta: { pageTitle: string; language: string; timeZone: string }
  couple: {
    groomName: string; brideName: string
    groomFull: string; brideFull: string
    initials: string                 // envelope seal, e.g. "A&F"
    familiesLine: string             // "Together with their families"
    invitationLine: string           // "Request the honour of your presence"
    introMessage: string
  }
  wedding: {
    date: string                     // ISO with offset. Drives countdown AND every displayed date/time
    venueName: string
    venueCity: string
    venueAddress: string
    mapsUrl: string
    description: string
  }
  welcome: { title: string; lines: string[]; body: string }
  countdown: { title: string; untilPrefix: string; labels: { days: string; hours: string; minutes: string; seconds: string } }
  quote: { headline: string; lines: string[]; scratchLabel: string; scratchPhoto: string }
  events: WeddingEvent[]
  dressCode: { title: string; code: string; text: string }
  program: { title: string; kickerLines: [string, string]; items: ProgramItem[] }
  gifts: { title: string; kickerLines: [string, string]; text: string; account: string; accountHolder: string }
  travel: { title: string; text: string; hotel: { kicker: string; name: string; addressLine1: string; addressLine2: string; blockDatesLabel: string; blockDates: string; ratesLabel: string; rates: string[]; bookingCodeLabel: string; bookingCode: string; bookingNote: string; parkingLabel: string; parking: string[]; extra: string; mapsUrl: string; mapsLabel: string } }
  rsvp: { title: string; deadlineLabel: string; deadline: string; fields: { nameLabel: string; namePlaceholder: string; attendLabel: string; yes: string; no: string; messageLabel: string; messagePlaceholder: string; submit: string; thanks: string } }
  contact: { name: string; email: string; phone: string }
  footerText: string
  music: { url: string; autoplay: boolean }
  images: {
    heroImage: string; heroBackground: string; envelopeLeft: string; envelopeRight: string; envelopeSeal: string
    coupleImage: string
    galleryImages: string[]
    countdownOrnament: string; countdownFlourish: string
    welcomeBotanicalLeft: string; welcomeBotanicalRight: string
    dressCodeImage: string
    garland: string
    giftImage: string
    travelImage: string; hotelIllustration: string
    rsvpTopImage: string
    programTrail: string; programEnd: string
    backgroundTexture: string
    sectionDivider: string
    quoteOrnament: string; scratchFrame: string
  }
  labels: { discover: string; openInMaps: string; addToCalendar: string; scrollHint: string; tapToOpen: string }
}
