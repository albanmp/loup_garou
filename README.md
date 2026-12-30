<img src="icon-192-v5.png" alt="Icône de Loup-garou : un visage mi-villageois, mi-loup" width="96">

# Loup-garou à un téléphone

Le jeu du loup-garou entre amis, avec **un seul téléphone** qui circule autour de la table. L'appli distribue les rôles en secret, puis la partie se joue avec ou sans meneur.

## ▶ [Lancer l'appli](https://albanmp.github.io/loup_garou/)

Rien à installer : la page s'ouvre dans Safari, Chrome ou tout autre navigateur récent.

Pour avoir l'icône sur ton téléphone : menu de partage de Safari ou menu ⋮ de Chrome, puis **Ajouter à l'écran d'accueil**.

Après une première ouverture avec internet, le jeu fonctionne **hors ligne**.

## Quatre façons de jouer

- **Avec meneur** : une personne ne joue pas, garde le téléphone et mène la partie avec l'aide de l'appli.
- **Sans meneur, en cercle** : tout le monde joue. La nuit, le téléphone fait le tour, dans l'ordre des places.
- **Sans meneur, isoloir** : tout le monde joue. Le téléphone reste à l'écart, et chacun va y jouer seul.
- **Sans meneur, commando** : tout le monde joue. Le téléphone reste au milieu et appelle les rôles à voix haute. Seul le rôle appelé ouvre les yeux et vient jouer.

Sans meneur, une voix raconte la partie. Quatre voix et six fonds sonores au choix (pluie, orage, rivière, feu de camp, forêt, tambours), avec un réglage d'intensité pour chacun. Le fond couvre les pas de ceux qui se lèvent la nuit.

En cercle et à l'isoloir, chaque joueur répond à une question la nuit, avec ou sans pouvoir, pour que rien ne trahisse son rôle. Le jour, après un temps de réflexion réglable, le village indique qui est éliminé.

## Comment jouer avec un meneur

1. **Les cartes** : le meneur choisit le nombre de joueurs (4 à 24) et les rôles, ou part d'une composition proposée.
2. **Les joueurs** : chacun s'inscrit avec un pseudo et une photo, ou un portrait de villageois. Inscrivez-vous dans l'ordre des places autour de la table.
3. **L'attribution** : le meneur peut modifier le tirage en glissant joueurs et rôles.
4. **La distribution** : le téléphone passe de main en main, et la carte ne s'affiche que tant que le doigt reste posé dessus.
5. **La partie** : l'appli donne au meneur les textes à lire, applique les pouvoirs et détecte la victoire.


## Les rôles

| Camp | Rôles |
| --- | --- |
| Village | Villageois, Voyante, Sorcière, Chasseur, Voleur, Cupidon, Petite fille, Salvateur, Ancien, Idiot du village, Corbeau, Renard, Montreur d'ours, Bouc émissaire |
| Loups | Loup-garou |
| Solitaires | Loup blanc, Joueur de flûte |

## Particularités

- **Le Voleur** échange deux cartes chaque nuit. Le matin, tout le monde revérifie la sienne.
- **La supercherie** : une partie peut se jouer sans aucun loup. Au village de le comprendre et de la dénoncer.
- **Carte oubliée** : un joueur peut revoir son rôle en secret à tout moment.
- **Étape précédente** : le meneur peut revenir en arrière en cas d'erreur.
- **Revanche** : on ajoute, on retire ou on met en pause des joueurs, et on change les cartes entre deux parties.

## Données

Les pseudos, les photos et la partie en cours sont enregistrés uniquement dans le navigateur du téléphone. Rien n'est envoyé sur un serveur.

## Technique

Tout tient dans `index.html` : HTML, CSS et JavaScript, sans dépendance ni étape de compilation. L'icône et `manifest.webmanifest` servent à l'ajout sur l'écran d'accueil. Les polices (licence SIL OFL) sont incluses dans `fonts/`, et `sw.js` met l'appli en cache pour le mode hors ligne. Si tu ajoutes un fichier, ajoute-le à la liste de `sw.js`. Pour lancer l'appli en local, il suffit d'ouvrir `index.html`.

## Sons

Les voix sont des **voix de synthèse**, générées avec [Supertonic 3](https://github.com/supertone-inc/supertonic) de Supertone. Les fonds sonores ont été créés par calcul pour ce projet. Les textes de la narration sont originaux.

Projet personnel réalisé avec l'aide de Claude, inspiré du jeu de société traditionnel. Sans lien avec les éditeurs de jeux du commerce.
