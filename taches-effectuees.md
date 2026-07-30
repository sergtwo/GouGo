# Historique d'Avancement du Projet (Tâches Effectuées)

Ce fichier répertorie chronologiquement l'ensemble des modifications apportées au projet GouGo, classées par session de travail.

---

## 📅 Session du 27 Juillet 2026

- **Restauration de la Page d'Accueil (`Home.jsx`)** :
  - Restauration complète du composant de la page d'accueil avec son design immersif jaune.
  - Alignement horizontal de "GOU" et "GO" côte à côte sous forme d'un seul mot joint (sans espace intermédiaire).
  - Conservation de l'apparence originale de "GO" (fond transparent et contour Navy).
  - Agrandissement massif des polices de caractères et des boutons d'appels à l'actions pour lever toute timidité visuelle.
  - Amélioration des contrastes globaux (Navy sur fond Jaune `#ffcc00`).
- **Comportement du Curseur de Souris (`Cursor.jsx` & `App.css`)** :
  - Désactivation du curseur personnalisé par défaut sur l'ensemble de la page pour éliminer l'effet de ralentissement.
  - Activation de l'effet de curseur stylisé uniquement lors des survols (`hover`) sur les éléments interactifs.
- **Scroll Storytelling & Effets Visuels (`Home.jsx`)** :
  - Masque de révélation circulaire (`clip-path`) calé sur le défilement pour la section Mission.
  - Cercles et anneaux graphiques SVG animés pour les statistiques clés.
  - Révélation de texte mot par mot avec rotation 3D et effet de décalage (`stagger`) pour le Manifesto.
- **Carrousel 3D & Galerie Interactifs (`Work.jsx` & `App.css`)** :
  - Intégration d'une galerie interactive en perspective 3D (disposée en orbite).
  - Désactivation du glisser-déposer (drag-and-drop) instable au profit de boutons flèches directionnelles (`←` et `→`) très fluides et réactifs.
  - Conservation de la navigation clavier avec les flèches directionnelles.
  - Effets d'élévation et ombrage 3D au survol des cartes.
  - Ajout d'un sélecteur de vue (Carrousel 3D / Grille Bento) pour s'adapter à toutes les configurations.
  - Intégration de filtres animés.
- **Modernisation du Footer (`Footer.jsx`)** :
  - Refonte de l'appel à l'action final avec survol à gradient de couleur et glissement dynamique.
- **Harmonisation & Contrôle Qualité des Pages Secondaires (`Services.jsx`, `Studio.jsx`, `Formats.jsx`, `Process.jsx`)** :
  - Correction des contrastes et de la lisibilité des textes blancs sur fond jaune en passant la typographie en couleur Navy.
  - Résolution des classes CSS invalides (remplacement des préfixes erronés par les jetons de couleur officiels du projet).
  - Uniformisation des tailles de police sur les manifestes et slogans.
  - Ajout de bordures douces et d'ombres portées sur les conteneurs d'images des services et des formats.
- **Modifications d'Interface utilisateur supplémentaires (`Work.jsx`, `Nav.jsx`, `App.css`)** :
  - Retrait définitif de la grille bento de la page Work (carrousel 3D conservé comme vue unique).
  - Intégration d'un bouton de changement de langue (ENG / FR) dans l'en-tête de navigation (`Nav.jsx`) reprenant le style de l'ancien sélecteur de vue.
  - Résolution complète du problème d'invisibilité des textes blancs sur les boutons (gradient, navy, et états actifs des filtres/langues) en isolant et forçant la couleur blanche sur les boutons et leurs enfants.
  - Retrait complet des halos de couleur/gradients de fond décoratifs sur toutes les pages pour épurer le design.
  - Correction du dysfonctionnement du Carrousel 3D lors du changement de filtre : la rotation est réinitialisée automatiquement (`rotationY = 0`) au chargement d'une nouvelle catégorie pour éviter les décalages de perspective, et les flèches directionnelles se masquent automatiquement si la catégorie ne contient qu'un seul ou aucun projet.
