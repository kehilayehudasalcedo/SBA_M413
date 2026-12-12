const STANDARD_TAX_RATE: number = 0.0475;
const GROCERIES_TAX_RATE: number = 0.03;
export function calculateTax(price: number, category: string): number {
  if (price <= 0) {
    return 0;
  }
  const isGrocery: boolean = category.toLowerCase() === "groceries";
  const taxRate: number = isGrocery ? GROCERIES_TAX_RATE : STANDARD_TAX_RATE;
  const taxAmount: number = price * taxRate;
  return Number(taxAmount.toFixed(2));
}