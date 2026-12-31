import { z } from "zod";
import { BOOKING_RULES } from "../constants/bookingStatus.js";

// No price field: the server calculates and locks it.
export const createBookingSchema = z.strictObject({
  chargerId: z.uuid(),
  startAt: z.iso.datetime({ offset: true }),
  durationMinutes: z
    .number()
    .int()
    .positive()
    .multipleOf(BOOKING_RULES.durationStepMinutes)
    .max(BOOKING_RULES.maxDurationMinutes),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;