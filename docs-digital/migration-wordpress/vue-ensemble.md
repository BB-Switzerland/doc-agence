---
sidebar_position: 1
sidebar_label: Vue d'ensemble
---

# Comprendre la migration

Migrer, c'est copier un site WordPress d'un endroit à un autre :

| | Site **d'origine** | Site de **destination** |
|---|---|---|
| C'est quoi ? | Le site à copier | L'endroit où il doit arriver |
| Exemple | `sakuralab.businessbooster.agency` | `sakuralab.ch` |
| Sa base de données | Copiée dans l'archive Duplicator | **Vidée, puis remplie** par l'installeur |

## Pourquoi copier les informations de la base de données ?

Un site WordPress, c'est des **fichiers** et une **base de données**. Duplicator met les deux dans l'archive, mais il ne sait pas **dans quelle base** les remettre. Il faut donc lui donner les accès de la base de **destination** : c'est elle qu'il remplit.

Ces accès se trouvent dans le `wp-config.php` du site de destination. Il faut donc qu'un WordPress y existe déjà. C'est là qu'il y a deux cas.

## Quel est votre cas ?

| | **Cas A : nouveau site** | **Cas B : remplacement** |
|---|---|---|
| Situation | Rien n'existe sur le domaine | Un site est déjà en ligne sur le domaine |
| WordPress de destination | On installe un **WordPress vierge**, qui crée une base de données | On utilise le **WordPress existant** et sa base |
| Infos à copier | Celles du WordPress vierge | Celles du site existant |
| Base à vider | Celle du WordPress vierge : rien à perdre | Celle du site existant : **sauvegarde obligatoire avant** |

## Les étapes

1. **[Sauvegarder](./save-bdd.md)** la base d'origine, et celle de destination dans le cas B
2. **[Créer le paquet](./create-archive.md)** Duplicator sur le site d'origine
3. **[Préparer la destination](./new-domain.md)** : WordPress vierge (A) ou site existant (B)
4. **[Copier les infos de la base](./bdd-infos.md)** de destination
5. **[Installer](./migration-install.md)** : envoyer les fichiers, vider la base de destination, lancer l'installeur
