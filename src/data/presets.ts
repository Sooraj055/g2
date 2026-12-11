// Fictional test couples used to prove the template is fully data-driven.
// Activate with ?preset=couple2 / ?preset=couple3. Delete this file for production if you like.
import type { WeddingData } from './types'
import base from './weddingData'

const img = (n: string) => `/images/${n}`

export const couple2: WeddingData = {
  ...base,
  meta: { pageTitle: 'Bartholomew & Anastasia', language: 'en', timeZone: 'America/New_York' },
  couple: { ...base.couple, groomName: 'Bartholomew', brideName: 'Anastasia', groomFull: 'Bartholomew Oyelaran', brideFull: 'Anastasia Kowalczyk-Reyes', initials: 'B&A', familiesLine: 'With joy in their hearts', invitationLine: 'Invite you to their wedding celebration', introMessage: 'Join us for an evening beneath the maples.' },
  wedding: { ...base.wedding, description: 'An evening beneath the maples.', date: '2028-10-14T16:00:00-04:00', venueName: 'The Hollingsworth Conservatory', venueCity: 'Hudson, New York', venueAddress: '12 Orchard Lane, Hudson, NY 12534', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hudson+NY+Conservatory' },
  welcome: { ...base.welcome, lines: ['invite you to share in their joy as they', 'unite in marriage.'], body: 'Join us for an evening of music, laughter and autumn light.' },
  quote: { ...base.quote, headline: 'Thank you for being part of our story.', lines: ['Your love has carried us.', 'See you on the dance floor.'], scratchPhoto: img('couple-photo-2.svg') },
  events: [{ ...base.events[0], venueName: 'The Hollingsworth Conservatory', locality: 'Orchard Lane', city: 'Hudson, New York', address: '12 Orchard Lane', addressLine2: 'Hudson, NY 12534', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hudson+NY+Conservatory', start: '2028-10-14T16:00:00-04:00', end: '2028-10-14T23:30:00-04:00' }],
  dressCode: { ...base.dressCode, code: 'Cocktail Attire', text: 'Rich autumn tones are welcome. Flat shoes are advised for the garden path.' },
  program: { ...base.program, items: base.program.items.map((i, k) => ({ ...i, time: ['3:30 PM', '4:00 PM', '5:00 PM', '6:30 PM', '8:30 PM', '9:00 PM'][k] })) },
  gifts: { ...base.gifts, account: 'US00 0000 0000 0000', accountHolder: 'Routing: 000000000' },
  travel: { ...base.travel, text: 'The nearest airport is Albany International (ALB, ~40 min).', hotel: { ...base.travel.hotel, name: 'The Inn at Maple Hill', addressLine1: '4 Maple Hill Road', addressLine2: 'Hudson, NY 12534', blockDates: 'October 13 – 15, 2028', rates: ['King room — $240 per night', 'Suite — $360 per night'], bookingCode: 'BARTANA28', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Inn+at+Maple+Hill+Hudson+NY', extra: 'Breakfast included · 5 minutes from the venue' } },
  rsvp: { ...base.rsvp, deadline: '2028-09-14T23:59:00-04:00' },
  contact: { name: 'Bartholomew & Anastasia', email: 'rsvp@bartholomew-anastasia.example', phone: '+1 518 555 0142' },
  footerText: 'With love, Bartholomew & Anastasia',
  images: { ...base.images, coupleImage: img('couple-photo-2.svg') },
}

export const couple3: WeddingData = {
  ...base,
  meta: { pageTitle: 'Li & Jo', language: 'en', timeZone: 'Asia/Tokyo' },
  couple: { ...base.couple, introMessage: 'Join us in Kyoto.', groomName: 'Jo', brideName: 'Li', groomFull: 'Jo Tanaka', brideFull: 'Li Wei', initials: 'L&J', familiesLine: 'Together with our parents', invitationLine: 'Request your company at our wedding' },
  wedding: { ...base.wedding, description: 'A winter wedding in Kyoto.', date: '2026-12-31T15:00:00+09:00', venueName: 'Kyoto Garden Hall', venueCity: 'Kyoto, Japan', venueAddress: '1-2 Higashiyama, Kyoto', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kyoto+Higashiyama' },
  quote: { ...base.quote, headline: 'Let’s celebrate!', lines: ['Short and sweet.', 'See you there.'], scratchPhoto: img('couple-photo-2.svg') },
  events: [{ ...base.events[0], venueName: 'Kyoto Garden Hall', locality: 'Higashiyama', city: 'Kyoto', address: '1-2 Higashiyama', addressLine2: 'Kyoto, Japan', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kyoto+Higashiyama', start: '2026-12-31T15:00:00+09:00', end: '2026-12-31T21:00:00+09:00' }],
  welcome: { ...base.welcome, lines: ['are getting married and', 'would love you to be there.'], body: 'A small, joyful gathering. Come as you are.' },
  dressCode: { ...base.dressCode, code: 'Smart Casual', text: 'Comfortable, cheerful and a little bit festive.' },
  program: { ...base.program, items: base.program.items.map((i, k) => ({ ...i, time: ['2:30 PM', '3:00 PM', '4:00 PM', '5:30 PM', '7:30 PM', '8:00 PM'][k] })) },
  gifts: { ...base.gifts, text: 'Your company is all we need. A small contribution to our new home is welcome.', account: 'JP00 0000 0000 0000', accountHolder: 'SWIFT: XXXXJPJT' },
  travel: { ...base.travel, text: 'Fly into Kansai International Airport (KIX, ~75 min).', hotel: { ...base.travel.hotel, name: 'Gion Lantern Inn', addressLine1: '5 Gion-machi', addressLine2: 'Kyoto, Japan', blockDates: 'December 30, 2026 – January 1, 2027', rates: ['Twin room — ¥18,000 per night'], bookingCode: 'LIJO2026', parking: ['Bicycle parking available'], extra: 'Breakfast included · 12 minutes from the hall', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gion+Kyoto' } },
  rsvp: { ...base.rsvp, deadline: '2026-12-01T23:59:00+09:00' },
  contact: { name: 'Li & Jo', email: 'hi@li-jo.example', phone: '+81 90 0000 0000' },
  footerText: 'With love, Li & Jo',
}

export const presets: Record<string, WeddingData> = { couple2, couple3 }
