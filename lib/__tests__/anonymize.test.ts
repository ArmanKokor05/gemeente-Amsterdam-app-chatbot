/**
 * @file anonymize.test.ts
 * @description Integratietests voor lib/anonymize.ts
 *
 * Uitvoeren:
 *   npx jest anonymize.test.ts
 *   of: npx jest --coverage
 *
 * Vereisten:
 *   npm install --save-dev jest ts-jest @types/jest
 *   en in jest.config.js: preset: 'ts-jest'
 */

import { anonymize, AnonymizationResult } from '../anonymize';

// ---------------------------------------------------------------------------
// Hulpfuncties
// ---------------------------------------------------------------------------

/** Controleer dat de tekst het patroon NIET meer bevat na anonimisering */
function expectRedacted(result: AnonymizationResult, forbidden: string) {
  expect(result.text).not.toContain(forbidden);
}

/** Controleer dat de redacted-array een beschrijving bevat die begint met prefix */
function expectLogContains(result: AnonymizationResult, prefix: string) {
  expect(result.redacted.some((r: string) => r.startsWith(prefix))).toBe(true);
}

// ===========================================================================
// 1. BSN-nummers
// ===========================================================================
describe('BSN-anonimisering', () => {
  test('TC-BSN-01: standaard 9-cijferig BSN', () => {
    const result = anonymize('Mijn BSN is 123456789.');
    expectRedacted(result, '123456789');
    expect(result.text).toContain('[BSN VERWIJDERD]');
    expectLogContains(result, 'BSN:');
  });

  test('TC-BSN-02: 8-cijferig BSN (oudere formaten)', () => {
    const result = anonymize('BSN: 12345678');
    expectRedacted(result, '12345678');
    expect(result.text).toContain('[BSN VERWIJDERD]');
  });

  test('TC-BSN-03: BSN met punten (xxx.xxx.xxx)', () => {
    const result = anonymize('Burgerservicenummer: 123.456.789');
    expectRedacted(result, '123.456.789');
    expect(result.text).toContain('[BSN VERWIJDERD]');
  });

  test('TC-BSN-04: BSN midden in een zin', () => {
    const result = anonymize('Geef uw BSN 987654321 op bij de balie.');
    expectRedacted(result, '987654321');
  });

  test('TC-BSN-05: getal met 7 cijfers wordt NIET als BSN behandeld', () => {
    const result = anonymize('Referentienummer: 1234567');
    expect(result.text).toContain('1234567');
    expect(result.redacted).toHaveLength(0);
  });

  test('TC-BSN-06: meerdere BSN-nummers in één tekst', () => {
    const result = anonymize('BSN aanvrager: 111222333, BSN partner: 444555666.');
    expect(result.text).not.toContain('111222333');
    expect(result.text).not.toContain('444555666');
    expect(result.redacted.filter((r: string) => r.startsWith('BSN:')).length).toBe(2);
  });
});

// ===========================================================================
// 2. IBAN-nummers
// ===========================================================================
describe('IBAN-anonimisering', () => {
  test('TC-IBAN-01: Nederlands IBAN standaard formaat', () => {
    const result = anonymize('Mijn rekening is NL91ABNA0417164300.');
    expectRedacted(result, 'NL91ABNA0417164300');
    expect(result.text).toContain('[IBAN VERWIJDERD]');
    expectLogContains(result, 'IBAN:');
  });

  test('TC-IBAN-02: IBAN met spaties (gegroepeerd)', () => {
    const result = anonymize('IBAN: NL91 ABNA 0417 1643 00');
    expect(result.text).not.toContain('NL91 ABNA');
    expect(result.text).toContain('[IBAN VERWIJDERD]');
  });

  test('TC-IBAN-03: Duits IBAN', () => {
    const result = anonymize('Betaal naar DE89370400440532013000.');
    expectRedacted(result, 'DE89370400440532013000');
    expect(result.text).toContain('[IBAN VERWIJDERD]');
  });

  test('TC-IBAN-04: Belgisch IBAN', () => {
    const result = anonymize('Rekening: BE68539007547034');
    expectRedacted(result, 'BE68539007547034');
  });

  test('TC-IBAN-05: te kort patroon wordt NIET als IBAN behandeld', () => {
    const result = anonymize('Code: NL12AB');
    expect(result.text).toContain('NL12AB');
  });

  test('TC-IBAN-06: twee IBANs in één bericht', () => {
    const result = anonymize(
      'Van NL91ABNA0417164300 naar NL02ABNA0123456789.'
    );
    expect(result.text).not.toContain('NL91ABNA');
    expect(result.text).not.toContain('NL02ABNA');
    expect(result.redacted.filter((r: string) => r.startsWith('IBAN:')).length).toBe(2);
  });
});

