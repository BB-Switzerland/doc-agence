---
sidebar_position: 4
sidebar_label: 3. Préparer la destination
---

# Préparer le site de destination

L'installeur Duplicator a besoin d'une base de données à remplir. Il faut donc un WordPress sur le domaine de destination :

- **Cas A, nouveau site** : rien n'existe encore. Suivez cette page pour commander l'hébergement et installer un **WordPress vierge**. On s'en sert uniquement pour sa base de données : elle sera vidée, puis remplie avec le site copié.
- **Cas B, remplacement** : un site WordPress est déjà en ligne. Ne créez rien : vérifiez que sa base est [sauvegardée](./save-bdd.md), puis passez à [l'étape 4](./bdd-infos.md).

:::info[Différence entre un domaine de production et un domaine de développement]

Le **domaine de production** est l'URL publique de votre site web, celle à laquelle vos utilisateurs finaux accèdent.

- **Exemple** : [https://sakuralab.ch](https://sakuralab.ch)
- **Utilisation** : C'est le domaine où le site est mis en ligne et accessible au public.

Le **domaine de développement** est une version temporaire utilisée pour tester ou développer votre site. Il permet de prévisualiser les changements avant leur mise en production.

- **Exemple** : [https://sakuralab.businessbooster.agency](https://sakuralab.businessbooster.agency)
- **Utilisation** : Développement et test des nouvelles fonctionnalités, ainsi que vérification de l'intégration des nouvelles versions du site.

Dans ce cas, nous souhaitons migrer le site qui se trouve actuellement sur le domaine de développement [https://sakuralab.businessbooster.agency](https://sakuralab.businessbooster.agency) vers le nouveau domaine [https://sakuralab.ch](https://sakuralab.ch).

Pour cela, il est nécessaire de disposer d'un hébergement et d'un domaine pour la mise en production.

:::

## 1. Étapes pour commander un nouvel hébergement sur Infomaniak

1. **Se connecter à votre compte Infomaniak**

   Rendez-vous sur le site [Infomaniak](https://www.infomaniak.com/) et connectez-vous à votre compte.

2. **Accéder à la gestion des hébergements**

   Une fois connecté, dans le menu principal, cliquez sur **Hébergement**, puis sélectionnez **Commander un hébergement**.

3. **Choisir le type d'hébergement**

   Infomaniak propose différents types d’hébergement (Hébergement Web, Hébergement Cloud, etc.). Sélectionnez l'option la plus adaptée à vos besoins. Pour un site classique, un **hébergement Web** suffit généralement.

   **Exemple** : Si vous souhaitez héberger un site web professionnel avec une bande passante élevée et des options de sécurité avancées, optez pour un plan comme **Hébergement Web Pro**.

4. **Sélectionner un domaine ou en acheter un**

   Vous serez invité à choisir un domaine pour votre hébergement. Si vous n'avez pas encore de domaine, vous pouvez en acheter un directement sur Infomaniak.

   **Exemple** : Si vous possédez déjà un domaine, vous pouvez le lier à votre nouvel hébergement. Sinon, vous pouvez en acheter un, comme `sakuralab.ch`.

5. **Configurer les options de l'hébergement**

   Après avoir sélectionné votre plan d'hébergement, configurez les options supplémentaires (sauvegardes, sécurité SSL, etc.). Il est important de choisir un certificat SSL pour sécuriser votre site, en particulier pour les sites en production.

6. **Finaliser la commande et effectuer le paiement**

   Une fois toutes les options sélectionnées, passez à la validation et au paiement de votre commande. Vous recevrez ensuite les informations nécessaires pour accéder à votre hébergement.

## 2. Créer un WordPress vierge avec l'admin d'Infomaniak

Inutile de le personnaliser : son contenu sera remplacé.

Les numéros correspondent aux pastilles des captures (interface en anglais).

1. Dans le Manager Infomaniak, ouvrez la liste de vos hébergements.
2. Cliquez sur l'hébergement de **destination**.
3. Cliquez sur **Ajouter un site**.

    <img src={require('./img/infomaniak_wp_1.png').default} alt="Bouton Ajouter un site" width="650" />

4. Choisissez **WordPress**.
5. Cliquez sur **Suivant**.

    <img src={require('./img/infomaniak_wp_2.png').default} alt="Choix de WordPress" width="650" />

6. Choisissez d'utiliser un domaine existant, ou commandez-en un.
7. Sélectionnez le domaine de **destination** (ex : `sakuralab.ch`).
8. Cliquez sur **Suivant**.

    <img src={require('./img/infomaniak_wp_3.png').default} alt="Choix du domaine" width="650" />

9. Patientez pendant la création du site.

    <img src={require('./img/infomaniak_wp_4.png').default} alt="Création du site en cours" width="650" />

10. Créez le compte administrateur WordPress. Il est provisoire : après la migration, ce sont les comptes du site copié qui fonctionnent.
11. Cliquez sur **Suivant**.

    <img src={require('./img/infomaniak_wp_5.png').default} alt="Compte administrateur WordPress" width="650" />

12. Remplissez les informations du site : elles seront remplacées.
13. Cliquez sur **Suivant**.

    <img src={require('./img/infomaniak_wp_6.png').default} alt="Informations du site" width="650" />

14. Choisissez n'importe quel thème : il sera remplacé.
15. Cliquez sur **Suivant**.

    <img src={require('./img/infomaniak_wp_7.png').default} alt="Choix du thème" width="650" />

16. Confirmez l'installation sur la page de résumé.

*Captures : [FAQ Infomaniak 1931](https://www.infomaniak.com/fr/support/faq/1931/installer-rapidement-wordpress-desinstaller).*

## 3. Étape suivante
Une fois le WordPress vierge installé, [copiez les informations de sa base de données](./bdd-infos.md).
