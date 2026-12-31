import { z } from "zod";
import { CONNECTORS, CONNECTOR_TYPES } from "../constants/connectors.js";
import { PAYMENT_METHODS } from "../constants/payments.js";

export const chargerSchema = z
  .strictObject({
    title: z.string().trim().min(3).max(80),
    brand: z.string().trim().min(1).max(60),
    connectors: z.array(z.enum(CONNECTOR_TYPES)).min(1),
    currentType: z.enum(["AC", "DC"]),
    powerKw: z.number().positive().max(400),
    voltage: z.number().int().positive().max(1000),
    currentAmps: z.number().int().positive().max(600),
    supportedModels: z.array(z.string().trim().min(1).max(60)).max(50),
    pricePerHourPkr: z.number().int().positive().max(100_000),
    paymentMethods: z.array(z.enum(PAYMENT_METHODS)).min(1),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    exactAddress: z.string().trim().min(10).max(300),
    accessInstructions: z.string().trim().max(500),
    safetyChecklistAccepted: z.literal(true),
  })
  .refine((c) => c.connectors.every((t) => CONNECTORS[t].current === c.currentType), {
    message: "Connectors must match the AC/DC type",
    path: ["connectors"],
  });

export type ChargerInput = z.infer<typeof chargerSchema>;