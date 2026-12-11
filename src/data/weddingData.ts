/**
 * ============================================================
 *  WEDDING DATA: the ONLY file you edit to make a new wedding.
 * ============================================================
 *  - Text, dates, venues, links, music, images: all live here.
 *  - Dates are ISO strings with a UTC offset. Every displayed date/time and the
 *    countdown are derived from them, so change them once.
 *  - Images: put your file in /public/images (or use a full https:// URL) and
 *    change the path below. No component needs editing.
 *  - To preview a different couple without editing this file, open the site with
 *    ?preset=couple2 or ?preset=couple3 (see ./presets.ts).
 */
import type { WeddingData } from './types'

const img = (name: string) => `/images/${name}`

export const weddingData: WeddingData = {
  meta: { pageTitle: 'Alba & Felipe | Wedding Invitation', language: 'en', timeZone: 'Europe/Madrid' },

  couple: {
    groomName: 'Felipe',
    brideName: 'Alba',
    groomFull: 'Felipe Navarro Ruiz',
    brideFull: 'Alba Martín Vidal',
    initials: 'A&F',
    familiesLine: 'Together with their families',
    invitationLine: 'Request the honour of your presence',
    introMessage: 'We hope you will join us to celebrate a day full of love, laughter and dancing — it wouldn’t be the same without you.',
  },

  wedding: {
    date: '2027-05-23T17:30:00+02:00',
    venueName: 'La Baronia',
    venueCity: 'Barcelona, Spain',
    venueAddress: 'Carretera de Caldes, km 14,4, 08182 Sant Feliu de Codines, Barcelona',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La+Baronia+Sant+Feliu+de+Codines',
    description: 'A day full of love, laughter and dancing.',
  },

  welcome: {
    title: 'Welcome',
    lines: ['request the honor of your presence as they', 'exchange vows of marriage.'],
    body: 'We hope you will join us to celebrate a day full of love, laughter and dancing — it wouldn’t be the same without you.',
  },

  countdown: { title: 'Countdown', untilPrefix: 'Until', labels: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' } },

  quote: {
    headline: 'We’re so happy to celebrate this day with you.',
    lines: ['Having you with us means the world.', 'We can’t wait to welcome you.'],
    scratchLabel: 'Scratch to reveal',
    scratchPhoto: img('couple-photo.svg'),
  },

  events: [
    {
      id: 'ceremony',
      title: 'Ceremony & Reception',
      kicker: 'Where we celebrate',
      venueName: 'La Baronia',
      locality: 'Sant Feliu de Codines',
      city: 'Barcelona',
      address: 'Carretera de Caldes, km 14,4',
      addressLine2: '08182 Sant Feliu de Codines, Barcelona',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=La+Baronia+Sant+Feliu+de+Codines',
      description: 'Ceremony followed by dinner and dancing.',
      image: img('venue-illustration.webp'),
      frameImage: img('venue-frame.webp'),
      start: '2027-05-23T17:30:00+02:00',
      end: '2027-05-24T01:00:00+02:00',
    },
  ],

  dressCode: { title: 'Dress Code', code: 'Black Tie', text: 'We kindly ask our guests to wear formal evening attire — a tuxedo or dark suit for gentlemen, and a long or elegant cocktail dress for ladies.' },

  program: {
    title: 'Program',
    kickerLines: ['This will be the order', 'of the day'],
    items: [
      { icon: 'arrival', title: 'Guest Arrival', time: '5:00 PM' },
      { icon: 'ceremony', title: 'Ceremony', time: '5:30 PM' },
      { icon: 'cocktail', title: 'Cocktail Hour', time: '6:30 PM' },
      { icon: 'dinner', title: 'Dinner', time: '8:00 PM' },
      { icon: 'dance', title: 'First Dance', time: '10:00 PM' },
      { icon: 'party', title: 'Party', time: '10:30 PM' },
    ],
  },

  gifts: {
    title: 'Gifts',
    kickerLines: ['Your presence', 'is the greatest gift'],
    text: 'If you would like to give us a gift, we have set up an account. Any contribution towards our honeymoon and our new life together is received with immense gratitude.',
    account: 'ES00 0000 0000 0000 0000 0000',
    accountHolder: 'BIC: XXXX XXX XXX',
  },

  travel: {
    title: 'Travel & Stay',
    text: 'We recommend flying into Barcelona–El Prat Airport (BCN, ~45 min).',
    hotel: {
      kicker: 'Our recommendation',
      name: 'Hotel El Roure Blanc',
      addressLine1: 'Carrer del Roure 8',
      addressLine2: '08182 Sant Feliu de Codines, Barcelona',
      blockDatesLabel: 'Block dates',
      blockDates: 'May 22 – 24, 2027',
      ratesLabel: 'Rates',
      rates: ['Double room — €110 per night', 'Suite — €160 per night'],
      bookingCodeLabel: 'Booking code',
      bookingCode: 'ALBAFELIPE27',
      bookingNote: 'Quote this code when booking by phone or email',
      parkingLabel: 'Parking',
      parking: ['Free private parking for guests', 'EV charging points available on site'],
      extra: 'Breakfast included · 10 minutes from La Baronia',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+El+Roure+Blanc+Sant+Feliu+de+Codines',
      mapsLabel: 'Google Maps',
    },
  },

  rsvp: {
    title: 'RSVP',
    deadlineLabel: 'Kindly respond by',
    deadline: '2027-04-23T23:59:00+02:00',
    fields: {
      nameLabel: 'Full name *', namePlaceholder: 'Enter your full name',
      attendLabel: 'Will you be attending? *', yes: 'Joyfully accepts', no: 'Regretfully declines',
      messageLabel: 'A personal message for the couple', messagePlaceholder: 'Share a wish, a memory, or anything you’d like us to read…',
      submit: 'Send', thanks: 'Thank you! Your reply has been received.',
    },
  },

  contact: { name: 'Alba & Felipe', email: 'hello@example.com', phone: '+34 600 000 000' },
  footerText: 'With love, Alba & Felipe',
  music: { url: '', autoplay: false },   // e.g. '/audio/song.mp3'; leave '' for no music

  images: {
    heroImage: img('hero-frame.webp'),
    heroBackground: img('glass-texture.jpg'),
    envelopeLeft: img('envelope-left.webp'),
    envelopeRight: img('envelope-right.webp'),
    envelopeSeal: img('seal.webp'),
    coupleImage: img('couple-photo.svg'),
    galleryImages: [img('couple-photo.svg')],
    countdownOrnament: img('hourglass.webp'),
    countdownFlourish: img('flourish.svg'),
    welcomeBotanicalLeft: img('botanical.webp'),
    welcomeBotanicalRight: img('botanical.webp'),
    dressCodeImage: img('dress-code.webp'),
    garland: img('garland.webp'),
    giftImage: img('gift.webp'),
    travelImage: img('car.webp'),
    hotelIllustration: img('gazebo.webp'),
    rsvpTopImage: img('rsvp-top.webp'),
    programTrail: img('pour.webp'),
    programEnd: '',   // optional: the champagne pour image already includes the glass
    backgroundTexture: img('paper.svg'),
    sectionDivider: img('flourish.svg'),
    quoteOrnament: img('quote-roses.webp'),
    scratchFrame: img('oval-frame.webp'),
  },

  labels: { discover: 'Discover', openInMaps: 'Open in Maps', addToCalendar: 'Add to Calendar', scrollHint: 'Discover', tapToOpen: 'Tap to open' },
}

export default weddingData