- **Refonte typographique et comportementale globale (`App.js`, `App.css`, `Work.jsx`, `Services.jsx`, `Studio.jsx`, `Formats.jsx`, `Process.jsx`, `Magnetic.jsx`)** :
  - Harmonisation des grands titres (H1) de toutes les pages secondaires avec la police et le style de contour transparent ("outline" noir comme le "GO" de la page d'accueil).
  - Désactivation totale du curseur personnalisé circulaire au survol (restauration du comportement de curseur système par défaut).
  - Suppression de l'effet d'attraction "Magnetic" flottant sur les boutons (désormais statiques et réactifs au clic classique).
  - Ajustements majeurs sur le Carrousel 3D :
    - Retrait définitif des onglets de filtres au-dessus du carrousel.
    - Correction du format des visuels pour les afficher en entier (`object-contain` dans un cadre dédié) sans rognage inférieur.
    - Seule la carte en premier plan (tuile active) est cliquable (bloquant l'interaction/clic sur les cartes arrière en perspective grâce à `pointer-events-none opacity-20`).
    - Retrait des textes d'instructions utilisateur redondants sous le carrousel.
- **Optimisations de Performance & Ergonomie Visuelle (`.env`, `Home.jsx`, `App.css`, `Work.jsx`, `Services.jsx`, `Studio.jsx`, `Formats.jsx`, `Process.jsx`)** :
  - Division du temps de build par 4 en désactivant la génération de Source Maps (`GENERATE_SOURCEMAP=false` dans `.env`).
  - Suppression des warnings ESLint par le retrait d'imports inutilisés (`ScaleIn`, `motion`, `AnimatePresence`, `LineReveal`).
  - Remplacement du dégradé violet des boutons par un dégradé rose-orange dynamique et moderne (`#ff3b7b` à `#ff7a1a`), inspiré de la maquette utilisateur.
  - Résolution des titres H1 invisibles en supprimant le composant `<LineReveal>` (qui bloquait le défilement et le rendu à cause d'un deadlock d'intersection) et ajustement du contour transparent à `4px` et de la taille à `clamp(80px, 17vw, 240px)`.
  - Implémentation d'une transition interactive de type diaporama ("slide") pour le Hero de la page d'accueil, recalant automatiquement et de manière fluide l'utilisateur sur la section suivante lors du premier scroll. Utilisation d'un écouteur d'événement `wheel` en mode capture (`capture: true`) avec `e.preventDefault()` pour intercepter et bloquer le scroll natif, associé à l'option `lock: true` de Lenis `scrollTo` et un délai de sécurité de `150ms` après `onComplete` pour absorber l'inertie des trackpads.




---

## 📅 Session du 30 Juillet 2026

- **Section Hook & Animation d'Agrandissement au Scroll (`Home.jsx`)** :
  - **Recalage typographique** : Agencement exact du bloc typographique en 4 lignes (`WE ANIMATE`, `*(image)`, `YOUR`, `STORIES`).
  - **Gestion de l'espacement** : Suppression des espaces vides entre les sections et ajustement du padding interne (`pt-72 md:pt-96`).
  - **Vidéo d'agrandissement au scroll** : Remplacement de l'image statique par la vidéo `Zalat_Bgd.webm` (lecture automatique, boucle fluide, muet).
  - **Rendu sans rognage** : Remplacement de la transformation d'échelle par une animation directe de largeur de conteneur (`width: containerWidth` de 65% à 100% écran) pour préserver le ratio d'aspect HD d'origine sans découpe haut/bas.
  - **Image d'arrière-plan avec mode de fusion** : Intégration de `bgd_hook.png` puis de `bgd_hook0.png` comme arrière-plan sur l'ensemble du conteneur parent pour couvrir la hauteur complète sans interruption.

- **Bouton CTA "START YOUR PROJECT NOW" (`Home.jsx`)** :
  - **Positionnement** : Emplacement du bouton directement sous la ligne `STORIES`.
  - **Charte Graphique** : Contour bleu Navy officiel (`border-4 border-navy`) avec la couleur `#17164D`.
  - **États au repos & survol** : Inversion dynamique des couleurs (fond plein bleu Navy au repos avec texte blanc, passage en fond transparent et texte bleu au survol).

- **Bandeau de Confiance / Logos Marquee (`Marquee.jsx` & `App.css`)** :
  - **Accélération matérielle GPU** : Passage aux transformations 3D (`translate3d(0, 0, 0)` à `translate3d(-100%, 0, 0)`) et ajout de `will-change: transform` sur `.marquee-track` pour éliminer les saccades.
  - **Style du titre** : Agrandissement de la taille du titre *"Ils nous font confiance"* (`text-base md:text-xl`) et suppression des lignes de bordure supérieure/inférieure.

- **Refonte de la section Manifesto (`Home.jsx`)** :
  - **Logo GOUGO STUDIO** : Reproduction fidèle de la maquette avec grand logo `GOU` (texte blanc) + `GO` (contour blanc `WebkitTextStroke: 2.5px`) à `108px` et texte `S T U D I O` en dessous avec espacement de lettres élargi (`tracking-[0.62em]`).
  - **Typographie & Lignes** : Structuration exacte du titre en 2 lignes (*"Animation is not a format. / It is a language."*).
  - **Bouton CTA** : Intégration du bouton `CREATE WITH GOUGO →` blanc au repos (texte bleu), et bleu navy au survol (texte blanc + contour blanc).
  - **Mise en page & Arrière-plan** : Suppression du fond arrondi pour une section 100% largeur écran (`rounded-none mb-0`) avec intégration de l'image `bgd_Manifesto.png` en mode de fusion Obscurcir (`backgroundBlendMode: "darken"`) sur le fond bleu `#17164D`.

- **Nouvelle section "Powered by Creative Direction" (`Home.jsx`)** :
  - **Design & Contenus** : Section sur fond noir `#151515` sans espace vide avec la section précédente, intégrant le titre en capitales blanches *"POWERED BY CREATIVE DIRECTION AND NEXT-GENERATION TECHNOLOGIES"* et le sous-titre grisé.
  - **Carrousel vidéo infini** : Intégration d'une bande défilante infinie fluide composée de 12 tuiles au format portrait 9/16 jouant en boucle la vidéo `moto.mp4`.
