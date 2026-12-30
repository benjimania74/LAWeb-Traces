# LAWeb-Traces
Système de visualisation de traces pour LAWeb


## Variables d'environnement

Les variables d'environnement sont à renseigner dans le fichier `.env` (voir `.env.example`).

|  Variable   |  Description |
| :---------: | :----------- |
| `APP_BASE_PATH` | Chemin de base de l'application (Si l'application est à l'adresse `http://mon.site/app`, le chemin de base est `/app`). Si le champ n'est pas renseigné, la valeur par défaut sera `/`. |

## Déploiement

Pour déployer le site sur un serveur, il faut en prémier le build avec la commande `npm run build`.

Un dossier `dist` est créé et contient le site à déployer.

Lorsque vous déployez le site sur un serveur, il faut penser à rediriger les pages vers `index.html`, c'est à partir de lui que chaque route est chargée.