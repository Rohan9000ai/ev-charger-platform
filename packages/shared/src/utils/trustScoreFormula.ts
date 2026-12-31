// Draft weights (total 100).
export const TRUST_WEIGHTS = {
  verifiedOwnership: 15,
  completion: 30,
  rating: 30,
  locationAccuracy: 15,
  responseTime: 10,
} as const;

export interface OwnerStats {
  verifiedOwnership: boolean;
  locationVerified: boolean;
  completedBookings: number;
  /** Late cancellations and no-shows. */
  failedBookings: number;
  ratingCount: number;
  averageRating: number;
  averageResponseMinutes: number | null;
}

// New accounts start with a small assumed history, so that
// one booking cannot swing the score to 0 or 100.
function completionRate(completed: number, failed: number): number {
  return (completed + 4) / (completed + failed + 5);
}

export function ownerTrustScore(s: OwnerStats): number {
  const rating = (s.averageRating * s.ratingCount + 4 * 3) / (s.ratingCount + 3);
  // Full marks up to 5 minutes, zero at the 15-minute timeout.
  const response =
    s.averageResponseMinutes === null
      ? 0.5
      : Math.min(1, Math.max(0, (15 - s.averageResponseMinutes) / 10));

  return Math.round(
    (s.verifiedOwnership ? TRUST_WEIGHTS.verifiedOwnership : 0) +
      (s.locationVerified ? TRUST_WEIGHTS.locationAccuracy : 0) +
      TRUST_WEIGHTS.completion * completionRate(s.completedBookings, s.failedBookings) +
      TRUST_WEIGHTS.rating * (rating / 5) +
      TRUST_WEIGHTS.responseTime * response,
  );
}

export function customerReliabilityScore(completed: number, failed: number): number {
  return Math.round(100 * completionRate(completed, failed));
}