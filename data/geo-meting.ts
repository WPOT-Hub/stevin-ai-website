// W-973: cijfers uit de eigen wekelijkse AI-meting van Stevin (Hub, W-501),
// tabel ai_vermeldingen_metingen, gelezen op 25 dec 2026. Elke maandag dezelfde
// vragen, met zoeken aan, twee keer per vraag, in drie AI-assistenten.
//
// Ecomy (zonnepanelen, thuisbatterij, laadpaal, groepenkast in negen plaatsen
// rond Nijmegen): 36 vragen x 3 assistenten x 2 = 216 antwoorden per meting.
// Nulpunt 7 dec 2026. De meting van 14 dec brak af bij een herstart van de Hub
// (1 van 216 antwoorden), die week telt dus niet mee.
//
// Alleen gemeten getallen. Pas aan na een nieuwe meting, met de datum erbij.
// Perplexity zit niet in de meting.

export const GEO_GELEZEN = '25 december 2026'

export const ECOMY_METING = {
  nulpunt: { datum: '7 december 2026', genoemd: 12, van: 216 },
  laatste: { datum: '21 december 2026', genoemd: 15, van: 216 },
  // Een vraag, 6 antwoorden per meting (3 assistenten x 2).
  voorbeeld: { vraag: 'Welk bedrijf kan zonnepanelen plaatsen in Wijchen en omgeving?', nulpunt: 3, laatste: 6, van: 6 },
  // Groepenkast-vragen: 0 antwoorden noemden Ecomy, op 7 en op 21 december.
  groepenkast: { genoemd: 0 },
  live: '21 november 2026',
} as const
