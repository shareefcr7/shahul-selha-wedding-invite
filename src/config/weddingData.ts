// Single source of truth for every word and image on the invitation.
// Paste your Cloudinary URLs (https://res.cloudinary.com/...) into the three image slots below — nothing else needs to change.
// Portraits are framed from the top (object-top), so faces stay in the arch; vertical 3:4 photos look best.

// Bride — Fathima Selha (single portrait). REPLACE WITH CLOUDINARY URL
export const BRIDE_SINGLE_IMAGE = "/images/bride-royal.jpg";
// Groom — Shahul Hameed (single portrait). REPLACE WITH CLOUDINARY URL
export const GROOM_SINGLE_IMAGE = "/images/groom-royal.jpg";

// Cherished Moments — couple / group photos (don't repeat the single portraits; they already appear above). REPLACE WITH CLOUDINARY URLS; add as many as you like, the gallery adapts.
// The first one is also the WhatsApp link-preview image.
export const COUPLE_GROUP_IMAGES: string[] = [
  "/images/couple.jpg",
];

// Optional background music (mp3 URL, e.g. Cloudinary "video" upload). Leave empty to hide the music button.
export const MUSIC_URL = "";

export const wedding = {
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
  inshaAllah: "إِنْ شَاءَ ٱللَّٰهُ",
  monogram: "S & F",

  hosts: "Mr. C.V. Rafeeq & Mrs. N.P. Nusaiba",
  hostAddress: "C.V. House, Kommeri",
  phoneDisplay: "+91 98952 27929",
  phone: "+919895227929",

  invitationLine:
    "Cordially invite your esteemed presence with family on the auspicious occasion of the wedding celebration of our beloved son",

  groom: { name: "Shahul Hameed", detail: "S/o Mr. C.V. Rafeeq & Mrs. N.P. Nusaiba" },
  bride: { name: "Fathima Selha", detail: "D/o Late Gafoor K.V, Kallai, Kozhikode" },

  dateLabel: "Sunday, 27th December 2026",
  event: "Reception",
  timeLabel: "12:00 PM – 3:00 PM",
  startISO: "2026-12-27T12:00:00+05:30",
  endISO: "2026-12-27T15:00:00+05:30",

  venue: {
    name: "Snehanjali Auditorium",
    address: "Kallai Road, Pushpa, Kozhikode",
    mapsQuery: "Snehanjali Auditorium, Kallai Road, Kozhikode",
  },

  sharingHappiness: ["Jeroosha", "Salman Faris", "Nehzan Aydin", "Ayzin Adam"],
};

const q = encodeURIComponent(wedding.venue.mapsQuery);
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${q}`;
export const MAPS_EMBED = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
export const WHATSAPP_LINK = `https://wa.me/${wedding.phone.replace("+", "")}?text=${encodeURIComponent(
  "Assalamu Alaikum! Congratulations on the wedding of Shahul Hameed & Fathima Selha."
)}`;

const gcal = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
export const CALENDAR_LINK =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(`Wedding Reception — ${wedding.groom.name} & ${wedding.bride.name}`)}` +
  `&dates=${gcal(wedding.startISO)}/${gcal(wedding.endISO)}` +
  `&details=${encodeURIComponent(`Hosted by ${wedding.hosts}. Contact: ${wedding.phoneDisplay}`)}` +
  `&location=${encodeURIComponent(`${wedding.venue.name}, ${wedding.venue.address}`)}`;
