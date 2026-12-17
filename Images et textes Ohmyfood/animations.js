// ===== FAVORIS =====
const CLE_STOCKAGE = 'ohmyfood-favoris';

// Lit les favoris enregistrés (objet vide si rien ou si erreur)
function lireFavoris() {
  try {
    return JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || {};
  } catch (erreur) {
    return {};
  }
}

// Enregistre les favoris (sans planter si le stockage est bloqué)
function enregistrerFavoris(favoris) {
  try {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(favoris));
  } catch (erreur) {
    // Le cœur change quand même à l'écran
  }
}

// Met à jour l'apparence d'un cœur : plein (actif) ou vide
function afficherFavori(bouton, actif) {
  const icone = bouton.querySelector('i');
  bouton.classList.toggle('actif', actif);
  bouton.setAttribute('aria-pressed', actif);
  if (icone) {
    icone.classList.toggle('fa-solid', actif);
    icone.classList.toggle('fa-regular', !actif);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const favoris = lireFavoris();
  const boutons = document.querySelectorAll('.favori');

  // Au chargement : on applique l'état enregistré
  boutons.forEach(function (bouton) {
    const id = bouton.dataset.id;
    if (id in favoris) {
      afficherFavori(bouton, favoris[id]);
    }
  });

  // Au clic : on bascule et on enregistre
  boutons.forEach(function (bouton) {
    bouton.addEventListener('click', function () {
      const actif = !bouton.classList.contains('actif');
      afficherFavori(bouton, actif);
      favoris[bouton.dataset.id] = actif;
      enregistrerFavoris(favoris);
    });
  });
});