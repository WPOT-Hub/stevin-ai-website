/**
 * Auteurs met een eigen profiel (W-939, 1 dec 2026).
 *
 * Een artikel met een mens als auteur krijgt Person-schema. Staat die mens
 * hier, dan komt er ook een link naar zijn profiel en de organisatie bij, zodat
 * Google en AI-systemen de auteur kunnen herkennen als dezelfde persoon als op
 * LinkedIn. Koen 1 dec 2026: "mijn naam mag er nu wel bij vaker als dat goed is".
 * Alleen bij artikelen die hij zelf onderschrijft; nieuwsberichten blijven op
 * naam van de redactie.
 */
export const AUTEURS: Record<string, { profiel: string }> = {
  'Koen Hoogenboom': { profiel: 'https://www.linkedin.com/in/khoogenboom/' },
}
