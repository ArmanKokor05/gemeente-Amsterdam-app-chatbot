export type AnonymizationResult = {
  text: string;
  redacted: string[];
};

const BSN_REGEX = /\b(\d{8,9}|\d{3}\.\d{3}\.\d{2,3})\b/g;
const IBAN_REGEX = /\b([A-Z]{2}\d{2}[\s]?(?:[A-Z0-9]{4}[\s]?){1,7}[A-Z0-9]{1,4})\b/g;
const PHONE_REGEX = /(\+31[\s-]?(?:6[\s-]?\d{2}[\s-]?\d{2}[\s-]?\d{2}[\s-]?\d{2}|\d{2}[\s-]?\d{7}|\d{3}[\s-]?\d{6,7})|\b0(?:6[\s-]?\d{2}[\s-]?\d{2}[\s-]?\d{2}[\s-]?\d{2}|\d{2}[\s-]?\d{7}|\d{3}[\s-]?\d{6,7}))\b/g;
const EMAIL_REGEX = /\b[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}\b/g;
const POSTCODE_REGEX = /\b\d{4}\s?[A-Z]{2}\b(?:\s+\d{1,4}[a-zA-Z]?)?\b/g;
const BIRTHDATE_REGEX = /\b(\d{1,2}[-\/]\d{1,2}[-\/]\d{4}|\d{1,2}\s+(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december)\s+\d{4})\b/gi;

function looksLikeBSN(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 8 || digits.length === 9;
}

export function anonymize(input: string): AnonymizationResult {
  let text = input;
  const redacted: string[] = [];

  text = text.replace(BSN_REGEX, (match) => {
    if (looksLikeBSN(match)) {
      redacted.push(`BSN: ${match}`);
      return '[BSN VERWIJDERD]';
    }
    return match;
  });

  text = text.replace(IBAN_REGEX, (match) => {
    const clean = match.replace(/\s/g, '');
    if (clean.length >= 15 && clean.length <= 34) {
      redacted.push(`IBAN: ${match.trim()}`);
      return '[IBAN VERWIJDERD]';
    }
    return match;
  });

  text = text.replace(EMAIL_REGEX, (match) => {
    redacted.push(`E-mail: ${match}`);
    return '[EMAIL VERWIJDERD]';
  });

  text = text.replace(PHONE_REGEX, (match) => {
    redacted.push(`Telefoon: ${match}`);
    return '[TELEFOON VERWIJDERD]';
  });

  text = text.replace(POSTCODE_REGEX, (match) => {
    redacted.push(`Postcode: ${match}`);
    return '[POSTCODE VERWIJDERD]';
  });

  text = text.replace(BIRTHDATE_REGEX, (match) => {
    redacted.push(`Geboortedatum: ${match}`);
    return '[DATUM VERWIJDERD]';
  });

  return { text, redacted };
}