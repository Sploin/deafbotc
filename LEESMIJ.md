# Blood on the Clocktower – Deafmeeples (WorkAdventure-map)

Gebaseerd op de WorkAdventure Map Starter Kit. De kaart is `botc.tmj`.

## Online zetten (GitHub Pages)
1. Push deze repo naar GitHub (branch `master`).
2. De workflow "Build and deploy" bouwt de kaart en zet hem op de branch `gh-pages`.
3. Zet in de repo onder Settings > Pages de bron op branch `gh-pages`, map `/ (root)`.
4. De kaart staat dan op `https://<gebruikersnaam>.github.io/<repo>/botc.tmj`.
   Plak die URL in WorkAdventure bij My Worlds > Choose your map > Custom.

Let op: GitHub Pages werkt gratis alleen voor een publieke repo.

## Lokaal testen
`npm install` en daarna `npm run dev`, kies `botc.tmj`.

## Ruimtes (laag `floorLayer`)
| Gebied | Werking |
|---|---|
| townsquare | WA-videoruimte voor iedereen, 15 plekken in een kring |
| storyteller | Eigen WA-videoruimte voor de nacht, 1-op-1 |
| grimoire | SPATIE opent clocktower.online |
| fluisterhoek-1/2/3 | Eigen privé WA-videoruimte |
| slaapzaal | Stille zone voor de nacht |
| script-en-rollen | SPATIE opent de BotC-wiki |
| entree | Startpositie |

## Voor dove spelers
- **Eigen camera van WorkAdventure**: geen Jitsi. Plein, storyteller-kamer en fluisterhoeken gebruiken `speakerMegaphone` (een eigen WorkAdventure-videoruimte per gebied).
- **Tekstborden**: bij het binnenlopen van een ruimte verschijnt onderin een korte uitleg.
- **Dag/nacht**: de storyteller loopt naar de lessenaar linksboven in de storyteller-kamer en drukt op SPATIE.
  Iedereen krijgt dan bovenin een duidelijke balk: donkerblauw voor NACHT (blijft staan), geel voor DAG.
  De stand wordt bewaard in de variabele `fase` (laag `floorLayer`).
