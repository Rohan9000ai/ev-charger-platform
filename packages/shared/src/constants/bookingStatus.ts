export const BOOKING_STATUSES = [
  "PENDING",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
  "ACTIVE",
  "COMPLETED",
  "CANCELLED",
  "NO_SHOW",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

const TRANSITIONS: Record<BookingStatus, readonly BookingStatus[]> = {
  PENDING: ["ACCEPTED", "REJECTED", "EXPIRED", "CANCELLED"],
  ACCEPTED: ["ACTIVE", "CANCELLED", "NO_SHOW"],
  ACTIVE: ["COMPLETED"],
  REJECTED: [],
  EXPIRED: [],
  COMPLETED: [],
  CANCELLED: [],
  NO_SHOW: [],
};

export function canChangeStatus(from: BookingStatus, to: BookingStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export const BOOKING_RULES = {
  requestTimeoutMinutes: 15,
  freeCancellationMinutes: 60,
  durationStepMinutes: 30,
  maxDurationMinutes: 12 * 60,
} as const;

/** A request expires after 15 minutes, or at the start time if that is sooner. */
export function requestExpiresAt(createdAt: Date, startAt: Date): Date {
  const timeout = createdAt.getTime() + BOOKING_RULES.requestTimeoutMinutes * 60_000;
  return new Date(Math.min(timeout, startAt.getTime()));
}

export function isLateCancellation(cancelledAt: Date, startAt: Date): boolean {
  const msLeft = startAt.getTime() - cancelledAt.getTime();
  return msLeft < BOOKING_RULES.freeCancellationMinutes * 60_000;
}