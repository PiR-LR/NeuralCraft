# NeuralCraft — Stratégie, expérience commerciale et feuille de route
**Document de transmission pour Codex — 8 décembre 2026**  
**Statut : synthèse des échanges, pas cahier des charges entièrement validé.**

> **Consigne à Codex :** ce document sert de référence de conception. Ne pas transformer les hypothèses de prix en tarifs définitifs, ni développer immédiatement toutes les fonctionnalités évoquées. Commencer par auditer le dépôt et proposer un plan, sans modification tant que la mise en œuvre n'est pas demandée.

## 1. Vision et positionnement

NeuralCraft est une activité de conception de sites web et d'applications web sur mesure, portée par une seule personne, en complément d'une activité professionnelle principale. La cible prioritaire est constituée de TPE, artisans, commerçants, professions libérales et créateurs d'activité. L'objectif est de proposer un niveau de finition, de compétence technique et d'accompagnement perçu comme premium, avec une relation simple et accessible.

Ne pas se présenter comme une « grosse agence » ni chercher à être l'offre low-cost du marché. Le faible coût structurel et la productivité assistée par IA peuvent permettre des modalités d'accès attractives, mais **ne doivent pas conduire à dévaloriser le travail**.

Promesse de travail, non validée comme slogan final : **« Votre site professionnel aujourd'hui, bien plus encore demain. »** Le prospect doit comprendre immédiatement qu'il peut commencer par une vitrine puis ajouter, selon ses besoins, une boutique, un espace client, un CRM, une gestion d'agenda, des outils métier, voire une application web complexe.

**Vendre une solution et sa tranquillité d'exploitation, pas des heures de développement ni un empilement de technologies.** Les capacités techniques avancées (cloud, bases PostgreSQL, règles d'accès RLS, back-end distant, intégrations) sont des preuves de compétence à présenter progressivement, sans noyer les prospects non techniques.

### Limites du métier
- NeuralCraft conseille sur la conception, l'UX/UI, la lisibilité, l'accessibilité, les choix techniques et les bonnes pratiques de présentation.
- NeuralCraft **ne vend pas par défaut du conseil en stratégie commerciale ou en développement de l'activité du client**.
- Les textes, photos et orientations métier restent fournis/validés par le client ; les obligations de chacun doivent être cadrées contractuellement.
- Pas de promesses invérifiables (« zéro dette technique », scores parfaits, disponibilité garantie sans base contractuelle).

## 2. État actuel et contraintes techniques connues

- Site public : **https://neuralcraft.fr** (également évoqué sous www.neuralcraft.fr).
- Dépôt GitHub cité : **PiR-LR/NeuralCraft**, branche principale ; à vérifier avant intervention.
- Stack évoquée : **Astro + Cloudflare** ; détails de déploiement et architecture effective à vérifier dans le dépôt, sans les présumer.
- **Aucune modification du dépôt n'a été réalisée pendant les échanges de cadrage du 8 décembre**.
- Le site existant doit être audité sur l'arborescence, les intitulés de pages, le SEO, la navigation, les transitions, la cohérence visuelle et le parcours visiteur.
- La section actuelle « Inspirations » et sa navigation ont été jugées insuffisamment fluides. Préférence pour des démonstrations séparées sur sous-domaine.

## 3. Architecture d'expérience envisagée

Trois expériences distinctes, cohérentes visuellement mais avec des rôles différents :

1. **`neuralcraft.fr` : vitrine commerciale.** Compréhension immédiate des services, identité premium et accueillante, preuves de savoir-faire, présentation simple des modalités de prix, accès à la démonstration et au parcours de projet.
2. **`demo.neuralcraft.fr` : showroom immersif autonome.** Montrer *en vrai* les solutions possibles, pas simplement des captures d'écran ou des cartes « inspiration ». Le nom `concept.neuralcraft.fr` a été envisagé puis la discussion a retenu `demo.neuralcraft.fr` comme direction.
3. **Parcours interactif de définition de projet** (URL/implantation à décider). Le prospect précise ses besoins, voit une composition visuelle évoluer, puis obtient une estimation indicative et peut transmettre un brief.

