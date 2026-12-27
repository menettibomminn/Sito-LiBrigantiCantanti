/**
 * Concerti: prossimi e passati.
 * MODIFICA QUI per aggiornare il calendario.
 * Il concerto con `featured: true` è quello messo in evidenza in home page.
 */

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
  /** Concerto da mettere in evidenza nella home page. */
  featured?: boolean;
  admission?: string;
  details?: { label: string; value: string }[];
};

/** Appuntamenti programmati, dai quali vengono ricavati i prossimi concerti. */
const scheduledConcerts: Concert[] = [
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
    id: "2027-01-03-voci-in-armonia-castelfranco",
    date: "2027-01-03",
    time: "16:30",
    title: "Voci in Armonia",
    venue: "Chiesa di Santa Maria Assunta",
    city: "Castelfranco Emilia",
    description: "Concerto Auguri 2027 con il Gruppo vocale Tavolata Armonica di Modena.",
    details: [
      { label: "Coro", value: "Li Briganti Cantanti di Savigno e Zocca" },
      { label: "Direttori", value: "Marco Bacchelli e Simonetta Casagrandi Venturelli" },
      { label: "Organo e arpa", value: "Gabriele Giunchi" },
      { label: "Gruppo vocale", value: "Tavolata Armonica di Modena" },
      { label: "Gruppo vocale diretto da", value: "Maria Concetta Mammi" },
      { label: "Informazioni", value: "Pro Loco Castelfranco Emilia — Piazza Garibaldi 14 — Tel. 334 394 1284" },
      { label: "Contatti", value: "prolococastelfrancoemilia@gmail.com — www.prolococastelfrancoemilia.it" },
    ],
    image: "/assets/locandine/concerto-voci-in-armonia-castelfranco-2027.jpeg",
    imageAlt: "Locandina del concerto Voci in Armonia, domenica 3 gennaio 2027 alle ore 16:30, Chiesa di Santa Maria Assunta a Castelfranco Emilia",
    poster: true,
    featured: true,
  },
  {
    id: "2027-01-06-concerto-epifania-savigno",
    date: "2027-01-06",
    time: "17:00",
    title: "Concerto dell'Epifania",
    venue: "Chiesa di S. Matteo",
    city: "Savigno",
    description: "Con la partecipazione del Coro polifonico “Il Flauto Magico” di Formigine (MO).",
    details: [
      { label: "Coro", value: "Li Briganti Cantanti di Savigno e Zocca" },
      { label: "Direttori", value: "Marco Bacchelli e Simonetta Casagrandi Venturelli" },
      { label: "Organo e arpa", value: "Gabriele Giunchi" },
      { label: "Coro ospite", value: "Coro polifonico “Il Flauto Magico” di Formigine (MO)" },
      { label: "Coro ospite diretto da", value: "Linda Fontana" },
      { label: "Parrocchia", value: "Collegiata di Savigno" },
    ],
    image: "/assets/locandine/concerto-epifania-savigno-2027.jpeg",
    imageAlt: "Locandina del Concerto dell'Epifania, mercoledì 6 gennaio 2027 alle ore 17:00, Chiesa di S. Matteo a Savigno",
    poster: true,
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
];

function localDateForComparison(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Prossimi concerti: esclude le date già passate e ordina dal più vicino
 * al più lontano. Il concerto del giorno corrente resta visibile.
 */
export function getUpcomingConcerts(now = new Date(), concerts: Concert[] = scheduledConcerts) {
  const today = localDateForComparison(now);
  return concerts
    .filter((concert) => concert.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? ""));
}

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
