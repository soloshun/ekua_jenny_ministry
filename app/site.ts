/**
 * Central content for the site. Replace the placeholder copy, links and
 * image seeds here as real material becomes available — the rest of the
 * site reads from this file.
 */

export const site = {
  name: "Ekua Jenny",
  fullName: "Ekua Jenny Ministries",
  tagline: "Gospel · Worship · Encounter",
  email: "hello@ekuajenny.com",
  bookingEmail: "bookings@ekuajenny.com",
  phone: "+233 00 000 0000",
  location: "Accra, Ghana",
  socials: [
    { label: "Instagram", handle: "@ekuajenny", href: "https://instagram.com" },
    { label: "YouTube", handle: "Ekua Jenny", href: "https://youtube.com" },
    { label: "Facebook", handle: "Ekua Jenny", href: "https://facebook.com" },
    { label: "TikTok", handle: "@ekuajenny", href: "https://tiktok.com" },
    { label: "Spotify", handle: "Ekua Jenny", href: "https://spotify.com" },
  ],
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Music", href: "#music" },
  { label: "Watch", href: "#watch" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

export const releases = [
  {
    title: "Hymn of Surrender",
    type: "Single",
    year: "2025",
    seed: "ekua-music-1",
  },
  {
    title: "Glory In This Place",
    type: "Live Worship",
    year: "2024",
    seed: "ekua-music-2",
  },
  {
    title: "Mercy Speaks",
    type: "Album",
    year: "2024",
    seed: "ekua-music-3",
  },
  {
    title: "You Remain",
    type: "Single",
    year: "2023",
    seed: "ekua-music-4",
  },
];

export const videos = [
  { title: "Glory In This Place — Live", duration: "6:42", seed: "ekua-vid-1" },
  { title: "Hymn of Surrender — Visualizer", duration: "4:18", seed: "ekua-vid-2" },
  { title: "Worship Encounter, Accra", duration: "11:05", seed: "ekua-vid-3" },
];

export const events = [
  {
    date: "JUL 12",
    year: "2026",
    title: "Night of Worship",
    venue: "Grace Auditorium",
    city: "Accra, GH",
    status: "Tickets",
  },
  {
    date: "AUG 03",
    year: "2026",
    title: "Encounter Conference",
    venue: "Liberty Dome",
    city: "Kumasi, GH",
    status: "Tickets",
  },
  {
    date: "SEP 21",
    year: "2026",
    title: "Praise Experience",
    venue: "Royal Theatre",
    city: "London, UK",
    status: "RSVP",
  },
  {
    date: "OCT 18",
    year: "2026",
    title: "Sunday Worship Special",
    venue: "Cornerstone Center",
    city: "Toronto, CA",
    status: "Free",
  },
];

// Gallery uses grayscale placeholders so the dark, cinematic theme reads well
// before real photography is dropped in. Replace the seeds with /public images.
export const gallery = [
  { seed: "ekua-g1", span: "tall" },
  { seed: "ekua-g2", span: "wide" },
  { seed: "ekua-g3", span: "normal" },
  { seed: "ekua-g4", span: "normal" },
  { seed: "ekua-g5", span: "tall" },
  { seed: "ekua-g6", span: "wide" },
  { seed: "ekua-g7", span: "normal" },
  { seed: "ekua-g8", span: "normal" },
];

export function img(seed: string, w: number, h: number, grayscale = true) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}${grayscale ? "?grayscale" : ""}`;
}
