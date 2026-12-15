/// <reference types="bun" />
import { describe, expect, mock, test } from "bun:test";

mock.module("@/assets/concert-square.jpg", () => ({ default: "/concert-square.jpg" }));
mock.module("@/assets/church.jpg", () => ({ default: "/church.jpg" }));
mock.module("@/assets/hero-choir.jpg", () => ({ default: "/hero-choir.jpg" }));
mock.module("@/assets/group.jpg", () => ({ default: "/group.jpg" }));

const { formatConcertDateWithWeekday, pastConcerts, upcomingConcerts } = await import("./concerts");

const next = upcomingConcerts[0];
const santaLucia = pastConcerts.find((concert) => concert.id === "2026-12-13-santa-lucia");

describe("Concerto Auguri di Natale dalla locandina", () => {
  test("il calendario contiene soltanto il prossimo concerto confermato", () => {
    expect(upcomingConcerts.map((concert) => concert.id)).toEqual(["2026-12-19-auguri-natale-zocca"]);
  });

  test("si tiene sabato 19 dicembre 2026", () => {
    expect(next?.date).toBe("2026-12-19");
    expect(formatConcertDateWithWeekday(next?.date ?? "")).toBe("Sabato 19 dicembre 2026");
  });

  test("inizia alle ore 16:00", () => {
    expect(next?.time).toBe("16:00");
  });

  test("si tiene nella Sala del Consiglio di Zocca", () => {
    expect(next?.venue).toBe("Sala del Consiglio");
    expect(next?.city).toBe("Zocca");
  });

  test("non aggiunge un ingresso non indicato sulla locandina", () => {
    expect(next?.admission).toBeUndefined();
  });
});

describe("Concerto di Santa Lucia spostato nell'archivio", () => {
  test("si è tenuto domenica 13 dicembre 2026", () => {
    expect(santaLucia?.date).toBe("2026-12-13");
    expect(upcomingConcerts.some((concert) => concert.id === "2026-12-13-santa-lucia")).toBe(false);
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
  ])("non contiene più %s", (id) => {
    expect(pastConcerts.some((concert) => concert.id === id)).toBe(false);
  });
});
