---
sidebar_position: 2
sidebar_label: 1. Sauvegarder
---

# Créer une sauvegarde

Avant de procéder à la mise en ligne de votre site, il est important de créer une sauvegarde de la base de données du site **d'origine** afin d'éviter toute perte d'information. Cela permet de restaurer votre site à son état actuel en cas de problème lors de la migration.

:::warning Vous remplacez un site existant (cas B) ?
Refaites la même sauvegarde pour le site de **destination** : sa base sera vidée, c'est votre seul retour en arrière. Voir [les deux cas](./vue-ensemble.md#quel-est-votre-cas-).
:::

### 1. Connexion à Infomaniak 
   Rendez-vous sur [https://manager.infomaniak.com/](https://manager.infomaniak.com/) et connectez-vous à votre compte Infomaniak.  
   
   ![Connexion à Infomaniak](./img/save_bdd_1.png)

### 2. Accéder au menu "Web & Domain"  
   Une fois connecté, cliquez sur **Web & Domain** dans la barre de navigation à gauche.  

   ![Menu Web & Domain](./img/save_bdd_2.png)

### 3. Sélectionner **Site Web**
   Dans le menu qui apparaît, choisissez **Site Web**.  

   ![Menu Site Web](./img/save_bdd_3.png)

### 4. Rechercher et sélectionner votre site 
   Recherchez votre site dans la liste et cliquez dessus pour accéder à sa gestion.  

   ![Recherche et Sélection du site](./img/save_bdd_4.png)

### 5. Accéder aux paramètres de l'application 
   Dans la fenêtre qui s'ouvre, allez dans la section **Applications**. Cliquez sur les trois petits points à côté de l'application WordPress et sélectionnez **Paramètres de l'application**.  

   ![Paramètres de l'application](./img/save_bdd_5.png)

### 6. Copier le nom de la base de données 
   Faites défiler la page jusqu'en bas pour trouver le nom de la base de données. Copiez-le pour l'utiliser dans l'étape suivante.  

   ![Nom de la base de données](./img/save_bdd_6.png)

### 7. Accéder à la section "Bases de données" 
   Retournez dans le menu précédent et sélectionnez **Bases de données**.  

   ![Bases de données](./img/save_bdd_7.png)

### 8. Rechercher la base de données
   Dans la barre de recherche de la section **Bases de données**, collez le nom que vous avez copié précédemment.  

   ![Rechercher la base de données](./img/save_bdd_8.png)

### 9. Télécharger la sauvegarde
   Cliquez sur les trois petits points à côté de la base de données et choisissez **Télécharger une sauvegarde**.  

   ![Télécharger une sauvegarde](./img/save_bdd_9.png)

### 10. Confirmer le téléchargement  
   Dans la fenêtre qui s'ouvre, cliquez sur **Télécharger une sauvegarde de la base de données** pour démarrer le téléchargement.  

   ![Téléchargement de la sauvegarde](./img/save_bdd_10.png)
