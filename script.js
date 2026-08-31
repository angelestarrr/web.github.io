// =============================================================
// hIgh Volume — script.js
// Ce script gère uniquement l'affichage des 3 onglets
// (Angèle / Meli / Colin) : un clic affiche le panneau
// correspondant et cache les deux autres.
// =============================================================

// On récupère tous les boutons d'onglets et tous les panneaux
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

// Fonction principale : active l'onglet demandé (par son nom, ex: "angele")
function activerOnglet(nomMembre) {

  // 1. On met à jour l'apparence de tous les boutons d'onglets
  tabs.forEach((tab) => {
    const estSelectionne = tab.dataset.member === nomMembre;

    // aria-selected sert à l'accessibilité (lecteurs d'écran)
    tab.setAttribute("aria-selected", estSelectionne ? "true" : "false");

    // tabindex : seul l'onglet actif est atteignable directement au clavier (Tab)
    tab.setAttribute("tabindex", estSelectionne ? "0" : "-1");
  });

  // 2. On affiche uniquement le panneau correspondant, on cache les autres
  panels.forEach((panel) => {
    const estLePanelDuMembre = panel.id === `panel-${nomMembre}`;

    if (estLePanelDuMembre) {
      panel.hidden = false; // on affiche
    } else {
      panel.hidden = true; // on cache
    }
  });
}

// On écoute le clic sur chaque onglet
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activerOnglet(tab.dataset.member);
  });
});

// =============================================================
// Bonus accessibilité : navigation au clavier avec les flèches
// gauche/droite, comme sur un vrai composant "tablist"
// =============================================================
const listeTabs = Array.from(tabs);

listeTabs.forEach((tab, index) => {
  tab.addEventListener("keydown", (evenement) => {
    let nouvelIndex = null;

    if (evenement.key === "ArrowRight") {
      nouvelIndex = (index + 1) % listeTabs.length; // onglet suivant (boucle à la fin)
    } else if (evenement.key === "ArrowLeft") {
      nouvelIndex = (index - 1 + listeTabs.length) % listeTabs.length; // onglet précédent
    }

    if (nouvelIndex !== null) {
      const prochainTab = listeTabs[nouvelIndex];
      prochainTab.focus();
      activerOnglet(prochainTab.dataset.member);
    }
  });
});

// Au chargement de la page, Angèle est déjà affichée par défaut dans le HTML,
// donc aucune action supplémentaire n'est nécessaire ici.