**Plus tard, éventuellement :** un espace client, par exemple `myspace.neuralcraft.fr` (nom non arrêté), pour suivre les prestations et l'historique de maintenance. Ne pas en faire une dépendance du lancement.

## 4. Site principal : direction UI/UX

### Objectifs
- Faire comprendre dès l'arrivée : « je peux faire créer mon site ou un outil sur mesure ici ».
- Montrer le niveau de finition et le champ des possibles, **sans jargon en première lecture**.
- Être « friendly » pour les indépendants et petites structures, tout en étant très soigné.
- Éviter l'apparence de site « fraîchement généré par IA » : badges gratuits, modales génériques, animations décoratives, éléments marketing artificiels.

### Éléments discutés
- Hero fort, hiérarchie typographique nette, direction artistique distinctive.
- Animations et transitions maîtrisées ; le mouvement doit améliorer la compréhension.
- Réexaminer la modale « Parlons du projet » et les éléments de type « votre concept » jugés trop génériques.
- Présenter la possibilité de commencer modestement puis de faire évoluer la solution.
- Donner un **repère tarifaire simple dès l'accueil** (principe évoqué), mais ne révéler **l'estimation personnalisée du configurateur qu'à la fin** : ce sont deux niveaux d'information différents.
- SEO, noms des pages, clarté des CTA et continuité du parcours à auditer.

## 5. `demo.neuralcraft.fr` — showroom immersif

### Intention centrale
Le visiteur doit pouvoir **se projeter dans un vrai site ou outil fictif**, comme s'il visitait une réalisation destinée à son activité, et se dire : « je veux ça pour mon entreprise ».

Ne pas construire une simple galerie de maquettes statiques. Prévoir des **démonstrations navigables et manipulables**, dont le niveau d'interactivité dépend du cas présenté.

### Organisation prioritaire : par besoins/fonctionnalités, non par secteurs
Familles envisagées :
- **Présenter mon activité** : site vitrine.
- **Vendre en ligne** : catalogue/boutique, parcours d'achat de démonstration.
- **Piloter mon activité** : tableau de bord, CRM, gestion de clientèle, agenda et autres outils métier.
- **Créer une solution sur mesure** : espace membre, multi-équipe, workflows et application métier.

Les exemples de boulangerie, garage, profession libérale, etc., peuvent illustrer les cas d'usage, **mais ne doivent pas constituer l'arborescence principale**.

### Interaction et navigation
- Une **barre de commande NeuralCraft discrète**, idéalement centrale/supérieure selon essais de design, permettant de changer de concept, thème et disposition.
- Immersion dans le site fictif sans perdre le moyen de revenir au showroom ou à NeuralCraft.
- Variantes de design réellement différenciées (pas seulement changement de couleur).
- Animations au scroll, transitions soignées, micro-interactions, éventuels tableaux et données de démonstration manipulables.
- Inspiration citée : **getartcraft.com**, notamment une navigation verticale à droite qui réagit au défilement ; **Anime.js** évoqué comme piste technique, pas comme dépendance imposée.
- Expérience mobile pensée dès la conception ; performances, accessibilité et respect de la réduction des animations.
- Ne pas simuler une vraie gestion de données personnelles : données fictives et scénarios de démo clairement identifiables.

### Ce qui reste à définir
- Nombre de concepts et variantes à lancer en V1.
- Design system, composants partagés et isolation entre démonstrations.
- URLs exactes et modalités de déploiement Cloudflare.
- Degré d'interactivité de chaque démonstration, notamment CRM et agenda.
- Chemin de conversion depuis une démo vers le parcours de projet.

## 6. Parcours interactif de qualification / pré-devis

### Expérience souhaitée
Un parcours **très visuel, animé, fluide et premium** ; le visiteur avance grâce à des choix cliquables plutôt qu'un long formulaire austère. À chaque étape, la composition graphique se construit ou se transforme pour matérialiser le projet.

Exemples de questions / modules :
1. Quel est le besoin principal : vitrine, boutique, outil interne, application sur mesure ?
2. Quelle ampleur / quelles pages ou sections ?
3. Quelles fonctions : formulaire, réservation, agenda synchronisé, CRM, gestion clients, accès utilisateurs, équipes, etc. ?
4. Quelles contraintes d'intégration ou de gestion ?
5. Quelle modalité de paiement préfère le prospect ?
6. Coordonnées et transmission du brief, après visualisation du récapitulatif.

