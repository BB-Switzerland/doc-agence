---
sidebar_position: 3
sidebar_label: 2. Créer le paquet
---

# Création du paquet de migration

Tout se passe ici sur le site **d'origine**, celui à copier.

L'outil **Duplicator** est un plugin WordPress permettant de créer une copie complète de votre site, incluant la base de données et tous les fichiers nécessaires à sa mise en ligne sur un nouveau serveur. Cette étape vous guidera dans l'installation du plugin Duplicator et la création du paquet de migration.

### Installer le plugin "Duplicator" sur le site WordPress à migrer  
Depuis le tableau de bord WordPress de votre site, accédez au menu **Extensions** puis cliquez sur **Ajouter**.

![Ajouter une extension](./img/install_duplicator_1.png)

### Installer Duplicator  
Dans la barre de recherche en haut à droite, tapez "Duplicator" et cliquez sur **Installer maintenant**

![Installer Duplicator](./img/install_duplicator_2.png)  

Une fois l'installation terminée, cliquez sur **Activer** pour activer le plugin sur votre site.

### Débloquer la limite de taille des fichiers téléchargés  
Avant de commencer la création du paquet de migration avec Duplicator, il est nécessaire de débloquer la limite de taille des fichiers téléchargés sur votre serveur. Voici les étapes à suivre :

1. Connectez-vous à la plateforme Infomaniak et, dans le menu à gauche, cliquez sur **Web & Domaines**.  

   ![Menu Web & Domain](./img/save_bdd_2.png)

2. Dans le menu qui apparaît, sélectionnez **Site Web**.  

   ![Menu Site Web](./img/save_bdd_3.png)

3. Recherchez votre site dans la liste et cliquez dessus pour accéder à sa gestion.  

   ![Recherche et Sélection du site](./img/save_bdd_4.png)

4. Dans la fenêtre qui s'ouvre, faites défiler la page jusqu'à la section **Version PHP** en bas et cliquez sur **Modifier**.  

   ![Modifier la version PHP](./img/debloquer_la_limite_php_1.png)

5. Cochez la case **Débloquer ces limites pendant 60 minutes**.  

   ![Débloquer les limites PHP](./img/debloquer_la_limite_php.png)

:::warning

Avant d'enregistrer les modifications, assurez-vous d'être prêt à lancer immédiatement la création du paquet de migration avec Duplicator. Cette étape peut prendre un peu de temps, en fonction de la taille de votre site. La dérogation de la limite de taille est temporaire (60 minutes).

:::

1. Cliquez sur le bouton **Enregistrer** en bas à droite pour enregistrer les modifications.  

![Enregistrer les modifications](./img/debloquer_la_limite_php_2.png)

### Création du paquet

1. **Accéder à Duplicator :**
   - Dans l'administration de WordPress, cliquez sur le menu **Duplicator**.
   - En haut à droite, cliquez sur le bouton **Créer un paquet**.
   
   ![Créer un paquet](./img/duplicator_1.png)

2. **Choisir le contenu du paquet :**
   - Vous pouvez définir les éléments à inclure dans le paquet (base de données, pages, archives, cache).
   - Par défaut, Duplicator crée un paquet de l'intégralité du site, incluant la base de données. C'est ce que nous souhaitons faire ici.
   - Cliquez simplement sur **Suivant**.

   ![Sélection du contenu](./img/duplicator_2.png)

3. **Scan du site :**
   - Avant de générer les fichiers, Duplicator effectue un scan du site. Ce processus peut prendre quelques minutes, en fonction de la taille du site.
   
   ![Scan du site](./img/duplicator_3.png)

4. **Vérification de la configuration :**
   - À la fin du scan, Duplicator vérifie si le site est correctement configuré pour la création du paquet.
   - Si tout est correct, cliquez sur **Suivant**.

   ![Vérification de la configuration](./img/duplicator_4.png)

5. **Création du paquet :**
   - La création du paquet commence. Ce processus peut prendre du temps, selon la taille du site.
   
   ![Création du paquet](./img/duplicator_5.png)

6. **Téléchargement des fichiers :**
   - Une fois la création terminée, Duplicator vous propose deux fichiers à télécharger : l'installeur et l'archive pour la migration. Vous aurez besoin des deux.
   - Cliquez simplement sur le bouton **Télécharger les deux fichiers** pour récupérer les fichiers.

   ![Téléchargement des fichiers](./img/duplicator_6.png)


### L'archive ne se télécharge pas ?

L'installeur se télécharge, mais l'archive apparaît en erreur dans les téléchargements du navigateur (fichier introuvable, indisponible ou échec). Le paquet est peut-être intact : inutile de le recréer tout de suite.

1. **Réessayez l'archive seule :** dans **Duplicator > Sauvegardes**, cliquez sur **Download**, puis sur **Archive**. Récupérez aussi l'**Installeur** s'il vous manque.

   <img src={require('./img/duplicator_download_menu.png').default} alt="Menu Download de Duplicator : Both Files, Installeur et Archive" width="600" />

2. **Toujours en erreur ? Passez par le FTP :** connectez-vous au FTP du site **à migrer** (la connexion est expliquée dans [Migration](./migration-install.md)), puis ouvrez :

   ```
   sites/nom-du-site/wp-content/backups-dup-lite
   ```

   Téléchargez le fichier `.zip` dont le nom et la date correspondent à votre sauvegarde. Pour une archive de plusieurs Go, préférez un client FTP comme FileZilla au Web FTP.

3. **Vérifiez la taille :** elle doit correspondre à la colonne **Taille** de Duplicator. Si elle est plus petite, le téléchargement a été coupé.

:::warning Ne renommez pas l'archive
L'installeur cherche l'archive par son nom d'origine.
:::

:::tip Le dossier n'existe pas ?
L'emplacement exact est affiché à la création d'une sauvegarde, dans **Stockage**, colonne **Emplacement**.
:::
