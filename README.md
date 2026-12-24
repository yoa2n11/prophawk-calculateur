# Calculateur PropHawk

Calculateur de surebet ouvert depuis les alertes Telegram @PropHawkBot.
Page construite depuis le site PropHawk (`npm run calculateur` dans `web/app`) : ne pas la modifier à la main.
Sans lien : saisie libre de 2 à 4 issues. Lien pré-rempli : `#m=<match>&t=<pari>&s=<issue>~<site>~<cote>&s=…`

Conversion de freebet : `s=<issue>~<site>~<cote>~fb` pour l'issue jouée en freebet (mise non rendue), `f=<montant>`
(10 € par défaut) ; en tête le taux de conversion = gain garanti / montant du freebet.

Plusieurs combinaisons (message fondu) : `o=` avant chacune après la première (`#m=…&t=…&s=…&s=…&o=&s=…&s=…`), un onglet par combinaison, la première ouverte. Boutons de mise rapide 25 / 50 / 100 € sous chaque issue (plafonds Unibet fréquents).

## Winamax : pari au ticket

`prophawk-winamax.user.js` (Tampermonkey / Violentmonkey) : sur un lien d'alerte
`https://www.winamax.fr/paris-sportifs/match/<n°>?ph=<pari>-<issue>`, met la cote au ticket par la fonction du site
`window.navigateBetting` (ne valide rien). Installation : ouvrir
https://yoa2n11.github.io/prophawk-calculateur/prophawk-winamax.user.js avec l'extension installée.
