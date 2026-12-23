export type PhotoShape = "tall" | "wide" | "square";

export interface Photo {
  src?: string;
  driveId?: string;
  alt: string;
  caption?: string;
  shape: PhotoShape;
}

export interface MemoryYear {
  year: string;
  title: string;
  note?: string;
  photos: Photo[];
}

export interface Film {
  title: string;
  year?: string;
  duration?: string;
  src?: string;
  youtubeId?: string;
  driveId?: string;
  poster?: string;
  feature?: boolean;
}

export interface MenuItem {
  name: string;
  description?: string;
  tag?: string;
}

export interface ProgrammeItem {
  time?: string;
  /** 24-hour start time in Lagos time, e.g. "13:30". Drives the Now & Next section. */
  at?: string;
  title: string;
  kind?: string;
  note?: string;
}

export interface ProgrammeDay {
  day: string;
  date: string;
  /** Calendar date, e.g. "2026-12-24". */
  iso: string;
  weekday: string;
  name: string;
  line: string;
  items: ProgrammeItem[];
}

export interface SiteConfig {
  name: string;
  shortName: string;
  url: string;
  description: string;
  host: string;
  patriarch: string;
  event: { start: string; end: string; displayDates: string; shortDates: string };
  hero: { tagline: string; subcopy: string; invitation: string };
  motto: { text: string; translation: string; label: string };
  rsvp: {
    googleFormUrl: string;
    deadline: string;
    displayDeadline: string;
    shortDeadline: string;
    forceClosed: boolean;
    closedMessage: string;
  };
  info: {
    venue: string;
    city: string;
    dressCode: string;
    contactName: string;
    contactPhone: string;
    contactEmail: string;
    directions: { name: string; url: string }[];
  };
  shareAlbum: { url: string; qr: string; title: string; line: string };
  /** Full-screen greetings on given Lagos dates (YYYY-MM-DD). */
  greetings: { date: string; eyebrow: string; title: string; message: string; party?: boolean }[];
  /** Falling snow across the whole site. */
  snow: boolean;
  memories: MemoryYear[];
  films: Film[];
  menu: { status: string; categories: { name: string; items: MenuItem[] }[] };
  programme: ProgrammeDay[];
  programmeSlots: string[];
  music: { src: string; title: string };
  social: { label: string; url: string }[];
}
