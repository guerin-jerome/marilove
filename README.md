# Une parenthèse pour toi

Une page React et TypeScript, douce et mobile first, avec dix raisons fixes de sourire, un bouton amoureux et une roue à trois thèmes.

## Lancer le projet

Prérequis : Node.js 18.20+ et npm (une version LTS encore maintenue de Node.js est recommandée).

```sh
npm ci
npm run dev
```

Ouvrir l’adresse locale affichée par Vite. Pour consulter la page depuis un téléphone sur le même réseau de confiance, lancer `npm run dev -- --host 0.0.0.0` et ouvrir l’adresse réseau indiquée. Ne pas exposer le serveur de développement à Internet.

```sh
npm test
npm run build
npm run preview
```

La compilation vérifie TypeScript et produit le dossier `dist/`. Ce dossier peut être publié sur un hébergement statique HTTPS ; aucun serveur applicatif ni variable secrète n’est nécessaire. Les chemins relatifs permettent aussi un hébergement sous un sous-dossier.

## Personnaliser

Tous les messages se trouvent dans `src/content/messages.ts` :

- `introduction` : les textes d’accueil et de pied de page ;
- `smileReasons` : les dix raisons fixes ;
- `loveReasons` : les raisons affichées par le bouton amoureux ;
- `wheelMessages` : les phrases d’amour, de poésie et les blagues.

Conserver exactement dix raisons dans `smileReasons` et au moins un message par liste. Les tests contrôlent le contenu initial prévu : au moins quarante raisons amoureuses et quinze phrases par thème. Après modification, vérifier la page puis recompiler avant de republier.

Le style est défini dans `src/styles.css`. La roue repose sur trois secteurs égaux ; conserver leur ordre (`love`, `poetry`, `joke`) dans `themes` pour rester cohérent avec ses couleurs et libellés visuels.

## Fonctionnement

Les dix raisons restent identiques à chaque visite. Les autres messages sont tirés au hasard, sans répétition immédiate lorsqu’il existe plusieurs possibilités. La roue choisit équitablement son thème, tourne jusqu’à placer son centre sous le repère et révèle le message à l’arrêt. Les clics sont bloqués pendant le tour.

La préférence système de réduction des animations est respectée, y compris si elle change pendant un tour. Les résultats sont annoncés aux lecteurs d’écran, les boutons sont accessibles au clavier, et aucun son ne se lance.

Tout fonctionne localement dans le navigateur, sans compte, cookie, suivi, police distante ni service tiers. L’état est réinitialisé à chaque rechargement. Les messages sont publics dans les fichiers de l’application : ne pas y placer d’informations confidentielles.
