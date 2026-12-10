// ==UserScript==
// @name         PropHawk — panier Lollybet
// @namespace    https://yoa2n11.github.io/prophawk-calculateur/
// @version      1.0
// @description  Lien d'alerte PropHawk Lollybet (…/match_123?ph=<issue>) : met la cote de l'alerte dans le bulletin de pari.
// @match        https://www.lolly-bet99.com/*
// @match        https://lolly-bet99.com/*
// @run-at       document-start
// @grant        none
// @downloadURL  https://yoa2n11.github.io/prophawk-calculateur/prophawk-lollybet.user.js
// @updateURL    https://yoa2n11.github.io/prophawk-calculateur/prophawk-lollybet.user.js
// ==/UserScript==
//
// Utilisateur 10/12 : « mets aussi le lien vers le panier ». Lollybet (plateforme esportings) n'a pas d'adresse qui
// remplit le bulletin ; la page en a la fonction (SGSportsBook.SBApi.createClient().setBetslipItems), appelée par ses
// propres encarts « événements populaires ». Ce script l'appelle avec l'issue donnée par ?ph= dans le lien de l'alerte,
// quand le module paris de la page est chargé (même méthode que le panier Winamax). Le bulletin est remplacé par ce pari.
(function () {
  "use strict";
  const m = location.search.match(/[?&]ph=(\d+)/);
  if (!m) return;
  const issue = Number(m[1]);
  const W = window;
  let fait = false;

  const remplir = () => {
    if (fait) return true;
    const api = W.SGSportsBook && W.SGSportsBook.SBApi;
    if (!api) return false;
    try {
      api.createClient().setBetslipItems({ outcomeIds: [issue], params: { betTypeId: 1 } });
      fait = true;
      // ?ph= retiré de l'adresse : pas de nouveau remplissage si la page est rechargée
      history.replaceState(history.state, "", location.href.replace(/([?&])ph=\d+&?/, "$1").replace(/[?&](#|$)/, "$1"));
    } catch (e) {
      console.warn("PropHawk panier Lollybet :", e);
    }
    return fait;
  };

  // 1) Au chargement du module paris : la page pose window.ON_SPORTSBOOK_API_LOADED, que le module appelle une fois prêt
  let orig;
  try {
    Object.defineProperty(W, "ON_SPORTSBOOK_API_LOADED", {
      configurable: true,
      get: () => (orig ? function () { const r = orig.apply(this, arguments); setTimeout(remplir, 800); return r; } : orig),
      set: (f) => { orig = f; },
    });
  } catch (e) { /* propriété déjà posée : la boucle ci-dessous suffit */ }

  // 2) Filet : script injecté tard (téléphone) ou appel manqué → essai toutes les secondes, une fois la page affichée
  const debut = Date.now();
  const t = setInterval(() => {
    const pret = document.body && /Bulletin de pari/i.test(document.body.innerText || "");
    if ((pret && Date.now() - debut > 3000 && remplir()) || fait || Date.now() - debut > 60000) clearInterval(t);
  }, 1000);
})();
