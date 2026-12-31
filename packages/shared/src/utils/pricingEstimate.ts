/** Price of a booking, pro-rated from the hourly price, in whole rupees. */
export function bookingPrice(pricePerHourPkr: number, durationMinutes: number): number {
  assertPositive(pricePerHourPkr, durationMinutes);
  return Math.round((pricePerHourPkr * durationMinutes) / 60);
}

/** Helper for owners: charger power x price per unit = price per hour. */
export function suggestedHourlyPrice(powerKw: number, pricePerKwhPkr: number): number {
  assertPositive(powerKw, pricePerKwhPkr);
  return Math.round(powerKw * pricePerKwhPkr);
}

/** Rough energy estimate. The slower of charger and car sets the speed. */
export function estimatedKwh(chargerKw: number, durationMinutes: number, carMaxKw?: number): number {
  const kw = Math.min(chargerKw, carMaxKw ?? chargerKw);
  assertPositive(kw, durationMinutes);
  return Math.round((kw * durationMinutes * 10) / 60) / 10;
}

function assertPositive(...values: number[]): void {
  if (values.some((v) => !Number.isFinite(v) || v <= 0)) {
    throw new RangeError("Values must be positive numbers");
  }
}