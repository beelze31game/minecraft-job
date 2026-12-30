# 🟩 Minecraft Job — V2.2

**Le guide interactif des métiers des villageois, du craft et des échanges pour Minecraft Java Edition.**

[![Jouer avec Minecraft Job](https://img.shields.io/badge/Ouvrir-Minecraft%20Job-66cf83?style=for-the-badge)](https://beelze31game.github.io/minecraft-job/)
![Minecraft Java](https://img.shields.io/badge/Minecraft-Java%201.21-427a45)
![Version](https://img.shields.io/badge/Version-V2.2-2c8656)
![Langues](https://img.shields.io/badge/Langues-7-306ea9)

🌐 **Site officiel du projet :** [beelze31game.github.io/minecraft-job](https://beelze31game.github.io/minecraft-job/)

Minecraft Job aide les joueurs à créer un village fonctionnel, à préparer une salle d'échanges (*trading hall*), à identifier les blocs de métier et à réunir les ressources nécessaires sans multiplier les recherches dans les recettes et les tableaux de commerce.

Le projet est un site statique, gratuit à consulter, sans compte utilisateur ni serveur à configurer.

## 📑 Sommaire

- [Chiffres clés](#-chiffres-clés)
- [Fonctionnalités](#-fonctionnalités)
- [Les 13 métiers disponibles](#-les-13-métiers-disponibles)
- [Langues disponibles](#-langues-disponibles)
- [Exemples d'utilisation](#-exemples-dutilisation)
- [Sauvegarde et confidentialité](#-sauvegarde-et-confidentialité)
- [Installation et déploiement](#-installation-et-déploiement)
- [Structure du projet](#-structure-du-projet)
- [Compatibilité et limites](#-compatibilité-et-limites)
- [Évolutions envisagées](#-évolutions-envisagées)

## 📊 Chiffres clés

| Contenu | Quantité |
| :--- | ---: |
| Métiers des villageois | 13 |
| Entrées du catalogue d'échanges | 154 |
| Enchantements répertoriés | 39 |
| Langues de l'interface et du catalogue | 7 |
| Thèmes graphiques | 2 |

Les données de commerce sont des références indicatives issues du projet initial, pour Java Edition 1.21, sans rééquilibrage expérimental des échanges.

## 🎨 Mise à jour V2.2 — visuels Minecraft fournis

- Les 13 blocs de métier et les 20 ingrédients de base affichent les 33 images PNG/WebP fournies par le propriétaire du projet.
- Les images sont intégrées localement, sans recréation, redessin ni conversion.
- Les recettes, cartes et listes de ressources utilisent ces visuels. Les échanges affichent également les images disponibles et gardent les autres objets sous forme de texte, en attendant les images correspondantes.
- Les portraits d'artisans inventés de la V2.1 ont été retirés : aucun portrait officiel n'a été fourni.
- Les sept langues et toutes les fonctionnalités de la V2 sont conservées.

Les fichiers sont normalisés dans `assets/icons/`. Le fichier `ASSETS.md` indique les correspondances entre les fichiers reçus et les noms utilisés par le site. Les visuels Minecraft restent la propriété de leurs titulaires ; le projet est un guide communautaire non officiel.

## 🚀 Fonctionnalités

### 1. 🧑‍🌾 Explorateur des métiers

Une interface sous forme de cartes donne accès aux 13 métiers des villageois.

- Chaque carte affiche le nom du métier, son bloc de travail et une icône.
- Un clic sur la carte ouvre la recette correspondante.
- La recherche permet de retrouver un métier, un bloc de travail ou une ressource.
- Les recherches reconnaissent les noms français et leurs traductions dans les langues proposées.
- Le raccourci clavier `/` place le curseur dans la recherche des métiers ou des échanges.

### 2. ⭐ Système de favoris

Les métiers utilisés régulièrement peuvent être marqués d'une étoile.

- Clique sur l'étoile d'un métier pour l'ajouter ou le retirer de tes favoris.
- Active le filtre **Favoris** pour n'afficher que les éléments enregistrés.
- Les favoris sont mémorisés dans le navigateur, même après avoir fermé l'onglet.

Cette fonction est particulièrement utile pour préparer un village orienté enchantements, nourriture, équipement ou production d'émeraudes.

### 3. 🛠️ Recettes de fabrication interactives

Pour chaque bloc de métier, Minecraft Job présente la recette sous forme de grille.

- Affichage des ingrédients nécessaires et de leur disposition.
- Identification du résultat et du nombre d'objets obtenus par fabrication.
- Navigation récursive : clique sur un ingrédient pour consulter sa propre recette.
- Fil d'Ariane pour revenir aux étapes précédentes.
- Indication du mode de fabrication (craft ou cuisson au fourneau).
- Explications de récolte pour les ressources de base, lorsque disponibles.
- Alternative de fabrication du cuir à partir de peaux de lapin.

Il est possible de consulter directement les échanges liés au métier sélectionné ou d'ajouter son bloc au planificateur **Mon village**.

### 4. 📦 Calculateur de ressources

Le calculateur permet de déterminer les matières premières nécessaires à la fabrication d'un ou de plusieurs exemplaires d'un bloc.

1. Sélectionne un métier ou une ressource.
2. Choisis la quantité à fabriquer (entre 1 et 9 999 par type de bloc).
3. Consulte le total des ressources de base.
4. Coche les éléments au fur et à mesure de leur collecte.

Le calcul tient compte des recettes imbriquées et des surplus de fabrication. Il réutilise notamment les objets obtenus en lots, lorsque c'est possible.

La liste indique également le nombre de cuissons requises pour les ingrédients qui doivent passer au fourneau.

**Fonctions complémentaires :**

- Modification rapide des quantités avec les boutons `−` et `+`.
- Barre de progression basée sur le nombre de types de ressources cochés.
- Conservation locale des ressources cochées pour les quantités correspondantes.
- Copie de la liste complète dans le presse-papiers, avec une solution de copie manuelle si nécessaire.
- Remise à zéro des cases cochées.

> Le calcul part de zéro. Il ne soustrait pas l'inventaire réel du joueur et ne compte pas le combustible ni les outils requis pour la récolte. L'alternative du cuir peut être consultée, mais le calcul standard utilise le cuir comme matière première.

### 5. 💎 Catalogue des échanges

La rubrique **Échanges** centralise 154 entrées de commerce réparties entre les 13 professions.

Chaque ligne indique :

- Le métier concerné, lorsque tous les métiers sont affichés.
- Le niveau du villageois.
- Les objets ou émeraudes que le joueur donne.
- Les objets ou émeraudes que le joueur reçoit.

#### Filtres

| Filtre | Description |
| :--- | :--- |
| Tous les métiers | Consulter le catalogue complet |
| Métier individuel | Voir les offres d'une profession précise |
| Tous les niveaux | Afficher toutes les étapes de progression |
| Novice | Niveau 1 |
| Apprenti | Niveau 2 |
| Compagnon | Niveau 3 |
| Expert | Niveau 4 |
| Maître | Niveau 5 |
| Gagner des émeraudes | Repérer les offres donnant des émeraudes |
| Acheter des objets | Repérer les offres demandant des émeraudes |
| Recherche | Chercher un objet ou un métier dans les offres affichées |

Les filtres peuvent être combinés : par exemple, sélectionner le niveau novice et les offres permettant de gagner des émeraudes.

L'utilisateur peut alors comparer les offres pour organiser les métiers les plus utiles à son style de jeu.

### 6. 📚 Catalogue des livres enchantés

La rubrique présente 39 enchantements répertoriés, accessibles avec la vue de tous les métiers ou celle du bibliothécaire.

- Nom de l'enchantement.
- Niveaux disponibles dans le catalogue.
- Fourchette indicative du prix minimal et maximal en émeraudes pour chaque niveau.
- Identification des enchantements de trésor avec le symbole ✦.
- Recherche dédiée par nom d'enchantement.

**Exemples :** Raccommodage, Solidité, Fortune, Efficacité, Protection, Tranchant et Toucher de soie.

Les prix affichés correspondent à des fourchettes de base, en plus d'un livre normal, sans réduction particulière. Les enchantements non commercialisés, comme Vitesse des âmes, Furtivité rapide et Rafale de vent, ne sont pas inclus dans les offres du bibliothécaire.

> Les prix réels peuvent varier selon les conditions de jeu, la version, les remises, la demande et les règles de commerce actives. Le catalogue ne constitue pas un relevé en temps réel des échanges d'un monde.

### 7. 🏘️ Planificateur « Mon village »

Le planificateur permet de préparer plusieurs blocs de métiers dans un même projet.

- Ajout des blocs depuis une recette ou depuis le sélecteur du planificateur.
- Définition d'une quantité indépendante pour chaque profession.
- Modification et suppression d'un type de bloc.
- Affichage du nombre total de blocs de travail prévus.
- Calcul global des ressources nécessaires à l'ensemble du village.
- Réutilisation des surplus de fabrication entre les différentes recettes.
- Liste de collecte avec cases à cocher, progression et copie dans le presse-papiers.
- Sauvegarde automatique du projet sur l'appareil.
- Possibilité de vider le projet.

Cette fonctionnalité évite de calculer séparément les ressources de chaque poste de travail lors de la construction d'un village ou d'une salle d'échanges.

### 8. 🌗 Thèmes clair et sombre

Minecraft Job V2.2 utilise une interface moderne adaptée au thème gaming :

- Mode sombre anthracite avec accents émeraude.
- Mode clair alternatif.
- Cartes de métiers, panneaux de recettes et tableaux de commerce harmonisés.
- Menu de navigation vers la fabrication, les échanges et le planificateur.

Le thème peut être changé depuis la barre supérieure et est conservé dans le navigateur.

### 9. 📱 Interface responsive

Le site adapte sa présentation aux ordinateurs, tablettes et smartphones grâce à une mise en page flexible.

- Cartes qui se réorganisent selon la largeur de l'écran.
- Navigation compacte sur mobile.
- Tableaux d'échanges avec défilement horizontal lorsque nécessaire.
- Contrôles accessibles au clavier, indicateurs de focus et libellés de navigation.

Le site ne nécessite pas d'installation d'application mobile.

## 🧑‍🔧 Les 13 métiers disponibles

| Métier | Bloc de travail |
| :--- | :--- |
| 📖 Bibliothécaire | Pupitre |
| 🌱 Fermier | Composteur |
| 🔥 Forgeron d'armures | Haut fourneau |
| ⚙️ Forgeron d'armes | Meule |
| ⚒️ Forgeron d'outils | Table de forge |
| 🍖 Boucher | Fumoir |
| 🛢️ Pêcheur | Tonneau |
| 🗺️ Cartographe | Table de cartographie |
| 🧪 Prêtre | Alambic |
| 🪣 Tanneur | Chaudron |
| 🏹 Fléchier | Table d'archerie |
| 🪨 Maçon | Tailleur de pierre |
| 🧶 Berger | Métier à tisser |

Les villageois sans profession et les villageois en tenue verte non aptes au travail ne font pas partie des 13 professions.

## 🌍 Langues disponibles

Le site comporte un sélecteur multilingue dans sa barre supérieure.

| Langue | Code | Nom dans la langue |
| :--- | :---: | :--- |
| 🇫🇷 Français | FR | Français |
| 🇬🇧 Anglais | EN | English |
| 🇸🇦 Arabe | AR | العربية |
| 🇮🇹 Italien | IT | Italiano |
| 🇷🇺 Russe | RU | Русский |
| 🇪🇸 Espagnol | ES | Español |
| 🇩🇪 Allemand | DE | Deutsch |

Les traductions couvrent les menus, les métiers, les recettes, les ressources, les niveaux, les offres commerciales, les enchantements et le planificateur. Le mode arabe utilise une interface de droite à gauche (RTL), tout en conservant la disposition de la grille de fabrication.

La langue sélectionnée est mémorisée localement. Les traductions sont intégrées au projet : aucun service de traduction externe n'est nécessaire.

## 🎮 Exemples d'utilisation

### Exemple 1 : préparer un villageois bibliothécaire

1. Dans **Métiers & fabrication**, sélectionne le Bibliothécaire.
2. Consulte le craft du pupitre.
3. Clique sur la bibliothèque, le livre ou le papier pour découvrir les recettes intermédiaires.
4. Choisis une quantité d'un pupitre.
5. Le calculateur de la V2 affiche :

| Ressource de base | Quantité |
| :--- | ---: |
| Bûches | 3 |
| Cannes à sucre | 9 |
| Cuir | 3 |

Le calcul réutilise les surplus de planches et de dalles. Une fois les ressources réunies, coche-les pour suivre l'avancement.

### Exemple 2 : préparer plusieurs postes de travail

Pour créer deux postes de bibliothécaire et trois postes de fermier :

1. Ouvre **Mon village**.
2. Ajoute 2 pupitres et 3 composteurs.
3. Consulte le total de 5 blocs et la liste combinée des ressources.
4. Copie la liste ou coche les ressources déjà collectées.

### Exemple 3 : trouver un échange d'émeraudes

1. Ouvre **Échanges**.
2. Sélectionne **Tous les métiers**.
3. Choisis **Gagner des émeraudes**.
4. Filtre éventuellement sur le niveau **Novice**.
5. Compare les ressources demandées pour choisir une offre adaptée à ce que tu possèdes.

### Exemple 4 : rechercher Raccommodage

1. Ouvre **Échanges**.
2. Sélectionne le Bibliothécaire.
3. Dans **Livres enchantés**, recherche `Raccommodage`.
4. Consulte le niveau et la fourchette de prix indiqués.

## 💾 Sauvegarde et confidentialité

Minecraft Job utilise le stockage local du navigateur (`localStorage`) pour mémoriser :

- La langue et le thème.
- Les favoris.
- Le bloc sélectionné et la quantité à fabriquer.
- Les blocs et quantités du projet **Mon village**.
- Les ressources cochées.

Aucune base de données ni connexion à un compte Minecraft n'est requise. Le site ne lit pas le monde, l'inventaire ou les données du serveur de jeu.

Les préférences sont liées au navigateur et au domaine utilisé. Elles ne sont pas synchronisées entre appareils. Effacer les données du site peut effacer ces préférences.

Le projet inclut des liens vers des ressources externes (notamment Minecraft Wiki), qui suivent leurs propres règles lorsqu'ils sont ouverts.

## ⚙️ Installation et déploiement

### Utilisation locale

1. Télécharge ou clone le dépôt.
2. Ouvre le fichier `index.html` dans un navigateur moderne.
3. Utilise directement les outils, sans installation de dépendances.

Les fichiers HTML, CSS, JavaScript et les icônes sont inclus localement. Selon le navigateur, certaines fonctions comme le presse-papiers ou la persistance du stockage peuvent être limitées en ouvrant directement un fichier local.

### Déploiement sur GitHub Pages

Le projet fonctionne directement à la racine du dépôt `minecraft-job`.

1. Décompresse la version V2 si tu l'as téléchargée en ZIP.
2. Place tous les fichiers du site à la racine du repository, en remplacement des fichiers correspondants de la V1.
3. Effectue un commit sur la branche `main`.
4. Dans GitHub, ouvre **Settings → Pages**.
5. Choisis **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`.
6. Enregistre et attends la fin du déploiement.

L'URL prévue pour le projet est :

**https://beelze31game.github.io/minecraft-job/**

Le site utilise des chemins relatifs : aucun changement de configuration n'est nécessaire pour l'héberger sous le chemin `/minecraft-job/`.

## 📂 Structure du projet

```text
minecraft-job/
├── index.html       # Structure de la page et navigation
├── style.css        # Design, thèmes, responsive et affichage RTL
├── app.js           # Interactions, recherches, calculs et stockage local
├── data.js          # Recettes, métiers, offres et enchantements
├── i18n.js          # Traductions et glossaires multilingues
├── visuals.js       # Associations entre objets et images fournies
├── assets/icons/    # 33 images locales PNG/WebP
├── ASSETS.md        # Correspondances et attribution des images
├── icon.svg         # Icône du site
├── .nojekyll        # Publication statique sur GitHub Pages
└── README.md        # Documentation du projet
```

### Technologies

- **HTML5** : structure de l'interface.
- **CSS3** : grilles, thèmes, responsive et mise en page.
- **JavaScript natif** : logique des recettes, calcul de ressources, recherches, traductions et interactions.
- **LocalStorage** : sauvegarde sur l'appareil.
- **GitHub Pages** : hébergement statique.

Aucun framework, serveur, clé API ou étape de compilation n'est nécessaire.

## ℹ️ Compatibilité et limites

- Le catalogue cible **Minecraft Java Edition 1.21**, sans rééquilibrage expérimental des échanges.
- Les données sont indicatives, reprises de la V1 ; elles n'ont pas fait l'objet d'une vérification exhaustive pour les versions plus récentes ni pour Bedrock Edition.
- Une entrée du catalogue peut regrouper plusieurs variantes d'un échange.
- Les échanges réels d'un villageois peuvent varier avec le niveau, la version, le biome, la réputation, les événements ou les paramètres du monde.
- Les ressources calculées excluent les outils de récolte et le combustible ; la consommation de combustible n'est pas calculée.
- Certaines traductions de termes spécialisés peuvent différer de la localisation officielle du jeu.
- Le site ne synchronise pas ses données avec un serveur Minecraft et ne calcule pas la rentabilité financière réelle des échanges.

## 🗺️ Évolutions envisagées

Idées pour de futures versions (non implémentées à ce jour) :

- [ ] Sélecteur de versions Minecraft et catalogue vérifié par version.
- [ ] Calculateur du rendement des échanges et comparaison des sources d'émeraudes.
- [ ] Prise en compte facultative de l'inventaire et du combustible.
- [ ] Export et import de projets de village.
- [ ] Mode application installable (PWA) et accès hors connexion en tant qu'application.
- [ ] Synchronisation avec plusieurs appareils.
- [ ] Enrichissement et vérification des traductions à partir des noms officiels du jeu.

## 🤝 Contributions

Pour proposer une amélioration, signaler une recette incorrecte ou une erreur de traduction, utilise les issues du dépôt GitHub. Indique, lorsque possible, la version du jeu, le métier concerné et les éléments qui devraient être corrigés.

## 🔗 Ressources

- [Minecraft Wiki — Villageois](https://minecraft.wiki/w/Villager)
- [Minecraft Wiki — Commerce](https://fr.minecraft.wiki/w/Commerce)
- [Minecraft Wiki — Livres enchantés](https://minecraft.wiki/w/Enchanted_book)

---

**Minecraft Job** est un projet communautaire non officiel, indépendant de Mojang Studios et de Microsoft. Minecraft et les éléments associés appartiennent à leurs titulaires respectifs.
