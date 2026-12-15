/**
 * Concerti: prossimi e passati.
 * MODIFICA QUI per aggiornare il calendario. Il primo elemento di
 * `upcomingConcerts` è quello messo in evidenza in home page.
 */

import concertSquare from "@/assets/concert-square.jpg";
import church from "@/assets/church.jpg";
import heroChoir from "@/assets/hero-choir.jpg";
import group from "@/assets/group.jpg";

export type Concert = {
  id: string;
  /** formato ISO: YYYY-MM-DD */
  date: string;
  time?: string;
  title: string;
  venue: string;
  city: string;
  description: string;
  /** altri cori partecipanti */
  guests?: string[];
  conductors?: string[];
  image?: string;
  imageAlt?: string;
  /** Locandina da mostrare interamente, senza ritaglio. */
  poster?: boolean;
  admission?: string;
  details?: { label: string; value: string }[];
};

export const upcomingConcerts: Concert[] = [
  {
    id: "2026-12-19-auguri-natale-zocca",
    date: "2026-12-19",
    time: "16:00",
    title: "Auguri di Natale",
    venue: "Sala del Consiglio",
    city: "Zocca",
    description: "A seguire, momento conviviale per scambiarci gli auguri.",
    details: [
      { label: "Evento", value: "Natale a Zocca e dintorni 2026" },
      { label: "Coro", value: "Li Briganti Cantanti di Zocca e Savigno" },
      { label: "Ensemble", value: "“Far Bottega” di Sasso Marconi" },
      { label: "Direttori", value: "Marco Bacchelli e Simonetta Casagrandi Venturelli" },
      { label: "Tastiera e arpa", value: "Gabriele Giunchi" },
      { label: "A cura di", value: "Comune di Zocca" },
    ],
    image: "/assets/locandine/concerto-natale-zocca-2026.jpeg",
    imageAlt: "Locandina del concerto Auguri di Natale, sabato 19 dicembre 2026 alle ore 16:00, Sala del Consiglio di Zocca",
    poster: true,
  },
  {
    id: "2026-10-03-serata-zocca",
    date: "2026-10-03",
    time: "20.45",
    title: "Serata di canti popolari",
    venue: "Teatro comunale",
    city: "Zocca (MO)",
    description:
      "Una serata dedicata ai canti della tradizione contadina e alpina, con brevi introduzioni ai brani.",
    guests: ["Coro ospite — da definire"],
    image: concertSquare,
    imageAlt: "Concerto serale nella piazza di un borgo appenninico",
  },
  {
    id: "2026-11-21-concerto-santa-cecilia",
    date: "2026-11-21",
    time: "21.00",
    title: "Concerto di Santa Cecilia",
    venue: "Pieve romanica",
    city: "Appennino bolognese",
    description:
      "Il tradizionale appuntamento dedicato alla patrona della musica, con repertorio sacro e polifonia antica.",
    image: heroChoir,
    imageAlt: "Coro che canta in una pieve romanica",
  },
];

