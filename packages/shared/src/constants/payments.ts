// The app does not process money. These only tell the customer
// how the owner accepts direct payment.
export const PAYMENT_METHODS = ["CASH", "BANK_TRANSFER", "JAZZCASH", "EASYPAISA"] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];