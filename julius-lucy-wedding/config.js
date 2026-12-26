/**
 * Julius & Lucy — Digital Wedding Invitation Configuration
 * ---------------------------------------------------------
 * Edit any value below to easily swap photos, update dates,
 * change venue links, or update bank details without touching
 * the layout or stylesheet.
 */
window.WEDDING_CONFIG = {
  // Audio background track (drop your file right next to index.html)
  audio: {
    src: "oceans.mp3",
    volume: 0.35,
  },

  // Couple photos for the full-screen hero slideshow (4–5 recommended).
  // Replace with your own local file paths (e.g. "images/photo-1.jpg") or URLs.
  slideshow: {
    intervalMs: 5000,
    photos: [
      {
        src: "images/julius-lucy-3.jpg",
        alt: "Julius and Lucy standing hand in hand framed by burgundy and ivory flowers",
      },
      {
        src: "images/julius-lucy-2.jpg",
        alt: "Julius and Lucy seated together in traditional burgundy attire",
      },
      {
        src: "images/julius-lucy-1.jpg",
        alt: "Julius smiling lovingly down at Lucy in traditional burgundy attire and coral beads",
      },
      {
        src: "images/julius-lucy-4.jpg",
        alt: "Intimate close-up portrait of Julius and Lucy smiling together",
      },
    ],
  },

  // Couple & Hero Details
  couple: {
    first: "Julius",
    second: "Lucy",
    heroTagline: "JOIN US AS WE TIE THE KNOT",
    heroDate: "Monday, 29th March 2027",
    hashtag: "#JuLu2027",
  },

  // Event & Venue Cards
  venues: [
    {
      id: "church",
      eyebrow: "CHURCH SERVICE",
      title: "Faith on the Rock Intl Ministry",
      date: "Monday, 29th March 2027",
      time: "10:00 AM",
      location: "Faith on the Rock Intl Ministry, Nyanya Gwandara, Abuja",
      mapsUrl: "https://maps.app.goo.gl/oid4TxkM8VnKBRaW7?g_st=ic",
    },
    {
      id: "reception",
      eyebrow: "RECEPTION",
      title: "Joyous Hotels & Suites",
      date: "Monday, 29th March 2027",
      time: "2:00 PM",
      location: "Joyous Hotels and Suites, Nyanya, Abuja",
      mapsUrl: "https://maps.app.goo.gl/WV9dqNWo37fnMeF58?g_st=ic",
    },
  ],

  // Countdown Target (ISO 8601 with GMT+1 timezone offset for Abuja / WAT)
  countdown: {
    targetIso: "2027-03-29T10:00:00+01:00",
    passedMessage: "Happily Married!",
  },

  // RSVP Contacts
  rsvp: [
    {
      name: "Sunday",
      displayPhone: "0813-814-6007",
      tel: "08138146007",
    },
  ],

  // Schedule of Events Timeline
  schedule: [
    {
      time: "10:00 AM",
      title: "Church Service",
      note: "Faith on the Rock Intl Ministry",
    },
    {
      time: "2:00 PM",
      title: "Reception",
      note: "Joyous Hotels & Suites — Let the party begin!",
    },
  ],

  // Dress Code Swatches
  dressCode: {
    label: "Dress Code:",
    colors: [
      { name: "Beige", hex: "#F5F0E6", bordered: true },
      { name: "Burgundy", hex: "#722F37", bordered: false },
      { name: "Coffee Brown", hex: "#4B3621", bordered: false },
    ],
  },

  // Gift Box Bank Details
  gift: {
    eyebrow: "GIFT BOX",
    bankName: "Stanbic IBTC",
    accountName: "JULIUS & LUCY",
    accountNumber: "0077090008",
  },
};
