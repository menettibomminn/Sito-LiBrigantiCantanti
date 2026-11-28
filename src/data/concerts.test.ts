/// <reference types="bun" />
import { describe, expect, mock, test } from "bun:test";

mock.module("@/assets/concert-square.jpg", () => ({ default: "/concert-square.jpg" }));
mock.module("@/assets/church.jpg", () => ({ default: "/church.jpg" }));
mock.module("@/assets/hero-choir.jpg", () => ({ default: "/hero-choir.jpg" }));
mock.module("@/assets/group.jpg", () => ({ default: "/group.jpg" }));

const { upcomingConcerts } = await import("./concerts");

describe("Concerto di Santa Lucia dalla locandina", () => {
  test("si tiene domenica 13 dicembre 2026", () => {
    expect(upcomingConcerts[0]?.date).toBe("2026-12-13");
  });
  test("inizia alle ore 17:00", () => {
    expect(upcomingConcerts[0]?.time).toBe("17:00");
  });
  test("prevede ingresso ad offerta libera", () => {
    expect(upcomingConcerts[0]?.admission).toBe("Ingresso ad offerta libera");
  });
});