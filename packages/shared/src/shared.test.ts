import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bookingPrice,
  canChangeStatus,
  createBookingSchema,
  distanceKm,
  isLateCancellation,
  ownerTrustScore,
  requestExpiresAt,
  suggestedHourlyPrice,
} from "./index.js";

test("30 minutes costs half the hourly price", () => {
  assert.equal(bookingPrice(400, 30), 200);
  assert.equal(suggestedHourlyPrice(7.4, 60), 444);
});

test("booking rules", () => {
  const start = new Date("2027-01-12T10:00:00Z");
  assert.equal(isLateCancellation(new Date("2027-01-12T09:00:00Z"), start), false);
  assert.equal(isLateCancellation(new Date("2027-01-12T09:01:00Z"), start), true);
  assert.deepEqual(requestExpiresAt(new Date("2027-01-12T09:55:00Z"), start), start);
  assert.equal(canChangeStatus("REJECTED", "ACCEPTED"), false);
});

test("a customer cannot send a price", () => {
  const input = {
    chargerId: "3f2b8c1e-9d4a-4b6f-8a2e-1c5d7e9f0a1b",
    startAt: "2027-01-12T10:00:00+05:00",
    durationMinutes: 30,
  };
  assert.equal(createBookingSchema.safeParse(input).success, true);
  assert.equal(createBookingSchema.safeParse({ ...input, price: 1 }).success, false);
});

test("trust score stays within 0 to 100", () => {
  const score = ownerTrustScore({
    verifiedOwnership: true,
    locationVerified: true,
    completedBookings: 48,
    failedBookings: 2,
    ratingCount: 40,
    averageRating: 4.8,
    averageResponseMinutes: 4,
  });
  assert.ok(score >= 90 && score <= 100, String(score));
});

test("Lahore to Islamabad is about 270 km in a straight line", () => {
  const km = distanceKm(
    { latitude: 31.5204, longitude: 74.3587 },
    { latitude: 33.6844, longitude: 73.0479 },
  );
  assert.ok(km > 260 && km < 280, String(km));
});