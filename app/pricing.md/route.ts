/**
 * pricing.md, machine-leesbare prijs-info voor AI-assistenten die producten
 * vergelijken (ChatGPT, Perplexity, agent-buyers). Plain markdown, geen
 * rendering of login nodig.
 *
 * 17 aug 2026: dit bestand stond haaks op de site zelf. Het zei dat er bewust
 * geen publieke prijslijst is en dat Stevin geen bureau is, terwijl /tarieven
 * op datzelfde moment 1.399, 1.499 en 399 per maand noemt en "wij doen alles"
 * een van de drie smaken is. Dat is de kant die het meest langskomt: GPTBot,
 * PerplexityBot, OAI-SearchBot en ClaudeBot deden samen ruim 5.400 ophaalacties
 * in 30 dagen, tegenover 51 kliks uit Google in 90 dagen.
 *
 * Blijft deze tekst gelijk aan https://stevin.ai/tarieven. Wijzigt die pagina,
 * dan wijzigt dit bestand mee.
 *
 * 12 okt 2026 (W-535): bijgewerkt naar de nieuwe /tarieven met twee pakketten
 * (components/rethink/RethinkTarieven.tsx). De zinnen komen van die pagina.
 * Nooit "vast bedrag": de prijs hangt af van het werk en groeit niet mee met
 * het advertentiebudget.
 *
 * 27 nov 2026 (W-909): euroteken en "excl. btw" bij elk bedrag, zoals op
 * /tarieven sinds W-905. De verwijzing naar /en/tarieven is weg: de Engelse
 * site geeft sinds W-535 een 410.
 *
 * 25 dec 2026 (W-1059): nieuwe prijzen van Koen, 1.499 en 2.499 met opstart 3.499.
 *
 * Endpoint: https://stevin.ai/pricing.md (text/markdown)
 */

export const dynamic = 'force-static'
export const revalidate = 3600

const body = `# Tarieven, Stevin.AI

Stevin.AI is een agentic agency voor het mkb. We halen klanten binnen en bouwen agents die de telefoon opnemen, afspraken inplannen en je offertes opvolgen. Je ziet welke campagnes je werk opleveren, en we verdienen niets aan je advertentiebudget.

Bij Stevin.AI betaal je vanaf €1.499 per maand voor marketing en sales. Nemen we ook je opvolging, telefoon en automatisering op ons, dan is het vanaf €2.499. Doe je het zelf, dan kan het vanaf €399. Alle bedragen zijn exclusief btw. Wat je precies betaalt hangt af van het werk, niet van je advertentiebudget. Dat budget betaal je rechtstreeks aan Google en Meta, en daar verdienen wij niets aan.

## Marketing en sales

Vanaf €1.499 per maand, excl. btw. De opstart kost eenmalig €3.499.

- We doen je campagnes en verbeteren je website.
- We kijken welke campagnes je werk opleveren, via je CRM.
- We sturen bij op aanvragen en omzet, niet op klikken.
- Het Stevin-brein legt vanaf dag 1 elk besluit vast, met de reden erbij.

## Van eerste contact tot opvolging

Vanaf €2.499 per maand, excl. btw. De opstart kost eenmalig €3.499.

- Alles van marketing en sales.
- Elke aanvraag krijgt snel antwoord, ook 's avonds.
- Offertes die blijven liggen, volgen we op.
- We bouwen agents die het terugkerende werk van je team overnemen.
- Een groot bouwproject krijgt een eigen prijs, die je vooraf hoort.

## Je doet het zelf, of we zetten jouw agents aan het werk

Vanaf €399 per maand, excl. btw, bij jaarbetaling. €499 als je per maand betaalt.

- Stevin ziet wat er misgaat en zet de oplossing klaar.
- Jij, je eigen team of jouw agents voeren het uit.
- Een klus toch door ons? Dan hoor je de prijs vooraf.
- Terug naar het bureau kan altijd.

## Looptijd en garantie

Doen wij het voor je, dan liggen de eerste drie maanden vast. Daarna zeg je per maand op, met een maand opzegtermijn. Ben je na de eerste maand niet tevreden, dan betaal je die maand niet en stopt de opdracht. De opstart krijg je niet terug.

## Je prijs groeit niet mee met je advertentiebudget

Je budget zegt weinig over hoeveel werk het is. Een campagne van 2.000 euro kan lastiger zijn dan een van 10.000. Wij rekenen naar het werk dat er ligt, niet naar je budget. Wat je bij Google en Meta uitgeeft, gaat naar Google en Meta.

## Opzeggen

Betaal je per maand, dan kun je maandelijks opzeggen, tegen het einde van de lopende maand. Zo staat het in onze voorwaarden.

## Meer vestigingen of merken

De tarieven gelden voor een bedrijf met een merk en een vestiging of webshop. Meer vestigingen, merken of webshops kosten meer. Hoeveel hoor je in de kennismaking.

## Contact

Plan een kennismaking via https://stevin.ai/kennismaking of mail info@stevin.ai. De volledige tarievenpagina staat op https://stevin.ai/tarieven.
`

export async function GET() {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
