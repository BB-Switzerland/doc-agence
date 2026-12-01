---
sidebar_position: 6
sidebar_label: 5. Installer
---

# Installer le site sur la destination

Ce guide décrit les étapes nécessaires pour installer la copie de votre site sur la destination en utilisant le service FTP d'Infomaniak

### 1. Accéder au menu FTP/SSH

Tout se passe ici sur le site de **destination**, nouveau (cas A) ou existant (cas B).

1. Une fois connecté, cliquez sur **Web & Domaines** dans la barre de navigation à gauche.  

   ![Menu Web & Domain](./img/save_bdd_2.png)

2. Dans le menu qui apparaît, sélectionnez **Site Web**.  

   > *(Capture d'écran à ajouter ici)*

3. Recherchez votre site dans la liste et cliquez dessus pour accéder à sa gestion. 
 
   > *(Capture d'écran à ajouter ici)*

4. Dans la fenêtre qui s'ouvre, cliquez sur le bouton `<` pour afficher le menu principal de l'application.  

   ![Bases de données](./img/save_bdd_7.png)

5. Dans le menu qui s'affiche, cliquez sur l'option **FTP/SSH**. Ensuite, cliquez sur le bouton **Web FTP** pour ouvrir l'interface FTP. 
 
   ![Web FTP](./img/wp_config_php_1.png)

### 2. Connexion au serveur FTP

Dans la fenêtre qui s'ouvre, cliquez sur le bouton **Connexion** pour établir la connexion avec le serveur FTP.  

![Connexion au serveur FTP](./img/wp_config_php_2.png)

### 3. Naviguer dans les dossiers

Une fois connecté, naviguez dans le dossier **sites**.  
> *(Capture d'écran à ajouter ici)*

### 4. Déplacer les Fichiers Générés par Duplicator

1. Dans ce dossier, recherchez le dossier du site de destination (ex : **sakuralab**).  
   > *(Capture d'écran à ajouter ici)*

2. Renommez temporairement ce dossier en **old_nom_de_votre_dossier** (ex : **old_sakuralab**). Dans le cas B, c'est la copie de secours des fichiers du site existant, `wp-config.php` compris.  
   > *(Capture d'écran à ajouter ici)*

3. Créez un nouveau dossier avec exactement le même nom que celui que vous venez de renommer (ex : **sakuralab**).  
   > *(Capture d'écran à ajouter ici)*

4. Dans ce nouveau dossier, déplacez les deux fichiers générés par Duplicator :
   - **qqch_nom_du_site_qqch_archive.zip**
   - **installer.php**  
   > *(Capture d'écran à ajouter ici)*

### 5. Vider la base de données de destination

:::info **Avant de lancer l'installation...**  
L'installeur va remplir la base de destination avec le contenu du site d'origine. Il faut donc la vider d'abord :

- **Cas A** : c'est la base du WordPress vierge, il n'y a rien à perdre ;
- **Cas B** : c'est la base du site existant, son contenu sera perdu.
:::

:::danger Vérifiez avant de vider
Le nom de la base doit être exactement le `DB_NAME` copié à [l'étape 4](./bdd-infos.md). Dans le cas B, sa [sauvegarde](./save-bdd.md) doit être téléchargée.
:::

1. Connectez-vous à **phpMyAdmin** pour accéder à la base de données du site de destination.

2. Supprimez toutes les tables ou videz-les.  
   >*(Vérifiez avec Charles pour la méthode exacte à utiliser.)*

### 6. Lancer l'installation

Ouvrez votre navigateur et entrez l'adresse du nouveau site web en ajoutant **/installer.php** à la fin de l'URL. Par exemple :  
`sakuralab.ch/installer.php`

Quand l'installeur demande la base de données, saisissez les 4 informations copiées à [l'étape 4](./bdd-infos.md) : `DB_HOST`, `DB_NAME`, `DB_USER` et `DB_PASSWORD`.

> *(Ajoutez des étapes et captures d'écran ici pour guider l'utilisateur à travers l'installation.)*

### 7. Finalisation

1. Une fois l'installation terminée, accédez à l'administration WordPress de votre nouveau site pour l'indexer.  
   > *(Ajoutez des étapes et captures d'écran ici pour cette procédure.)*

2. Si tout s'est bien passé, vous pouvez maintenant supprimer le dossier en FTP que vous aviez précédemment renommé en **old_nom_de_votre_site** (ex : **old_sakuralab**).  
   > *(Ajoutez des étapes et captures d'écran ici pour montrer comment supprimer le dossier.)*



:::info

**Conclusion**

La migration de votre site WordPress est maintenant terminée. Si vous rencontrez des problèmes ou si vous avez des questions supplémentaires, n'hésitez pas à consulter la documentation de Duplicator ou à contacter votre administrateur système.

:::