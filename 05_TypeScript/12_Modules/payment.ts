// Named Exports
export function addPayment(amount: number): void {
  console.log(`Payment added: $${amount}`);
}

export function getPaymentStatus(): string {
  return "Completed";
}

// Default Export (at most one per file)
export default class Payment {
  constructor(public amount: number) {}
}