Ces étapes sont **illustratives** : leur ordre, leur nombre et leurs libellés restent à concevoir. Les options complexes peuvent déclencher une estimation large ou « sur étude », plutôt qu'un prix faussement précis.

### Règle de présentation tarifaire — décision explicite
**Ne pas faire évoluer un prix visible à chaque clic.** L'utilisateur a choisi de découvrir **son estimation seulement à la fin**, une fois ses besoins définis.

En interne, les choix alimentent un modèle d'estimation, éventuellement fondé sur des charges prévisionnelles, des coefficients de complexité, des coûts récurrents et une marge. **Ne jamais afficher les heures de travail au prospect** : il achète un résultat et un service.

En fin de parcours :
- récapitulatif clair du besoin ;
- **estimation indicative**, éventuellement en fourchette, calculée à partir des choix ;
- comparaison de **deux modalités de financement pour une même prestation** ;
- invitation à échanger pour établir un devis ferme.

Formulation conseillée : **« Estimation indicative, affinée ensemble après étude de votre projet. »** Éviter « 100 % négociable », qui fragilise la valeur perçue.

### Deux modalités à comparer
- **Investissement initial plus élevé + abonnement mensuel plus faible**.
- **Mise en place initiale accessible + mensualité plus élevée**, avec durée d'engagement explicitée.

L'idée n'est **pas** de proposer deux qualités de service, mais deux répartitions du financement et, le cas échéant, des droits contractuels précisément définis.

## 7. Modèle économique et chiffres évoqués

### Philosophie
L'activité doit produire à terme des **revenus récurrents** via l'hébergement, le suivi technique, la maintenance, la sécurité et un volume défini de petites interventions de contenu. Ce n'est pas un revenu totalement passif : le temps d'assistance, les incidents, les échanges et les obligations de suivi existent.

Ne pas vendre artificiellement de la maintenance : les comptes rendus doivent décrire les actions et contrôles réellement effectués. Une faille critique ne doit pas être ignorée au prétexte que le client n'a pas souscrit une option.

### Hypothèses chiffrées, **non validées comme grille commerciale**
- Exemple discuté : **300 € de mise en place + 69 €/mois pendant 24 mois**.
- Autres points de repère : **500–800 €** de création + **30–50 €/mois**, ou **59–79 €/mois** avec faible ticket d'entrée.
- Exemple d'achat initial cité : **600 €**, puis prestation récurrente distincte à définir.
- Ordres de grandeur du portefeuille : **20 clients × 60 € = 1 200 €/mois ; × 100 € = 2 000 €/mois ; × 150 € = 3 000 €/mois** de chiffre d'affaires récurrent brut, avant charges, impôts et temps de travail.
- Exemple familial cité : agence facturant environ **250 €/mois** pour le site d'un garage, avec un service perçu comme limité ; **anecdote, pas étude de marché ni tarif de référence**.

**Attention :** 300 € + 69 € × 24 = **1 956 € de chiffre d'affaires contractuel théorique sur 24 mois**, hors charges, incidents, défauts de paiement et conditions de sortie. La formule doit rester économiquement viable.

### Temps de travail
- Disponibilité déclarée : environ **21 h/semaine théoriques**, plus prudemment **18 h/semaine**, principalement entre **21 h et minuit**.
- Site vitrine simple de ~5 pages, avec contenu fourni : estimation initiale **2–3 h** dans le scénario idéal ; estimation revue à **4–6 h** en incluant échanges, ajustements et publication.
- Pour fixer les prix, utiliser **au moins 6 h comme hypothèse de prudence initiale**, à vérifier sur de vrais projets.
- Les allers-retours clients, la coordination et la fragmentation des soirées peuvent coûter plus que les modifications techniques elles-mêmes.
- Ne pas extrapoler mécaniquement 18 h / 6 h en capacité commerciale : prospection, support, administration et imprévus consomment aussi du temps.

