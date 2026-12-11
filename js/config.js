/* ==========================================================================
   LAC D'AMOUR — WEDDING INVITATION · CENTRAL CONFIGURATION
   Everything wedding-specific lives here. Edit this file only; no component
   contains hard-coded names, dates, venues, images or copy.
   Image paths are relative to index.html.
   ========================================================================== */

export const config = {
  meta: {
    title: "Aarya & Rohan — Wedding Invitation",
    language: "en",
  },

  couple: {
    partnerOne: "Aarya",
    partnerTwo: "Rohan",
    initials: "A & R",          // engraved on the wax seal
    familiesLine: "Together with their families",
  },

  // The main wedding date — also the countdown target.
  wedding: {
    dateISO: "2027-02-14T11:00:00+05:30",
    displayDate: "14 February 2027",
    displayTime: "11:00 AM",
  },

  // 01 · Opening screen (the swan-lake hero is used ONLY here)
  opening: {
    caption: "Tap the seal to open",
    eyebrow: "We're getting married",
    button: "Open Invitation",
    heroImage: "public/art/hero.jpg",
    sealColor: ["#E8D199", "#B8975A", "#7E5F2C"],   // light, mid, shadow
  },

  // 02 · Welcome / couple introduction
  welcome: {
    image: "public/art/welcome.jpg",
    imageAlt: "Watercolour peony with a gold feather",
    eyebrow: "Together with their families",
    heading: "With joy in our hearts",
    message: [
      "We invite you to celebrate the beginning of our forever, a weekend of blessings, music, colour and love.",
      "Your presence, near or far, is the loveliest gift we could ask for.",
    ],
  },

  // 03 · Our story — edit, add or remove entries freely
  story: {
    eyebrow: "How it began",
    heading: "Our Story",
    entries: [
      {
        date: "2021",
        title: "The First Letter",
        text: "It began with a handwritten note slipped between the pages of a borrowed book, and a reply that took three days to write.",
        image: "public/art/story-letter.jpg",
      },
      {
        date: "2023",
        title: "Sunday Mornings",
        text: "Two cups of chai, one window seat. Somewhere between the second refill and the last page, we stopped counting hours.",
        image: "public/art/story-tea.jpg",
      },
      {
        date: "2025",
        title: "The Promise",
        text: "Among the blossoms of his grandmother's garden, one small velvet box and a very quiet, very certain yes.",
        image: "public/art/story-ring.jpg",
      },
    ],
  },

  // 04 · Events — each card: tint, illustration, and details
  events: {
    eyebrow: "The celebrations",
    heading: "Wedding Events",
    items: [
      {
        name: "Haldi",
        date: "12 February 2027",
        time: "10:30 AM",
        venue: "Villa Lakeside Terrace",
        description: "Sunlit morning blessings with turmeric, marigolds and music.",
        image: "public/art/event-haldi.jpg",
        tint: "#F6E9C4",
      },
      {
        name: "Mehendi",
        date: "12 February 2027",
        time: "4:00 PM",
        venue: "The Orangery Gardens",
        description: "An afternoon of intricate henna, mint tea and soft melodies.",
        image: "public/art/event-mehendi.jpg",
        tint: "#E3E8D6",
      },
      {
        name: "Wedding Ceremony",
        date: "14 February 2027",
        time: "11:00 AM",
        venue: "The Lake Palace Gardens",
        description: "Sacred vows beneath floral garlands, beside the water.",
        image: "public/art/event-ceremony.jpg",
        tint: "#F5DFD9",
      },
      {
        name: "Reception",
        date: "14 February 2027",
        time: "7:30 PM",
        venue: "Grand Salon & Pier",
        description: "Candlelit dinner, champagne toasts and dancing under the stars.",
        image: "public/art/event-reception.jpg",
        tint: "#DDE5EA",
      },
    ],
  },

  // 05 · Venue
  venue: {
    eyebrow: "The venue",
    heading: "Where we'll be",
    image: "public/art/venue.jpg",
    imageAlt: "Painted palace overlooking a lake garden",
    name: "The Lake Palace Gardens",
    addressLines: ["Lake Pichola Promenade", "Udaipur, Rajasthan 313001", "India"],
    dateLine: "14 February 2027 · 11:00 AM",
    mapQuery: "Lake Pichola, Udaipur, Rajasthan",   // used for map + directions
    // Optional: override with a full link, e.g. a Google Maps share URL
    directionsUrl: "",
    directionsLabel: "Get Directions",
    calendarLabel: "Add to Calendar",
  },

  // 06 · Countdown
  countdown: {
    eyebrow: "Until we say I do",
    doneMessage: "Today, we celebrate. Welcome.",
    labels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
  },

  // 07 · Gallery — replace the files in public/gallery or change paths/captions.
  gallery: {
    eyebrow: "Moments",
    heading: "A few of our favourite days",
    photos: [
      { src: "public/gallery/photo-1.svg", alt: "Aarya and Rohan", caption: "Jaipur, 2022", shape: "arch" },
      { src: "public/gallery/photo-2.svg", alt: "Aarya and Rohan", caption: "Monsoon walk", shape: "soft" },
      { src: "public/gallery/photo-3.svg", alt: "Aarya and Rohan", caption: "Her favourite cafe", shape: "soft" },
      { src: "public/gallery/photo-4.svg", alt: "Aarya and Rohan", caption: "The proposal", shape: "arch" },
      { src: "public/gallery/photo-5.svg", alt: "Aarya and Rohan", caption: "Family dinner", shape: "soft" },
      { src: "public/gallery/photo-6.svg", alt: "Aarya and Rohan", caption: "Pre-wedding shoot", shape: "oval" },
    ],
  },

  // 08 · Closing
  closing: {
    image: "public/art/closing.jpg",
    imageAlt: "Gold feathers and wisteria",
    eyebrow: "With all our love",
    heading: "Thank you",
    message: [
      "Every blessing, every message and every mile travelled means more than we can say.",
      "We can't wait to celebrate with you.",
    ],
  },

  // 09 · Footer
  footer: {
    text: "Made with ♡ by Swara",
  },

  // Navigation (shown after the invitation opens)
  nav: [
    { id: "welcome", label: "Welcome" },
    { id: "story", label: "Our Story" },
    { id: "events", label: "Events" },
    { id: "venue", label: "Venue" },
    { id: "gallery", label: "Gallery" },
  ],

  // Music — leave src empty to hide the control
  music: {
    src: "",                    // e.g. "public/audio/song.mp3"
    volume: 0.5,
    autoplayOnOpen: true,
    label: "Music",
  },
};