export const pastConcerts: Concert[] = [
  {
    id: "2026-12-13-santa-lucia",
    date: "2026-12-13",
    time: "17:00",
    title: "Concerto di Santa Lucia nel tempo di Avvento",
    venue: "Chiesa di Castelletto in paese",
    city: "Valsamoggia (BO)",
    description:
      "A seguire momento conviviale per scambiarci gli auguri. Con il patrocinio del Comune di Valsamoggia.",
    admission: "INGRESSO AD OFFERTA LIBERA",
    details: [
      { label: "Coro", value: "Li Briganti Cantanti di Savigno e Zocca" },
      { label: "Ensemble", value: "“Far Bottega” di Sasso Marconi" },
      { label: "Direttori", value: "Marco Bacchelli e Simonetta Casagrandi Venturelli" },
      { label: "Tastiera e arpa", value: "Gabriele Giunchi" },
      { label: "Parrocchie", value: "Sant’Apollinare di Serravalle, San Pietro di Serravalle, SS. Senesio e Teopompo di Zappolino e Santa Maria Assunta di Fagnano" },
    ],
    image: "/assets/locandine/concerto-santa-lucia-2026.jpeg",
    imageAlt: "Locandina del Concerto di Santa Lucia, domenica 13 dicembre 2026 alle ore 17:00, Chiesa di Castelletto in paese",
    poster: true,
  },
  {
    id: "2026-06-14-festa-borgo",
    date: "2026-08-30",
    title: "Canti nel borgo",
    venue: "Chiesa Montetortore",
    city: "Casa Miro, Zocca (MO)",
    description: 'Concerto inserito nella Rassegna Musicale "Musica per un Restauro".',
    image: "/assets/chiesa-montetortore.jpg",
    imageAlt: "La chiesa con la facciata a capanna e il campanile in pietra, affacciata sul prato",
  },
  {
    id: "2026-05-01-rassegna-primavera",
    date: "2026-07-26",
    title: "Concerto di Sant'Anna",
    venue: "Chiesa parrocchiale",
    city: "Zocca (MO)",
    description:
      'Tradizionale concerto di Sant\'Anna insieme alla corale "SS. Pietro e Paolo" di Anzola dell\'Emilia (Bo). Direttrice: Angela Balboni. Organista: Simone Serra.',
    image: "/assets/chiesa-parrocchiale-zocca.jpg",
    imageAlt: "La facciata in pietra della chiesa parrocchiale di Zocca con il campanile",
  },
  {
    id: "2026-03-22-concerto-quaresima",
    date: "2026-03-22",
    title: "Concerto di Quaresima",
    venue: "Pieve romanica",
    city: "Appennino bolognese",
    description: "Programma di musica sacra e di ispirazione religiosa.",
    image: heroChoir,
    imageAlt: "Coro in concerto in una pieve",
  },
  {
    id: "2025-12-27-concerto-natale",
    date: "2025-12-27",
    title: "Concerto di Natale",
    venue: "Chiesa di Santa Maria Assunta",
    city: "Savigno (BO)",
    description: "Canti natalizi della tradizione italiana ed europea.",
    image: church,
    imageAlt: "Chiesa addobbata per il concerto di Natale",
  },
  {
    id: "2025-09-20-incontro-cori",
    date: "2025-09-20",
    title: "Incontro fra cori dell'Appennino",
    venue: "Teatro parrocchiale",
    city: "Appennino modenese",
    description: "Serata condivisa con altre realtà corali del territorio.",
    guests: ["Coro ospite — da definire"],
    image: group,
    imageAlt: "Coristi insieme dopo il concerto",
  },
  {
    id: "2025-07-05-sera-destate",
    date: "2025-07-05",
    title: "Una sera d'estate",
    venue: "Corte di un antico borgo",
    city: "Appennino bolognese",
    description: "Concerto estivo all'aperto con repertorio popolare e d'autore.",
    image: concertSquare,
    imageAlt: "Concerto estivo all'aperto",
  },
  {
    id: "2025-05-18-canti-alpini",
    date: "2025-05-18",
    title: "Serata di canti alpini",
    venue: "Sala civica",
    city: "Zocca (MO)",
    description: "Programma interamente dedicato al canto alpino e di montagna.",
    image: group,
    imageAlt: "Coro durante una serata di canti alpini",
  },
  {
    id: "2024-12-22-natale-in-pieve",
    date: "2024-12-22",
    title: "Natale in pieve",
    venue: "Pieve romanica",
    city: "Appennino bolognese",
    description: "Concerto natalizio con letture e canti della tradizione.",
    image: heroChoir,
    imageAlt: "Concerto di Natale in una pieve",
  },
];

export function formatConcertDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatConcertDateWithWeekday(iso: string) {
  const formatted = new Date(`${iso}T00:00:00`).toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function concertDateParts(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: d.toLocaleDateString("it-IT", { day: "2-digit" }),
    month: d.toLocaleDateString("it-IT", { month: "short" }).replace(".", ""),
    year: String(d.getFullYear()),
  };
}