### Ce qui doit être chiffré avant publication
Coûts d'hébergement, domaines, outils, services tiers, sauvegardes, support, assurances éventuelles, charges fiscales/sociales, marge, temps de suivi, complexité, engagement et risque de résiliation. Définir précisément le nombre et le périmètre des modifications incluses (par exemple crédit d'interventions ou durée plafonnée), ainsi que les travaux hors forfait.

## 8. Maintenance et accompagnement

### Valeur promise
Le client ne doit pas seulement recevoir « des fichiers ». NeuralCraft prend en charge la présence technique de son site dans la durée, dans le périmètre convenu : surveillance et correctifs pertinents, hébergement si inclus, mises à jour nécessaires, petites modifications de contenu cadrées et communication claire.

**Ne pas confondre :**
- sécurité et correctifs critiques ;
- entretien technique préventif ;
- changement de texte ou de photo ;
- évolution fonctionnelle ou refonte (nouveau devis) ;
- conseil en stratégie commerciale (hors périmètre standard).

### Communication client envisagée
- Historique d'interventions / changelog, éventuellement transmis par courriel.
- Notifications factuelles lors de correctifs de sécurité ou opérations importantes.
- Bilans périodiques compréhensibles, y compris lorsqu'aucun changement majeur n'a été nécessaire.
- Newsletter client occasionnelle présentant de nouvelles possibilités, intégrations et tendances, **sans transformer la maintenance en prospection agressive**.
- Éviter de prétendre qu'un site Astro statique nécessite forcément des « patchs » réguliers : distinguer les dépendances, services tiers, configurations et risques réellement concernés.

## 9. Futur portail client NeuralCraft

**Idée retenue pour une phase ultérieure, pas priorité de lancement.**

Sous-domaine évoqué : **`myspace.neuralcraft.fr`**, nom à confirmer.

Possibilités :
- identité du client et de son projet ;
- sites/services actifs, dates de contrat, modalités et tarif ;
- factures et documents contractuels ;
- suivi des demandes, derniers échanges, historique d'interventions ;
- changements techniques et sécurité, transparence des prestations ;
- accès aux demandes d'évolution et aux options futures.

Ce portail pourrait renforcer la perception de service et rendre visible l'abonnement, mais **ne doit pas être développé uniquement pour justifier artificiellement la facture**. Prévoir ultérieurement authentification, autorisations par client, protection des données et séparation stricte des espaces.

## 10. Propriété du code, droits et sortie du contrat

### Questions soulevées
Qui détient le code ? Que récupère le client à la fin ? Peut-il confier son site à une autre agence ? Une formule financée par abonnement diffère-t-elle d'un achat initial ?

### Direction de principe
- **Nom de domaine** : recommander une maîtrise claire par le client, avec modalités de gestion et de transfert explicites.
- **Contenus et données du client** : restitution/export selon droits applicables et contrat.
- **Développements spécifiques** : définir précisément une licence ou une cession de droits ; **payer le site ne transfère pas automatiquement tous les droits patrimoniaux**.
- **Briques NeuralCraft préexistantes et réutilisables** : protéger la possibilité de les réutiliser ; identifier les licences des composants tiers.
- **Fin de contrat** : prévoir une procédure lisible de résiliation, export, accès, migration, remise éventuelle de code et frais annoncés à l'avance.
- **Rachat du code / cession en sortie** : possibilité évoquée, avec prix à définir selon le projet, **mais aucune règle de valorisation n'a été arrêtée**. Les conditions essentielles doivent être transparentes dès la signature ; éviter une sortie dépendant d'un prix arbitraire fixé deux ans plus tard.
- **Deux modalités de paiement ne signifient pas nécessairement deux régimes de propriété intellectuelle** : traiter séparément financement, exploitation, maintenance et droits.
- Encadrer les données personnelles et la fin de sous-traitance RGPD lorsqu'applicable.
- Faire relire les CGV/contrats par un juriste français avant commercialisation, notamment cession/licence, durée de 24 mois, reconduction, résiliation et réversibilité.

**Principe commercial :** « On reste chez NeuralCraft parce que le service est bon, pas parce qu'on ne peut pas partir. »

## 11. Choix confirmés, préférences et questions ouvertes

