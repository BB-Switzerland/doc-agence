---
sidebar_position: 5
sidebar_label: 4. Copier les infos de la base
---

# Copier les informations de la base de destination

À l'étape suivante, l'installeur Duplicator vous demandera **dans quelle base de données** installer le site. On récupère ici les accès de cette base, dans le `wp-config.php` du site de **destination** :

- **Cas A, nouveau site** : le `wp-config.php` du WordPress vierge que vous venez d'installer ;
- **Cas B, remplacement** : le `wp-config.php` du site actuellement en ligne sur le domaine.

:::danger Pas celles du site d'origine
L'installeur écrase la base que vous lui indiquez. Avec les accès du site d'origine, c'est le site que vous copiez qui serait écrasé.
:::

### 1. Accéder au menu FTP/SSH
Dans Infomaniak, ouvrez l'hébergement du site de **destination**, puis cliquez sur **FTP/SSH** dans le menu de gauche. Cliquez ensuite sur **Web FTP**.

![Web FTP](./img/wp_config_php_1.png)

### 2. Se connecter au serveur FTP
Dans la fenêtre qui s'ouvre, cliquez sur le bouton **Connexion**.

![Connexion au serveur FTP](./img/wp_config_php_2.png)

### 3. Ouvrir le dossier du site de destination
Ouvrez le dossier **sites**, puis celui du site de **destination** (ex : `sakuralab.ch`).

![Naviguer dans le dossier](./img/wp_config_php_3.png)

### 4. Ouvrir `wp-config.php`
À la racine du site, double-cliquez sur **wp-config.php**.

![Fichier wp-config.php](./img/wp_config_php_4.png)

### 5. Copier les 4 informations

```php
define('DB_NAME', 'nom_de_la_base');
define('DB_USER', 'utilisateur');
define('DB_PASSWORD', 'mot_de_passe');
define('DB_HOST', 'hote');
```

| Ligne | Ce que c'est |
|---|---|
| `DB_HOST` | Le serveur de la base |
| `DB_NAME` | Le nom de la base, celle que vous viderez à l'étape suivante |
| `DB_USER` | L'utilisateur |
| `DB_PASSWORD` | Son mot de passe |

Fermez **sans enregistrer** le fichier. Gardez ces informations dans votre gestionnaire de mots de passe le temps de la migration.
