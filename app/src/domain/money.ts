export function formatRupees(paise: number): string {
  if (!Number.isInteger(paise) || paise < 0) {
    throw new Error("paise must be a non-negative integer");
  }
  const whole = String(Math.floor(paise / 100));
  const frac = String(paise % 100).padStart(2, "0");

  const last3 = whole.slice(-3);
  const rest = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  const grouped = rest ? `${rest},${last3}` : last3;

  return `₹${grouped}.${frac}`;
}

export function parseRupees(input: string): number | null {
  const clean = input.replace(/,/g, "").trim();
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const [whole, frac = ""] = clean.split(".");
  return Number(whole) * 100 + Number(frac.padEnd(2, "0"));
}