### Confirmé dans les échanges
- Viser une identité **premium mais accessible**, non « low cost ».
- Montrer le champ des possibles : de la vitrine à la webapp.
- Séparer **site principal**, **showroom `demo.neuralcraft.fr`** et **parcours interactif**.
- Organiser les démos **d'abord par fonctionnalités**, non par secteurs.
- Utiliser un parcours de choix **fortement visuel**, avec animation liée aux décisions.
- Calculer une estimation **en interne** sans exposer les heures.
- **N'afficher l'estimation personnalisée qu'à la fin du parcours**.
- Proposer **deux modalités de paiement** pour un besoin comparable.
- Faire de la maintenance une prestation **réelle, claire et cadrée**.
- Ne pas faire du conseil business un service implicite.
- Garder le portail client pour **plus tard**.

### À arbitrer
- Montants, durées, engagements, périmètres et SLA des offres.
- Logique exacte du moteur de chiffrage et cas « sur devis ».
- Nombre de démos, concepts et variantes au lancement.
- Parcours complet, animations et design system.
- Nature de la licence/cession et modalités de transfert du code.
- Hébergement et domaine : qui détient quoi et qui paie quoi ?
- Fréquence des rapports de maintenance et des newsletters.
- Architecture de déploiement et partage de composants entre domaines.
- Choix du nom final du portail client.
- Date et périmètre de chaque phase.

## 12. Feuille de route recommandée (proposition, non décision)

### Phase 0 — Audit sans modification
Inspecter le dépôt `PiR-LR/NeuralCraft`, l'architecture Astro, la configuration Cloudflare, la navigation, le SEO, le responsive, les performances et les composants existants. Produire un état des lieux et identifier les éléments réutilisables. **Ne rien changer sans demande explicite.**

### Phase 1 — Fondations commerciales
Clarifier la page d'accueil, la proposition de valeur, les CTA, le langage, les repères tarifaires génériques, l'articulation entre vitrine, showroom et parcours. Retirer les éléments visuels trop génériques ou gratuits.

### Phase 2 — Prototype showroom
Créer une expérience pilote sur `demo.neuralcraft.fr` : un concept vitrine immersif, plusieurs variations visuelles pertinentes, barre de navigation discrète, transitions maîtrisées. Tester la navigation mobile et la conversion vers la prise de contact avant d'étendre aux démonstrations CRM/e-commerce.

### Phase 3 — Parcours interactif
Prototyper les questions et la construction graphique ; définir un modèle de chiffrage interne ; afficher **uniquement en conclusion** une estimation indicative et les deux modalités de paiement ; produire un brief exploitable.

### Phase 4 — Modèle opérationnel
Finaliser les offres et les contrats, le processus de livraison, les règles de maintenance, la sécurité, la facturation, les procédures de sortie et les communications de suivi.

### Phase 5 — Extensions
Enrichir les démos (e-commerce, CRM, agenda, équipes, webapps) ; envisager un portail client si le volume et les besoins le justifient.

## 13. Consignes de reprise à transmettre à Codex

1. Lire ce document **en entier**.
2. Distinguer les **décisions explicites** des **exemples/hypothèses**.
3. Inspecter la structure et le code existants avant toute proposition technique.
4. Ne pas inventer de fonctionnalités déjà présentes ou de déploiements actifs.
5. Présenter d'abord une **proposition de plan d'implémentation et de parcours UX**, avec risques et dépendances.
6. Préserver le positionnement : élégant, compréhensible, immersif, sans artifices « IA ».
7. Ne pas exposer un devis chiffré personnalisé avant la dernière étape.
8. Ne pas implémenter le portail client en V1 sans nouvelle validation.
9. Éviter d'ajouter des promesses contractuelles, techniques ou commerciales non validées.
10. Demander confirmation avant les changements structurels ou le déploiement.

## 14. Résumé en une phrase

**NeuralCraft doit vendre une expérience de conception web premium et évolutive : une vitrine claire, un showroom immersif démontrant réellement les possibilités, puis un parcours interactif qui transforme les choix du prospect en brief et estimation finale, avec une offre d'accompagnement récurrente transparente et un cadre de propriété/sortie équitable.**
