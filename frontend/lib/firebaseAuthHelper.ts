export const BKASH_REGEX = /^01[3-9]\d{8}$/;

export function validateBkashNumber(phone: string): boolean {
  return BKASH_REGEX.test((phone || "").trim());
}

export function formatBdPhoneNumber(input: string): { e164: string; local: string; isValid: boolean } {
  const cleaned = input.trim().replace(/[\s-]/g, "");

  // If user entered +8801XXXXXXXXX
  if (cleaned.startsWith("+8801")) {
    const local = cleaned.slice(3); // 01XXXXXXXXX
    return { e164: cleaned, local, isValid: BKASH_REGEX.test(local) };
  }

  // If user entered 8801XXXXXXXXX
  if (cleaned.startsWith("8801")) {
    const local = cleaned.slice(2);
    return { e164: `+${cleaned}`, local, isValid: BKASH_REGEX.test(local) };
  }

  // If user entered 01XXXXXXXXX
  if (cleaned.startsWith("01")) {
    return { e164: `+88${cleaned}`, local: cleaned, isValid: BKASH_REGEX.test(cleaned) };
  }

  // If user entered 1XXXXXXXXX (10 digits missing leading 0)
  if (/^[3-9]\d{8}$/.test(cleaned)) {
    const local = `01${cleaned.slice(-9)}`;
    return { e164: `+88${local}`, local, isValid: BKASH_REGEX.test(local) };
  }

  return { e164: cleaned, local: cleaned, isValid: false };
}
