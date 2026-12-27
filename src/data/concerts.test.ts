/// <reference types="bun" />
import { describe, expect, test } from "bun:test";

const { formatConcertDateWithWeekday, getUpcomingConcerts, pastConcerts } = await import("./concerts");

const allScheduledConcerts = getUpcomingConcerts(new Date("2026-01-01T12:00:00"));

const zocca = allScheduledConcerts.find((concert) => concert.id === "2026-12-19-auguri-natale-zocca");
const voci = allScheduledConcerts.find((concert) => concert.id === "2027-01-03-voci-in-armonia-castelfranco");
const epifania = allScheduledConcerts.find((concert) => concert.id === "2027-01-06-concerto-epifania-savigno");
const santaLucia = pastConcerts.find((concert) => concert.id === "2026-12-13-santa-lucia");

describe("Calendario dei prossimi concerti", () => {
  test("elimina i concerti già passati e ordina gli altri dal più vicino al più lontano", () => {
    const visible = getUpcomingConcerts(new Date("2026-12-27T12:00:00"), [...allScheduledConcerts].reverse());
    expect(visible.map((concert) => concert.id)).toEqual([
      "2027-01-03-voci-in-armonia-castelfranco",
      "2027-01-06-concerto-epifania-savigno",
    ]);
  });

  test("mantiene il concerto nel giorno in cui si tiene", () => {
    const visible = getUpcomingConcerts(new Date("2027-01-03T23:00:00"));
    expect(visible.map((concert) => concert.id)).toEqual([
      "2027-01-03-voci-in-armonia-castelfranco",
      "2027-01-06-concerto-epifania-savigno",
    ]);
  });
});

describe("Concerto Auguri di Natale dalla locandina", () => {
  test("si tiene sabato 19 dicembre 2026", () => {
    expect(zocca?.date).toBe("2026-12-19");
    expect(formatConcertDateWithWeekday(zocca?.date ?? "")).toBe("Sabato 19 dicembre 2026");
  });

  test("inizia alle ore 16:00", () => {
    expect(zocca?.time).toBe("16:00");
  });

  test("si tiene nella Sala del Consiglio di Zocca", () => {
    expect(zocca?.venue).toBe("Sala del Consiglio");
    expect(zocca?.city).toBe("Zocca");
  });

  test("non aggiunge un ingresso non indicato sulla locandina", () => {
    expect(zocca?.admission).toBeUndefined();
  });
});

describe("Concerti di gennaio 2027 dalle locandine", () => {
  test("Voci in Armonia è il concerto messo in evidenza in home", () => {
    expect(allScheduledConcerts.filter((concert) => concert.featured).map((concert) => concert.id)).toEqual([
      "2027-01-03-voci-in-armonia-castelfranco",
    ]);
  });

  test("Voci in Armonia si tiene domenica 3 gennaio 2027 alle 16:30", () => {
    expect(voci?.date).toBe("2027-01-03");
    expect(formatConcertDateWithWeekday(voci?.date ?? "")).toBe("Domenica 3 gennaio 2027");
    expect(voci?.time).toBe("16:30");
  });

  test("Voci in Armonia si tiene nella Chiesa di Santa Maria Assunta", () => {
    expect(voci?.venue).toBe("Chiesa di Santa Maria Assunta");
    expect(voci?.city).toBe("Castelfranco Emilia");
    expect(voci?.details).toContainEqual({ label: "Gruppo vocale diretto da", value: "Maria Concetta Mammi" });
  });

  test("il Concerto dell'Epifania si tiene mercoledì 6 gennaio 2027 alle 17:00", () => {
    expect(epifania?.date).toBe("2027-01-06");
    expect(formatConcertDateWithWeekday(epifania?.date ?? "")).toBe("Mercoledì 6 gennaio 2027");
    expect(epifania?.time).toBe("17:00");
  });

  test("il Concerto dell'Epifania si tiene nella Chiesa di S. Matteo", () => {
    expect(epifania?.venue).toBe("Chiesa di S. Matteo");
    expect(epifania?.city).toBe("Savigno");
    expect(epifania?.details).toContainEqual({ label: "Coro ospite diretto da", value: "Linda Fontana" });
  });

  test("non aggiunge ingressi non indicati sulle locandine", () => {
    expect(voci?.admission).toBeUndefined();
    expect(epifania?.admission).toBeUndefined();
  });
});

describe("Concerto di Santa Lucia spostato nell'archivio", () => {
  test("si è tenuto domenica 13 dicembre 2026", () => {
    expect(santaLucia?.date).toBe("2026-12-13");
    expect(allScheduledConcerts.some((concert) => concert.id === "2026-12-13-santa-lucia")).toBe(false);
  });

  test("conserva orario e ingresso della locandina", () => {
    expect(santaLucia?.time).toBe("17:00");
    expect(santaLucia?.admission).toBe("INGRESSO AD OFFERTA LIBERA");
  });
});

describe("Schede rimosse dall'archivio", () => {
  test.each([
    "2026-03-22-concerto-quaresima",
    "2025-12-27-concerto-natale",
    "2025-09-20-incontro-cori",
    "2025-07-05-sera-destate",
    "2025-05-18-canti-alpini",
    "2024-12-22-natale-in-pieve",
  ])("non contiene più %s", (id) => {
    expect(pastConcerts.some((concert) => concert.id === id)).toBe(false);
  });
});
