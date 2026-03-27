/**
 * Formats a phone number for use in a WhatsApp (wa.me) URL.
 * Removes all non-numeric characters and ensures the international format (e.g., 27 for South Africa).
 */
export function formatWhatsAppNumber(phone: string): string {
  // Remove all non-numeric characters
  let cleaned = phone.replace(/\D/g, '');

  // If the number starts with 0 (South African local format)
  // and is exactly 10 digits long, prefix with 27 and remove the leading 0
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    cleaned = '27' + cleaned.substring(1);
  }

  // If the number starts with 27 and is 11 digits (ZA international without +)
  // It's already correct for wa.me
  
  return cleaned;
}