// ===========================================================================
// 3. Telefoonnummers
// ===========================================================================
describe('Telefoonanonimisering', () => {
  test('TC-TEL-01: Nederlands mobiel nummer (06)', () => {
    const result = anonymize('Bel me op 0612345678.');
    expectRedacted(result, '0612345678');
    expect(result.text).toContain('[TELEFOON VERWIJDERD]');
    expectLogContains(result, 'Telefoon:');
  });

  test('TC-TEL-02: mobiel met spaties (06 12 34 56 78)', () => {
    const result = anonymize('Nummer: 06 12 34 56 78');
    expect(result.text).not.toContain('06 12 34 56 78');
  });

  test('TC-TEL-03: vast nummer met netnummer (020)', () => {
    const result = anonymize('Stadsdeel: 020 5551234.');
    expectRedacted(result, '020 5551234');
  });

  test('TC-TEL-04: internationaal formaat +31', () => {
    const result = anonymize('WhatsApp: +31612345678');
    expectRedacted(result, '+31612345678');
    expect(result.text).toContain('[TELEFOON VERWIJDERD]');
  });

  test('TC-TEL-05: +31 met streepjes (+31 6-12345678)', () => {
    const result = anonymize('Tel: +31 6-12345678');
    expect(result.text).not.toContain('+31 6-12345678');
  });

  test('TC-TEL-06: drie telefoonnummers tegelijk', () => {
    const result = anonymize(
      'Nummers: 0612345678, 0201234567 en +31687654321.'
    );
    expect(result.redacted.filter((r: string) => r.startsWith('Telefoon:')).length).toBe(3);
  });
});

// ===========================================================================
// 4. E-mailadressen
// ===========================================================================
describe('E-mailanonimisering', () => {
  test('TC-EMAIL-01: standaard e-mailadres', () => {
    const result = anonymize('Stuur naar jan.jansen@amsterdam.nl.');
    expectRedacted(result, 'jan.jansen@amsterdam.nl');
    expect(result.text).toContain('[EMAIL VERWIJDERD]');
    expectLogContains(result, 'E-mail:');
  });

  test('TC-EMAIL-02: e-mail met plus-teken', () => {
    const result = anonymize('E-mail: test+spam@gmail.com');
    expectRedacted(result, 'test+spam@gmail.com');
  });

  test('TC-EMAIL-03: e-mail met subdomein', () => {
    const result = anonymize('info@mail.gemeente.amsterdam.nl');
    expectRedacted(result, 'info@mail.gemeente.amsterdam.nl');
  });

  test('TC-EMAIL-04: twee e-mailadressen in één zin', () => {
    const result = anonymize(
      'CC: a@b.nl en ook c@d.com graag.'
    );
    expect(result.text).not.toContain('a@b.nl');
    expect(result.text).not.toContain('c@d.com');
    expect(result.redacted.filter((r: string) => r.startsWith('E-mail:')).length).toBe(2);
  });

  test('TC-EMAIL-05: ongeldige e-mail zonder TLD wordt NIET verwijderd', () => {
    const result = anonymize('Geen e-mail: gebruiker@');
    expect(result.text).toContain('gebruiker@');
  });
});

// ===========================================================================
// 5. Postcodes
// ===========================================================================
describe('Postcodeanonimisering', () => {
  test('TC-PC-01: standaard postcode (1234 AB)', () => {
    const result = anonymize('Ik woon op postcode 1234 AB.');
    expectRedacted(result, '1234 AB');
    expect(result.text).toContain('[POSTCODE VERWIJDERD]');
    expectLogContains(result, 'Postcode:');
  });

  test('TC-PC-02: postcode zonder spatie (1234AB)', () => {
    const result = anonymize('Adres: 1234AB');
    expectRedacted(result, '1234AB');
  });

  test('TC-PC-03: postcode met huisnummer (1234 AB 15)', () => {
    const result = anonymize('Adres: 1234 AB 15');
    expect(result.text).not.toContain('1234 AB 15');
  });

  test('TC-PC-04: postcode met huisnummer toevoeging (1234 AB 15a)', () => {
    const result = anonymize('Woonadres: 1234 AB 15a');
    expect(result.text).not.toContain('1234 AB 15a');
  });

  test('TC-PC-05: meerdere postcodes', () => {
    const result = anonymize('Van 1011 AA naar 2595 AJ reizen.');
    expect(result.redacted.filter((r: string) => r.startsWith('Postcode:')).length).toBe(2);
  });
});

