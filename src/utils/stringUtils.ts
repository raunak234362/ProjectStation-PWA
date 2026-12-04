/**
 * Strips HTML tags and decodes HTML entities into clean, single-line plain text.
 *
 * @param html Raw HTML string.
 * @returns Plain text with HTML tags removed and whitespace normalized.
 */
export const stripHtml = (html: string | null | undefined): string => {
  if (!html) return "";
  let text = String(html)
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ");

  if (typeof DOMParser !== "undefined") {
    try {
      const doc = new DOMParser().parseFromString(text, "text/html");
      text = doc.body.textContent || text;
    } catch {
      // Fallback to regex-stripped text
    }
  }

  return text.replace(/\s+/g, " ").trim();
};

/**
 * Truncates a string to a specified number of words and adds an ellipsis if truncated.
 * Also strips HTML tags by default.
 *
 * @param text The string to truncate.
 * @param limit The maximum number of words to allow.
 * @param shouldStripHtml Whether to strip HTML tags before counting words. Defaults to true.
 * @returns The truncated string.
 */
export const truncateWords = (
  text: string,
  limit: number,
  shouldStripHtml: boolean = true,
): string => {
  if (!text) return "";

  const processedText = shouldStripHtml ? stripHtml(text) : text;

  const words = processedText
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);

  if (words.length <= limit) {
    return processedText;
  }

  return words.slice(0, limit).join(" ") + "...";
};

/**
 * Generates an invoice number in the format: INV-(project initials)-MM-DD-YY
 * @param projectName The name of the project.
 * @param date The invoice date (string, number, or Date).
 * @returns The formatted invoice number.
 */
export const generateInvoiceNumber = (
  projectName: string,
  date: string | number | Date = new Date(),
): string => {
  if (!projectName) return "INV-NA-MM-DD-YY";

  const words = projectName
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);

  // Take initials of first 2-3 words
  const initials = words
    .slice(0, 3)
    .map((word) => word[0].toUpperCase())
    .join("");

  const d = new Date(date);
  // Ensure date is valid, otherwise use today
  const finalDate = isNaN(d.getTime()) ? new Date() : d;

  const mm = String(finalDate.getMonth() + 1).padStart(2, "0");
  const dd = String(finalDate.getDate()).padStart(2, "0");
  const yy = String(finalDate.getFullYear()).slice(-2);

  return `INV-${initials}-${mm}-${dd}-${yy}`;
};
