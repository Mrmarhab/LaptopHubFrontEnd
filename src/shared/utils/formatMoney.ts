export function formatLkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-US')}`;
}
