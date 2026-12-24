/**
 * ============================================================================
 *  ODUTOLA CHRISTMAS 2026 — CENTRAL CONFIGURATION
 * ============================================================================
 *  Every date, link, photo, video, menu item and programme entry on the site
 *  is read from this one file. Components never hardcode event content.
 *
 *  Quick checklist before launch:
 *   [ ] rsvp.googleFormUrl          ← paste the Google Form link
 *   [ ] memories[].photos           ← add photos (see /public/memories/README.md)
 *   [ ] films                       ← add video montages
 *   [ ] menu[].items                ← add dishes once the menu is final
 *   [ ] programme[].items           ← add activities once the programme is final
 *   [ ] info.venue / dressCode ...  ← fill in event details
 *   [ ] motto.translation           ← optional English rendering of the motto
 * ============================================================================
 */

import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Odutola Christmas 2026",
  shortName: "OC26",
  /**
   * The live address — WhatsApp/Facebook/X need it to find the share image.
   * Set NEXT_PUBLIC_SITE_URL (e.g. https://odutolachristmas.com) in your host's
   * environment variables. On Vercel it is detected automatically if not set.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  description:
    "Three Days. One Family. A Lifetime of Memories. The official Christmas celebration of the family of Chief Dr. Timothy Adeola Odutola — December 24–26, 2026.",
  host: "The Family of Chief Dr. Timothy Adeola Odutola Christmas Planning Committee",
  patriarch: "Chief Dr. Timothy Adeola Odutola",

  /** All times are Lagos time (WAT, UTC+01:00). */
  event: {
    start: "2026-12-24T00:00:00+01:00", // countdown target
    end: "2026-12-26T23:59:59+01:00",
    displayDates: "December 24 — 26, 2026",
    shortDates: "24 · 25 · 26 December",
  },

  hero: {
    tagline: "Three Days. One Family. A Lifetime of Memories.",
    subcopy: "Where generations gather, memories come alive, and family remains everything.",
    invitation: "proudly invites you to celebrate.",
  },

  motto: {
    text: "Àìtàn ko kọ'lẹ̀kílẹ",
    // Leave empty to show the motto on its own. Add an English rendering here
    // if the family would like one displayed beneath it.
    translation: "",
    label: "The Family Motto",
  },

  rsvp: {
    /** ← PASTE THE GOOGLE FORM LINK HERE. Until set, buttons show "link coming soon". */
    googleFormUrl: "https://bit.ly/4jmrmz9",
    deadline: "2026-12-18T23:59:59+01:00",
    displayDeadline: "December 18, 2026",
    /** Short form for the nav button and floating RSVP pill. */
    shortDeadline: "Dec 18",
    /** Set to true to close RSVPs manually before the deadline. Closes automatically after it. */
    forceClosed: false,
    closedMessage: "RSVPs are now closed. We look forward to celebrating with everyone!",
  },

  /** Event information. Empty strings render as "To be announced". */
  info: {
    venue: "Onibudo House",
    city: "Ijebu-Ode",
    dressCode: "",
    contactName: "Mr. Ayoola",
    contactPhone: "0803 482 0020",
    contactEmail: "",
    directions: [
      { name: "Onibudo House", url: "https://maps.app.goo.gl/X5mK1PGPt3xpHMTj9" },
      { name: "Adeola Odutola Anglican Church", url: "https://maps.app.goo.gl/5vRkPmQ5hvqyCxM59" },
    ],
  },

  /**
   * MEMORIES — one entry per year, newest first.
   * Photo `src` can be:
   *   • a local path:        "/memories/2025/dinner-01.jpg"   (recommended)
   *   • a Google Drive file: { driveId: "1AbC..." }             (file must be shared "Anyone with the link")
   * Leave `src` and `driveId` empty to show a clearly-labelled placeholder frame.
   * `shape` controls the frame in the editorial grid: "tall" | "wide" | "square".
   */
  greetings: [
    {
      date: "2026-12-24",
      eyebrow: "Christmas Eve · Day One",
      title: "It's D-Day!",
      message: "The wait is over. We're so excited to have you, and we're looking forward to seeing everyone at Onibudo House. Welcome home.",
    },
    {
      date: "2026-12-25",
      eyebrow: "Christmas Day · Day Two",
      title: "Merry Christmas!",
      party: true,
      message: "Merry Christmas from the family of Chief Dr. Timothy Adeola Odutola. May your day be full of joy, good food and the people you love.",
    },
  ],
  snow: true,

  /** Shared Google Photos album where guests add their own photos and videos. Leave url empty to hide the block. */
  shareAlbum: {
    url: "https://photos.app.goo.gl/UXNc6hyVh7YNQmtw9",
    qr: "/brand/share-album-qr.png",
    title: "Help us keep the memories",
    line: "Add the photos and videos you take during our Christmas celebration to our shared Google Photos album.",
  },

  memories: [
    {
      year: "2024",
      title: "Christmas 2024",
      note: "Christmas Day in Ijebu-Ode.",
      photos: [
        { driveId: "1U6MpOjmV_I1NjVJ2nKFpgN6Eu9U-3ivO", alt: "The family together in the hall on Christmas Day 2024", shape: "wide" },
        { driveId: "1jzDp_nE4Fj40iAj_X-MFY5nmjkdOm7Pb", alt: "Family on the church steps after the Christmas service", shape: "tall" },
        { driveId: "1HL-aVr2zirtkDH2tmuPFU7DuRf5oBh2f", alt: "Four women in matching gele outside church", shape: "wide" },
        { driveId: "1sgR-pDygMTdjTUhNy55rnOdQy8SO3MUB", alt: "Three women in matching outfits on a bench", shape: "tall" },
        { driveId: "1X2BGxxd6VPYoGloq0U6SG1KhYnsHipxG", alt: "Two women in gele smiling", shape: "tall" },
        { driveId: "1vYAhFNiVzH6ircW7HD5lS2mVUov-M1rW", alt: "A candle at the Christmas Eve carol service", shape: "square" },
      ],
    },
    {
      year: "2023",
      title: "Christmas 2023",
      note: "Outside Adeola Odutola Anglican Church.",
      photos: [
        { driveId: "1jGt4zdOz22aswcpcFPsDI19sUbxlYsGq", alt: "Family outside church on Christmas Day 2023", shape: "wide" },
      ],
    },
    {
      year: "2022",
      title: "Christmas 2022",
      note: "Christmas Day in Ijebu-Ode.",
      photos: [
        { driveId: "1nAQ-iYCw0VMeSHntQB14PI_2tpdC8ofH", alt: "Family group in blue and teal outfits", shape: "wide" },
        { driveId: "1oHoeHp6FfyuB5rN7gUfBX4bN3HJE8h8c", alt: "Four family members on the church steps", shape: "tall" },
        { driveId: "1e7ilK3wv6tFUwJHoIbKU9pAUcfAlu-iu", alt: "Stained glass windows in the church", shape: "wide" },
        { driveId: "1Wo3ZhT_WZPI-qCa6myJGbb3JtDtm-h70", alt: "Three family members in blue", shape: "tall" },
        { driveId: "1JUVQcqhCsK_OPWxaAVjVqDZutbSy0Xdw", alt: "A couple smiling by the car", shape: "wide" },
        { driveId: "1o535vV-dsI00VKStECRGUYJ6yckUFE6f", alt: "By the statue of Chief Odutola", shape: "square" },
      ],
    },
    {
      year: "2019",
      title: "Christmas 2019",
      note: "Christmas Day in Ijebu-Ode.",
      photos: [
        { driveId: "1R9IMVC3lR1sgBntmuDmncOD429ru7ZTh", alt: "The statue of Chief Odutola", shape: "tall" },
        { driveId: "1Pw-rPBxl5n-w106w_FfOKTNAQ6K4rRaM", alt: "A couple in matching colours", shape: "tall" },
        { driveId: "1Kxg9uFoZLtaRQ_c2iDd7pSB0ibWBsKoM", alt: "Two women in pink", shape: "wide" },
        { driveId: "13opf1D0v6SG9H3Tdr2k7srNB3KaoBehr", alt: "Two family members by the statue", shape: "wide" },
        { driveId: "1puv7OO82OxUhkigPVYB2npy35GcjUM6N", alt: "Smiling in gele", shape: "wide" },
        { driveId: "1gUFJCM1oAnKqM3sl0vMy3x49Ea441_zh", alt: "A portrait in pink lace", shape: "square" },
      ],
    },
    {
      year: "2018",
      title: "Christmas 2018",
      note: "Christmas Day in Ijebu-Ode.",
      photos: [
        { driveId: "1_wgu_YzneoWF9K0zO78O31yyC4WY9840", alt: "The family on the church steps after the Christmas service", shape: "wide" },
        { driveId: "1WM6RrMTAUTD7tK5piudZr2ctBCUQLwVT", alt: "A couple in the church pew", shape: "wide" },
        { driveId: "18aeMbs_GdVTwDcM9SyBnsRPwAXHHDlWC", alt: "A couple at the Christmas service", shape: "wide" },
        { driveId: "13UNRIY0GxE9yOHYGe0ihBfvqI2Qel-PU", alt: "In gele at church", shape: "tall" },
        { driveId: "1qe56WKNEQPUe-v1uKkKTSuJ_LeAYG2rW", alt: "Smiling at the Christmas service", shape: "tall" },
        { driveId: "10l3Ar9Yj43zdLTIJd-w0C1GkoFFDB562", alt: "Two women in gele outside church", shape: "square" },
      ],
    },
    {
      year: "Album",
      title: "From the family album",
      note: "Treasured moments shared by the family, from celebrations across the years.",
      photos: [
        { src: "/memories/family/family-throwback.jpg", alt: "A throwback family photo in matching outfits on the lawn", shape: "wide" },
        { src: "/memories/family/couple-lilac-gele.jpg", alt: "A couple smiling outside, she in a lilac gele", shape: "wide" },
        { driveId: "1959-PcAE3ehgfFzva-PrfEQSUEz_BzHv", alt: "A large family group in matching orange ankara", shape: "wide" },
        { driveId: "1Ez67FwNQmPSOZppQP9tO86B_D89kqrEG", alt: "Two women in matching lilac lace and gele", shape: "tall" },
        { driveId: "1qTocairWGYrj67_h2HDDQnkepmqBqZqR", alt: "Three relatives in matching outfits under a tree", shape: "wide" },
        { driveId: "1PNlMqWtIO8-_mL1jVxh670afSkTVuYmI", alt: "Three women in coral lace and gele", shape: "tall" },
        { driveId: "1abI2v576Jbg3gYLp6sqI8UqjXoyEnBDV", alt: "The family seated together on a bench in matching outfits", shape: "wide" },
        { driveId: "1wHplv6X0f-5md5HnOBctxdbhxQ2xyMcU", alt: "Four relatives dressed up in the garden", shape: "tall" },
        { driveId: "1f-CmMZmHigEDHqxqWfo5nZt59YdB0rnw", alt: "Five women in matching teal and orange ankara", shape: "square" },
        { driveId: "1jPSAeuCGCM1-4-oD3bUejF2QdZScJ6T3", alt: "Two elders in matching blue and white lace", shape: "wide" },
        { driveId: "1Gm5vWCeouWMvHOEmKPQgzF_ZKuk8dwSW", alt: "A smiling selfie of two women in gele", shape: "tall" },
        { driveId: "1RTHH8w0Ih64dcUinyuSsquHa4QHq5V7z", alt: "Three elders in matching pink outfits", shape: "wide" },
      ],
    },
  ],

  /**
   * FILMS — video montages.
   * Use ONE of:
   *   src:      "/videos/montage-2025.mp4"  (self-hosted, best quality)
   *   youtubeId:"dQw4w9WgXcQ"               (unlisted YouTube works well)
   *   driveId:  "1AbC..."                   (Drive preview player; file shared "Anyone with the link")
   * `poster` is an optional still image path.
   */
  films: [
    // Google Drive files in "Christmas Videos - Final", shared "Anyone with the link".
    { title: "Odutola Christmas Mix I", year: "Highlights", driveId: "1Y8_BTfD7JMY9hZLwj7MH25O9qIsq1hQR", feature: true },
    { title: "Throwbacks and 2018", year: "2018", driveId: "12XtzAtKbqHXOGXprooRNncPDfo8WBQD1" },
    { title: "Christmas 2019", year: "2019", driveId: "1cAJIXHUpdAwFnWqdu_7JKhZrOKbOGBc8" },
    { title: "Christmas 2020 to 2024", year: "2020 – 2024", driveId: "1vgiquFBLp6eY7gJWStcKbso7GhwcCrTh" },
    { title: "Christmas 2025", year: "2025", driveId: "1Tq66YhqBSWeymgwab301uwVASMIXwTiC" },
    { title: "Odutola Christmas Mix II", year: "Highlights", driveId: "1Jx0rOhgLZkXyZk2vVnwP5MuE6Do5RDr9" },
    { title: "Odutola Christmas Mix III", year: "Highlights", driveId: "1yqcv2fZ4k0VrRDDzLW_QQOSTiCGq1JdC" },
  ],

  /** MENU — categories are set; items stay empty until the menu is confirmed. */
  menu: {
    status: "The menu is being lovingly curated. Final dishes will be revealed soon.",
    categories: [
      {
        name: "Christmas Eve · Thu 24 Dec",
        items: [
          { name: "Light lunch", description: "Caesar salad · White rice · Buka stew (assorted meat) · Corn on the cob · Fried plantain (dodo)" },
          { name: "Christmas Eve dinner", description: "Pepper soup, goat or catfish · Ikokore · Egusi ijebu with pounded yam · Efo riro with eba · Amala with gbegiri & ewedu · Fried plantain · Peppered assorted meat · White rice & stew · Fish stew · Green salad · Coleslaw" },
          { name: "Snacks", description: "Puff puff · Chin chin" },
        ],
      },
      {
        name: "Christmas Day · Fri 25 Dec",
        items: [
          { name: "Full breakfast", description: "Akara · Ogi · Moi moi · Fried yam · Egg sauce · Fish sauce · Fried plantain · Bread & butter · Pancakes and waffles with toppings · Eggs station · Assorted pastries & croissants · Sausages · Granola, yoghurt & fresh fruit · Freshly squeezed juices · Tea, coffee & hot chocolate" },
          { name: "Christmas lunch", description: "Jollof rice · Fried rice · Ofada rice with ayamase · White rice · Buka stew (assorted meat) · Fried plantain (dodo) · Fried potatoes · Coleslaw · Corn on the cob · Peppered turkey · Grilled & fried fish · Gizdodo · Fried chicken · BBQ chicken · Egg fried rice · Sweet & sour chicken · Beef & broccoli stir fry · Spicy noodles · Pasta bar (bolognese, pesto, tomato) · Caesar salad · Spring rolls" },
          { name: "Onibudo After Dark", tag: "BBQ & Grills", description: "Barbecue and grills · Pepper soup, goat or catfish · White rice & stew · Fried plantain · Boli with groundnut" },
          { name: "Desserts & snacks", description: "Cake · Puff puff · Chin chin · Kokoro & kulikuli · Plantain chips" },
        ],
      },
      {
        name: "Boxing Day · Sat 26 Dec",
        items: [
          { name: "Breakfast", description: "Ogi · Akara · Boiled yam · Egg sauce · Fish sauce · Ewa riro · Corned beef sauce · Plantain, boiled and fried · Bread & butter · Boiled sweet potatoes · Eggs station · Assorted pastries & croissants · Oats and porridge with toppings · Tea, coffee & hot chocolate" },
        ],
      },
      {
        name: "Drinks · All three days",
        items: [
          { name: "Drinks", description: "Water · Zobo · Pineapple & ginger juice · Chapman · Mocktail bar · Malt & soft drinks" },
        ],
      },
    ],
  },

  /**
   * PROGRAMME — add items like:
   *   { time: "6:00 PM", at: "18:00", title: "Carol Night", kind: "Entertainment", note: "" }
   * While `items` is empty, each day shows its placeholder slots.
   */
  programme: [
    {
      day: "01",
      date: "December 24",
      iso: "2026-12-24",
      weekday: "Thursday",
      name: "Christmas Eve",
      line: "The gathering begins.",
      items: [
        { time: "From 1:30 PM", at: "13:30", title: "Light lunch", kind: "Main house dining room" },
        { time: "4:00 PM", at: "16:00", title: "Arrival and family catch-up", kind: "Main house dining room", note: "Drinks and light refreshments while everyone settles in and greets family." },
        { time: "5:30 PM", at: "17:30", title: "Family photos and getting ready", kind: "Main house veranda", note: "The group photo is taken while everyone is together." },
        { time: "6:00 PM", at: "18:00", title: "Grace and Christmas readings", kind: "Main house veranda", note: "Luke 2:1–7 and Luke 2:8–14." },
        { time: "6:10 PM", at: "18:10", title: "Christmas Eve dinner", kind: "Main house veranda" },
        { time: "7:10 PM", at: "19:10", title: "Christmas Eve carols and music", kind: "Main house veranda", note: "O Come, All Ye Faithful · Ding Dong! Merrily on High · Away in a Manger · Long Time Ago · Joy to the World · Silent Night. Carol booklets are provided." },
        { time: "7:40 PM", at: "19:40", title: "Dessert and tea", kind: "Veranda or dining room" },
        { time: "8:15 PM", at: "20:15", title: "Family Christmas film: Angela’s Christmas", kind: "Banqueting hall reception", note: "Served with snacks and popcorn." },
        { time: "From 8:45 PM", at: "20:45", title: "Family time", kind: "Banqueting hall reception", note: "Children head to bed as they get tired." },
      ],
    },
    {
      day: "02",
      date: "December 25",
      iso: "2026-12-25",
      weekday: "Friday",
      name: "Christmas Day",
      line: "The heart of the celebration.",
      items: [
        { time: "8:00 AM", at: "08:00", title: "Family breakfast", kind: "Banqueting hall" },
        { time: "9:40 AM", at: "09:40", title: "Cars leave for church", kind: "Onibudo House", note: "The cars set off together." },
        { time: "10:00 AM", at: "10:00", title: "Christmas service", kind: "Adeola Odutola Anglican Church", note: "Please arrive by 9:45 AM to be seated." },
        { time: "12:00 PM", at: "12:00", title: "Family photographs", kind: "Outside the church", note: "The full family photo first, then photos by generation and household." },
        { time: "After photos", at: "12:30", title: "Prayers at Papa’s graveside", kind: "Church grounds", note: "A short prayer and a moment of remembrance before heading home." },
        { time: "1:30 PM", at: "13:30", title: "Christmas lunch", kind: "Banqueting hall", note: "We begin with grace." },
        { time: "3:00 PM", at: "15:00", title: "Family website presentation", kind: "Banqueting hall reception", note: "The family history and photographs, and how relatives can contribute." },
        { time: "3:25 PM", at: "15:25", title: "Family games", kind: "Banqueting hall", note: "A “Who’s in the photo?” round, then a quiz in mixed-generation teams." },
        { time: "4:45 PM", at: "16:45", title: "Tea and a break", kind: "Banqueting hall", note: "Cards and board games, or time to rest and change." },
        { time: "From 6:00 PM", at: "18:00", title: "Christmas Day BBQ & Grills", kind: "Lawn by the banqueting hall", note: "Welcome drinks and music, then BBQ and grills after dark, with fireworks. Till late. Maximum of 2 guests per person: send your guests' names to Mr. Ayoola by 12 noon on Thursday 24 December. Guests not on the list will not be admitted." },
      ],
    },
    {
      day: "03",
      date: "December 26",
      iso: "2026-12-26",
      weekday: "Saturday",
      name: "Boxing Day",
      line: "One more day together.",
      items: [
        { time: "8:30 AM", at: "08:30", title: "Family breakfast", kind: "Banqueting hall" },
        { time: "9:30 AM", at: "09:30", title: "Tea and coffee", kind: "Banqueting hall reception" },
        { time: "9:45 AM", at: "09:45", title: "Unveiling of the Family Charter Project", kind: "Banqueting hall reception", note: "Why the project is starting, what the charter could cover and how each generation can contribute." },
        { time: "10:30 AM", at: "10:30", title: "Pack up and say goodbyes", kind: "Onibudo House" },
        { time: "11:15 AM", at: "11:15", title: "Departures", kind: "Onibudo House", note: "Departures before lunch." },
      ],
    },
  ],
  programmeSlots: [
    "Activities",
    "Special Moments",
    "Entertainment",
    "Family Activities",
    "Dining Experiences",
    "Other Celebrations",
  ],

  /** Optional background music. Leave src empty and the music toggle is hidden. Always off by default. */
  music: {
    src: "", // e.g. "/audio/carols.mp3"
    title: "",
  },

  /** Optional social links — only those with a URL are shown. */
  social: [
    // { label: "Instagram", url: "https://instagram.com/..." },
  ],
};
