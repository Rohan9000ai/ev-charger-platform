import { z } from "zod";
import { CONNECTOR_TYPES } from "../constants/connectors.js";

const email = z.string().trim().toLowerCase().pipe(z.email().max(254));

export const registerSchema = z.strictObject({
  name: z.string().trim().min(2).max(60),
  email,
  password: z.string().min(10).max(128),
});

export const loginSchema = z.strictObject({
  email,
  password: z.string().min(1).max(128),
});

export const phoneSchema = z
  .string()
  .regex(/^\+923\d{9}$/, "Use the format +923001234567");

export const vehicleSchema = z.strictObject({
  make: z.string().trim().min(1).max(40),
  model: z.string().trim().min(1).max(60),
  connectors: z.array(z.enum(CONNECTOR_TYPES)).min(1),
  batteryKwh: z.number().positive().max(250),
  maxChargeKw: z.number().positive().max(400).optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type VehicleInput = z.infer<typeof vehicleSchema>;