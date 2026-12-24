// Importing Default Export + Named Exports from ./payment
import Payment, { addPayment, getPaymentStatus } from "./payment";

addPayment(250);
console.log("Status:", getPaymentStatus());

const p1 = new Payment(500);
console.log("Payment instance:", p1);