// ===========================================================================
// 6. Geboortedata
// ===========================================================================
describe('Geboortedatumanonimisering', () => {
  test('TC-DATUM-01: datum in dd-mm-jjjj formaat', () => {
    const result = anonymize('Geboortedatum: 01-01-1990.');
    expectRedacted(result, '01-01-1990');
    expect(result.text).toContain('[DATUM VERWIJDERD]');
    expectLogContains(result, 'Geboortedatum:');
  });

  test('TC-DATUM-02: datum met slashes (15/03/1985)', () => {
    const result = anonymize('Geboren op 15/03/1985.');
    expectRedacted(result, '15/03/1985');
  });

  test('TC-DATUM-03: datum uitgeschreven (3 april 1992)', () => {
    const result = anonymize('Geboortedatum: 3 april 1992');
    expectRedacted(result, '3 april 1992');
  });

  test('TC-DATUM-04: datum uitgeschreven hoofdletter maand (21 Januari 2000)', () => {
    const result = anonymize('Geboren: 21 Januari 2000');
    expectRedacted(result, '21 Januari 2000');
  });

  test('TC-DATUM-05: twee datums in één bericht', () => {
    const result = anonymize(
      'Aanvrager geboren op 01-01-1980, partner op 15/06/1982.'
    );
    expect(result.redacted.filter((r: string) => r.startsWith('Geboortedatum:')).length).toBe(2);
  });
});

// ===========================================================================
// 7. Gecombineerde scenario's (integratie)
// ===========================================================================
describe('Gecombineerde anonimisering', () => {
  test('TC-COMBO-01: volledig formulierbericht met meerdere typen', () => {
    const input = [
      'Naam: Jan Jansen',
      'BSN: 123456789',
      'IBAN: NL91ABNA0417164300',
      'Telefoon: 0612345678',
      'E-mail: jan@amsterdam.nl',
      'Adres: 1234 AB 10',
      'Geboortedatum: 01-01-1990',
    ].join('\n');

    const result = anonymize(input);

    expect(result.text).not.toContain('123456789');
    expect(result.text).not.toContain('NL91ABNA');
    expect(result.text).not.toContain('0612345678');
    expect(result.text).not.toContain('jan@amsterdam.nl');
    expect(result.text).not.toContain('1234 AB');
    expect(result.text).not.toContain('01-01-1990');
    expect(result.redacted.length).toBeGreaterThanOrEqual(6);
  });

  test('TC-COMBO-02: lege string geeft lege output terug', () => {
    const result = anonymize('');
    expect(result.text).toBe('');
    expect(result.redacted).toHaveLength(0);
  });

  test('TC-COMBO-03: tekst zonder gevoelige data blijft ongewijzigd', () => {
    const input = 'Wanneer wordt mijn afval opgehaald in Amsterdam?';
    const result = anonymize(input);
    expect(result.text).toBe(input);
    expect(result.redacted).toHaveLength(0);
  });

  test('TC-COMBO-04: BSN én IBAN in zelfde zin', () => {
    const result = anonymize(
      'Stuur terugbetaling voor BSN 987654321 naar NL02ABNA0123456789.'
    );
    expect(result.text).not.toContain('987654321');
    expect(result.text).not.toContain('NL02ABNA');
    expect(result.redacted.length).toBeGreaterThanOrEqual(2);
  });

  test('TC-COMBO-05: retourwaarde heeft correct type AnonymizationResult', () => {
    const result = anonymize('Test 123456789');
    expect(result).toHaveProperty('text');
    expect(result).toHaveProperty('redacted');
    expect(typeof result.text).toBe('string');
    expect(Array.isArray(result.redacted)).toBe(true);
  });

  test('TC-COMBO-06: tekst met emoji en speciale tekens crasht niet', () => {
    expect(() =>
      anonymize('🙏 Hulp nodig! BSN: 123456789 📋')
    ).not.toThrow();
    const result = anonymize('🙏 Hulp nodig! BSN: 123456789 📋');
    expect(result.text).not.toContain('123456789');
  });

  test('TC-COMBO-07: lange tekst met meerdere paragrafen', () => {
    const input = `
      Geachte gemeente,

      Ik wil graag een vergunning aanvragen. Mijn gegevens zijn:
      BSN: 111222333
      IBAN: NL91ABNA0417164300
      Tel: 06 98 76 54 32
      E-mail: piet@example.com
      Adres: 2500 GH 3b
      Geboortedatum: 12 maart 1975

      Ik verzoek u vriendelijk dit te verwerken.
      Met vriendelijke groet, Piet
    `;
    const result = anonymize(input);
    expect(result.text).not.toContain('111222333');
    expect(result.text).not.toContain('NL91ABNA');
    expect(result.text).not.toContain('06 98 76 54 32');
    expect(result.text).not.toContain('piet@example.com');
    expect(result.text).not.toContain('2500 GH');
    expect(result.text).not.toContain('12 maart 1975');
    expect(result.redacted.length).toBeGreaterThanOrEqual(6);
  });
});