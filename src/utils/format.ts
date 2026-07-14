const pkr = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });
const pkrDecimals = new Intl.NumberFormat('en-PK', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** `Rs. 84,250` — whole rupees, no decimals. */
export function formatPKR(n: number): string {
  return `Rs. ${pkr.format(Math.abs(n))}`;
}

/** `Rs. 84,250.00` — for the big balance display. */
export function formatPKRExact(n: number): string {
  return `Rs. ${pkrDecimals.format(Math.abs(n))}`;
}

/** `+Rs. 8,500` / `-Rs. 4,820` — signed, for transaction amounts. */
export function formatPKRSigned(n: number): string {
  const sign = n < 0 ? '-' : '+';
  return `${sign}Rs. ${pkr.format(Math.abs(n))}`;
}
