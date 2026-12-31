export const CHARGER_STATUSES = ["AVAILABLE", "BUSY", "UNAVAILABLE"] as const;

export type ChargerStatus = (typeof CHARGER_STATUSES)[number];