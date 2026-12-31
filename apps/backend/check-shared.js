import { CONNECTOR_TYPES, PAYMENT_METHODS, BOOKING_STATUSES, bookingPrice } from "@chargyaar/shared";

console.log("Connectors:", CONNECTOR_TYPES.join(", "));
console.log("Payments:", PAYMENT_METHODS.join(", "));
console.log("Statuses:", BOOKING_STATUSES.join(", "));
console.log("30 min at PKR 400/h = PKR", bookingPrice(400, 30));