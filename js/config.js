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
  },

  // The wedding date & Muhurtham — edit here only. Drives the hero, the
  // Date & Time section, the countdown, the closing and the calendar file.
  wedding: {
    dateISO: "2027-02-14T11:00:00+05:30",
    timeZone: "Asia/Kolkata",
    locale: "en-GB",
  },

  // 01 · Hero (the swan-lake painting is used ONLY here)
  hero: {
    eyebrow: "We're getting married",
    button: "Open Invitation",
    image: "public/art/hero.jpg",
  },

  // 02 · Date & Time
  dateTime: {
    image: "public/art/date.jpg",
    imageAlt: "Painted jasmine garland with two gold temple bells",
    eyebrow: "Save the date",
    heading: "The Auspicious Day",
    timeLabel: "Muhurtham",
    message: "Together with our families, we joyfully invite you to share in our sacred beginning.",
    calendarLabel: "Add to Calendar",
  },

  // 03 · Venue
  venue: {
    eyebrow: "The venue",
    image: "public/art/venue.jpg",       // swap for a venue photograph if you like
    imageAlt: "Painted palace overlooking a lake garden",
    name: "The Lake Palace Gardens",
    addressLines: ["Lake Pichola Promenade", "Udaipur, Rajasthan 313001", "India"],
    mapQuery: "Lake Pichola, Udaipur, Rajasthan",   // used for directions
    // Optional: override with a full link, e.g. a Google Maps share URL
    directionsUrl: "",
    directionsLabel: "Get Directions",
  },

  // 04 · Countdown / Closing
  closing: {
    eyebrow: "Until we say I do",
    doneMessage: "Today, we celebrate. Welcome.",
    labels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
    message: "With full hearts, we look forward to celebrating with the people we love most.",
    image: "public/art/closing.jpg",
    imageAlt: "Gold feathers and wisteria",
    footer: "Made with ♡ by Swara",
  },

  // Music — leave src empty to hide the control
  music: {
    src: "",                    // e.g. "public/audio/song.mp3"
    volume: 0.5,
    autoplayOnOpen: true,       // starts when "Open Invitation" is pressed
    label: "Music",
  },
};
