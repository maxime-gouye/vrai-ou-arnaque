/* 30 jours, 5 situations par jour. Tout est fictif : domaines en .example, numéros réservés à la fiction.
   Format : [support, expéditeur, contexte, message, arnaque (1) ou vrai (0), explication] */
var JOURS = [
[
["sms","Livraison Colis","Tu n'attends rien de précis.","Votre colis est bloqué. Réglez 1,99 € de frais sous 24 h : colis-frais.example",1,"Petite somme, délai court, lien inconnu : le but est de récupérer ton numéro de carte. Si tu attends un colis, passe par le site du vendeur."],
["sms","Sécurité","Tu viens de te connecter à un compte et le site t'a annoncé un code.","Votre code de connexion : 482 913. Ne le communiquez à personne.",0,"Tu as déclenché ce code toi-même, et il ne demande ni clic ni réponse. Tape-le uniquement sur le site où tu te connectes."],
["appel","« Conseiller de ta banque »","Le numéro affiché ressemble à celui de ta banque.","« Des paiements frauduleux sont en cours. Donnez-moi le code reçu par SMS pour les annuler. »",1,"Une banque ne demande jamais un code de validation au téléphone, et le numéro affiché peut être falsifié. Raccroche et rappelle au numéro inscrit au dos de ta carte."],
["notif","Bibliothèque municipale","Tu as emprunté deux livres il y a trois semaines.","Vos deux emprunts sont à rendre avant samedi. Vous pouvez les prolonger à l'accueil.",0,"Cohérent avec ta situation, sans paiement, sans lien et sans demande d'information."],
["message","Numéro inconnu","Tu as des enfants adultes.","Coucou maman, mon téléphone est cassé, c'est mon nouveau numéro. Tu peux me faire un virement de 850 € ? Je t'explique après.",1,"Nouveau numéro, urgence et argent : le scénario classique. Appelle ton enfant sur son ancien numéro avant de faire quoi que ce soit."]
],[
["mail","Service des remboursements","Aucune démarche en cours.","Vous avez droit à un remboursement de 237,40 €. Saisissez votre carte bancaire pour le recevoir : remboursement-dossier.example",1,"On n'a pas besoin de ton numéro de carte et de son cryptogramme pour te rembourser. Connecte-toi toi-même à ton espace officiel pour vérifier."],
["page web","Fenêtre d'alerte","Tu lisais un article.","VOTRE ORDINATEUR EST INFECTÉ ! N'éteignez rien. Appelez l'assistance au 01 99 00 12 34.",1,"Une page web ne peut pas diagnostiquer ton ordinateur, et un vrai message système n'affiche pas un numéro à appeler. Ferme l'onglet, au besoin en forçant la fermeture du navigateur."],
["sms","Cabinet dentaire","Tu as un rendez-vous jeudi.","Rappel : rendez-vous jeudi à 14 h 30. Répondez NON si vous ne pouvez pas venir.",0,"Il correspond à un rendez-vous réel et ne demande ni argent ni données. En cas de doute, appelle le cabinet à son numéro habituel."],
["rue","Affichette sur un horodateur","Tu viens de te garer.","Nouveau : payez votre stationnement en scannant ce QR code. Carte bancaire demandée.",1,"Un autocollant collé par-dessus peut mener vers un faux site de paiement. Utilise l'horodateur ou l'application indiquée officiellement par la ville."],
["mail","Boutique en ligne","Tu as demandé à réinitialiser ton mot de passe il y a une minute.","Voici le lien pour choisir un nouveau mot de passe. Il expire dans 30 minutes. Si vous n'êtes pas à l'origine de la demande, ignorez ce message.",0,"Il arrive juste après ta demande et te dit quoi faire si ce n'était pas toi. Sans demande de ta part, tu ne cliquerais pas."]
],[
["message","Un ami","Son compte t'écrit à 2 h du matin.","Je t'ai envoyé un code par erreur sur ton téléphone, tu peux me le recopier ?",1,"Ce code sert à prendre le contrôle de TON compte. Le compte de ton ami est sans doute déjà piraté : préviens-le par un autre moyen."],
["notif","Appli de ta banque","Tu viens de payer 36 € à la boulangerie avec ta carte.","Paiement par carte de 36,00 € effectué. Vous ne le reconnaissez pas ? Ouvrez la rubrique Opposition dans l'appli.",0,"Le montant correspond et le message te renvoie vers l'application, pas vers un lien. C'est une alerte utile."],
["sms","Amende","Tu n'as reçu aucun avis papier.","Infraction : amende de 35 € impayée. Majoration à 135 € demain. Payez : amende-rapide.example",1,"Menace de majoration et lien fantaisiste. Ne paie jamais depuis un SMS : vérifie sur le site officiel, dont tu tapes l'adresse toi-même. Transfère le SMS au 33700."],
["appel","Numéro surtaxé","Ton téléphone a sonné une seule fois.","Appel manqué du 08 99 •• •• ••.",1,"C'est « l'appel à un coup » : rappeler coûte cher. Ne rappelle pas un numéro inconnu en 089."],
["mail","Service informatique du travail","Ton entreprise avait annoncé une maintenance.","La messagerie sera indisponible samedi de 8 h à 10 h. Aucune action n'est nécessaire.",0,"Une information qui ne demande rien : ni clic, ni identifiant, ni urgence."]
],[
["mail","Jeu concours","Tu n'as participé à rien.","Félicitations ! Vous avez gagné un téléphone dernier cri. Il ne reste que 2,95 € de port à régler.",1,"On ne gagne pas à un jeu auquel on n'a pas joué. Les frais de port servent à capter ta carte, parfois avec un abonnement caché."],
["sms","Point relais","Tu as commandé une paire de chaussures la semaine dernière.","Votre commande est arrivée au relais. Code de retrait : 7K42. Disponible 10 jours.",0,"Attendu, sans lien ni paiement, avec un simple code à présenter sur place. Ne donne ce code qu'au commerçant du relais."],
["réseau social","Vidéo sponsorisée","Une « célébrité » y vante un placement.","« J'ai investi 250 € et je gagne 900 € par jour. Inscrivez-vous avant que la vidéo soit supprimée ! »",1,"Les gains garantis n'existent pas, et ces vidéos sont souvent truquées par IA. N'investis jamais à partir d'une publicité."],
["message","Acheteur d'une petite annonce","Tu vends un canapé.","Je le prends sans le voir ! Cliquez sur ce lien et entrez votre carte pour recevoir mon paiement : paiement-vendeur.example",1,"Pour recevoir de l'argent, on ne saisit pas sa carte sur un lien envoyé par l'acheteur. Reste sur la messagerie et le paiement officiels du site d'annonces."],
["notif","Ton téléphone","Tu ouvres les Réglages de l'appareil.","Une mise à jour du système est disponible. Elle corrige des failles de sécurité.",0,"Affichée dans les Réglages, c'est la vraie voie de mise à jour. Installe-la. Méfie-toi en revanche des pages web qui réclament une « mise à jour »."]
],[
["mail","« Hacker »","Objet : ton ancien mot de passe.","J'ai piraté ta caméra. Ton mot de passe était « Soleil2015 ». Envoie 900 € en cryptomonnaie ou je publie tout.",1,"Le mot de passe vient d'une vieille fuite, le reste est du bluff envoyé en masse. Ne paie pas, ne réponds pas, et change ce mot de passe partout où tu l'utilises encore."],
["sms","Pharmacie","Tu as déposé une ordonnance ce matin.","Votre préparation est prête. Vous pouvez passer jusqu'à 19 h 30.",0,"Attendu, précis et sans aucune demande."],
["appel","Voix d'un proche","La voix ressemble à celle de ton neveu, en panique.","« J'ai eu un accident, envoie 1 500 € tout de suite, et surtout n'en parle à personne ! »",1,"Une voix peut être imitée. Urgence et secret sont les deux signaux d'alarme. Raccroche et rappelle ton neveu ou sa famille à un numéro connu."],
["mail","Artisan","Tu attends la facture de tes travaux.","Nous avons changé de banque. Merci de régler le solde sur ce nouveau RIB aujourd'hui.",1,"La fraude au faux RIB intercepte de vraies factures. Confirme toujours un changement de coordonnées par téléphone, au numéro que tu connaissais déjà."],
["notif","Opérateur mobile","On est le 26 du mois et tu as regardé beaucoup de vidéos.","Vous avez utilisé 80 % de vos données. Détail dans votre espace client.",0,"Une information de suivi, sans lien pressant ni paiement."]
],[
["sms","Compte formation","Tu n'as fait aucune demande.","Vos 1 800 € de droits à la formation expirent ce soir. Activez-les : droits-formation.example",1,"Le démarchage sur les droits à la formation est interdit, et ces droits n'expirent pas du jour au lendemain. Ne donne jamais ton numéro de sécurité sociale."],
["mail","Service de streaming","Tu es abonné depuis un an.","À partir du mois prochain, votre formule passe à 9,99 €. Vous pouvez la modifier ou la résilier depuis les réglages de votre compte.",0,"Aucune urgence, aucun lien à suivre : on t'informe et tu gardes la main depuis ton compte."],
["message","Recruteur inconnu","Tu n'as postulé nulle part.","Gagnez 200 € par jour en aimant des vidéos. Il suffit d'un dépôt de 50 € pour débloquer vos gains.",1,"Payer pour être payé : arnaque certaine. Les premiers petits gains, quand il y en a, servent à te faire déposer davantage."],
["page web","Wi-Fi gratuit","Dans une gare, tu te connectes à « WiFi-Gratuit ».","Pour accéder à Internet, saisissez votre carte bancaire. Aucun débit ne sera effectué.",1,"Un accès gratuit n'a pas besoin de ta carte. Coupe la connexion et utilise ton réseau mobile."],
["sms","École","Il a neigé toute la nuit.","Transports scolaires annulés ce matin. L'établissement reste ouvert.",0,"Information cohérente, sans lien ni demande. En cas de doute, l'établissement ou la mairie confirment."]
],[
["mail","Antivirus","Tu n'as pas cet antivirus.","Votre abonnement a été renouvelé : 399 €. Pour annuler, appelez le 01 99 00 55 10 dans les 24 h.",1,"Le faux prélèvement est là pour que tu appelles. Au téléphone, on te ferait installer un logiciel de contrôle à distance. Vérifie plutôt ton relevé."],
["notif","Compte en ligne","Tu viens de te connecter depuis un nouvel ordinateur.","Nouvelle connexion à votre compte aujourd'hui. Si c'est vous, aucune action n'est nécessaire.",0,"Alerte normale après une connexion inhabituelle. Si ce n'était pas toi, va dans les réglages du compte sans passer par un lien."],
["appel","« Support technique »","Tu n'as rien demandé.","« Nous détectons des virus chez vous. Installez notre logiciel pour que nous prenions la main. »",1,"Aucun éditeur ne t'appelle spontanément pour des virus. Donner la main à distance, c'est ouvrir ton ordinateur et tes comptes."],
["sms","Opérateur","Tu as un forfait mobile.","Votre ligne sera coupée dans 2 h pour impayé. Régularisez : ma-ligne-urgent.example",1,"Coupure en deux heures et lien inconnu. Ouvre toi-même l'application ou le site de ton opérateur pour voir tes factures."],
["mail","Association dont tu es membre","Tu as payé ta cotisation en septembre.","L'assemblée générale aura lieu le 14 à 18 h, salle habituelle. Ordre du jour en pièce jointe au format texte.",0,"Expéditeur connu, contenu attendu, rien à payer ni à saisir. Une pièce jointe inattendue d'un inconnu, elle, mériterait la prudence."]
],[
["rue","Deux personnes à ta porte","Elles portent un gilet et un badge vague.","« Contrôle d'urgence de vos compteurs, laissez-nous entrer. Le boîtier obligatoire coûte 90 € en espèces. »",1,"Urgence, paiement en liquide et badge invérifiable. N'ouvre pas : appelle ton fournisseur au numéro inscrit sur ta facture."],
["sms","Garage","Ton contrôle technique arrive à échéance.","Bonjour, votre contrôle technique expire le mois prochain. Appelez-nous à votre convenance pour un rendez-vous.",0,"Ton garage habituel, aucune urgence, aucun paiement."],
["message","Contact rencontré en ligne","Vous discutez depuis deux mois sans jamais vous être vus.","Mon cœur, je suis bloqué à la douane à l'étranger. Il me manque 600 € pour rentrer te voir.",1,"Une relation jamais rencontrée qui finit par demander de l'argent : c'est l'arnaque sentimentale. N'envoie rien et parles-en à quelqu'un de confiance."],
["mail","Stockage en ligne","Tu utilises un service gratuit.","DERNIER AVIS : toutes vos photos seront supprimées ce soir. Payez 1,49 € : photos-sauvetage.example",1,"Panique, petite somme et adresse sans rapport avec ton service. Vérifie ton espace directement dans l'application."],
["notif","Appli de livraison de repas","Tu as commandé il y a 25 minutes.","Votre livreur arrive dans 5 minutes. Donnez-lui le code 3185 à la remise.",0,"Suivi d'une commande en cours ; le code se donne au livreur en mains propres, pas à quelqu'un qui te le demanderait par message avant."]
],[
["appel","« Fournisseur d'électricité »","Il est 17 h.","« Votre courant sera coupé ce soir. Réglez immédiatement 312 € par carte au téléphone. »",1,"On ne coupe pas le courant après un simple appel le soir même. Raccroche et consulte ton espace client."],
["mail","Billetterie","Tu as acheté deux places de concert hier.","Voici vos billets. Présentez le code à l'entrée. Aucune copie ne sera acceptée deux fois.",0,"Suite logique de ton achat. Ne publie jamais la photo d'un billet : le code peut être réutilisé par quelqu'un d'autre."],
["sms","Santé","Tu n'as rien commandé.","Votre nouvelle carte d'assurance santé est disponible. Commandez-la avant expiration : carte-sante-new.example",1,"Fausse échéance pour collecter identité et carte bancaire. La carte Vitale ne se renouvelle pas par un lien SMS."],
["réseau social","Page « Boutique en liquidation »","Publicité avec -90 %.","Nous fermons ! Vélos électriques neufs à 79 €. Paiement par virement uniquement.",1,"Prix impossible et virement imposé : la marchandise n'arrivera pas. Un virement est bien plus difficile à récupérer qu'un paiement par carte."],
["message","Ta sœur","Vous organisez l'anniversaire de votre père.","J'ai réservé le gâteau. On fait moitié-moitié, tu me rembourses dimanche quand on se voit ?",0,"Contexte connu, pas d'urgence, remboursement en personne. Demander de l'argent n'est pas suspect en soi : c'est la pression et l'incohérence qui le sont."]
],[
["mail","« Direction »","Tu travailles en comptabilité.","Opération confidentielle. Virez 24 000 € aujourd'hui, je suis en réunion, ne m'appelez pas.",1,"La « fraude au président » : secret, urgence, interdiction de vérifier. Vérifie justement, par un autre canal."],
["notif","Appli météo","Tu as activé les alertes.","Vigilance orange vent à partir de 18 h sur votre secteur.",0,"Une notification que tu as choisie, qui informe sans rien demander."],
["sms","Banque","Tu n'as rien fait récemment.","Ajout d'un nouvel appareil. Si ce n'est pas vous, appelez vite le 01 99 00 77 02.",1,"Le numéro du message mène aux fraudeurs. N'appelle que le numéro au dos de ta carte ou dans l'application."],
["page web","Site de quiz","Tu veux voir ton résultat.","Cliquez sur « Autoriser les notifications » pour prouver que vous n'êtes pas un robot.",1,"Ce bouton autorise le site à t'envoyer de fausses alertes. Refuse : aucune vérification anti-robot n'a besoin des notifications."],
["mail","Boutique en ligne","Tu as renvoyé un article il y a huit jours.","Nous avons reçu votre retour. Le remboursement de 29,90 € sera crédité sur le moyen de paiement utilisé à la commande.",0,"Il confirme une démarche que tu as faite et ne réclame aucune information : le remboursement repart par le même chemin."]
],[
["sms","Colis","Tu attends un paquet.","Livreur passé, personne. Reprogrammez et confirmez votre adresse et carte : repasser-colis.example",1,"Même si tu attends un colis, une nouvelle présentation ne demande pas ta carte. Utilise le numéro de suivi donné par le vendeur."],
["appel","Ta mairie","Tu t'es inscrit aux encombrants.","« Bonjour, le ramassage prévu lundi est déplacé à mardi. Sortez vos objets lundi soir. »",0,"Cela concerne ta demande et ne réclame rien. Tu peux rappeler la mairie au numéro officiel pour confirmer."],
["mail","Plateforme de location","Tu cherches un gîte.","Pour éviter les frais, payez-moi directement par mandat ou carte prépayée, je vous garde les dates.",1,"Sortir de la plateforme et payer par un moyen intraçable : tu perds toute protection. Le logement n'existe souvent pas."],
["message","Groupe inconnu","On t'a ajouté sans te demander.","Signaux crypto VIP : x10 garanti. Places limitées, déposez maintenant !",1,"Gain « garanti » et groupe imposé. Quitte, signale, et règle qui peut t'ajouter à des groupes."],
["notif","Appli d'agenda","Tu as créé un rappel.","Dans 1 heure : appeler le plombier.",0,"C'est ton propre rappel."]
],[
["mail","« Webmail »","Tu consultes tes messages.","Votre boîte est pleine. Reconnectez-vous avec votre mot de passe pour ne plus rien perdre : boite-quota.example",1,"On veut ton mot de passe de messagerie, la clé de tous tes autres comptes. Vérifie le quota dans ta messagerie elle-même."],
["sms","Don du sang","Tu es donneur inscrit.","Une collecte a lieu mercredi à la salle des fêtes, de 15 h à 19 h. Merci !",0,"Appel à participer, sans argent ni lien."],
["rue","Clé USB trouvée","Sur le parking du travail.","L'étiquette dit : « Salaires confidentiels ».",1,"Un appât classique. Ne la branche pas : remets-la au service informatique ou à l'accueil."],
["appel","Banque","Tu contestes un paiement.","« Pour vous protéger, virez votre argent sur un compte sécurisé à votre nom que nous venons de créer. »",1,"Le « compte sécurisé » n'existe pas : c'est celui des escrocs. Raccroche immédiatement."],
["mail","Assurance","C'est la date anniversaire de ton contrat.","Votre avis d'échéance est disponible dans votre espace personnel, par votre accès habituel.",0,"Aucun lien ni pièce à ouvrir : on te renvoie vers ton accès habituel."]
],[
["message","Inconnu","Premier message.","Oups, erreur de numéro ! Mais vous avez l'air sympathique. Vous faites quoi dans la vie ?",1,"L'erreur feinte lance une relation qui finit par un « super placement ». Ne réponds pas et signale."],
["notif","Gestionnaire de mots de passe","Tu l'utilises depuis longtemps.","Un de vos mots de passe apparaît dans une fuite connue. Changez-le depuis le site concerné.",0,"Une alerte utile affichée dans ton propre outil. Change-le en allant sur le site par tes moyens habituels."],
["sms","Vignette auto","Tu as une voiture.","Vignette antipollution obligatoire manquante : amende demain. Commandez à 39 € : vignette-auto.example",1,"Fausse urgence et faux site. La vignette officielle coûte quelques euros et se commande sur le site de l'État, que tu recherches toi-même."],
["mail","Don après une catastrophe","Une inondation fait l'actualité.","Envoyez vos dons en cryptomonnaie, chaque minute compte : secours-urgence.example",1,"Les arnaqueurs suivent l'actualité. Donne à une association connue, en allant toi-même sur son site."],
["sms","Coiffeur","Tu as réservé samedi.","Petit rappel : samedi 10 h avec Camille. À bientôt !",0,"Rappel attendu, rien à cliquer."]
],[
["appel","« Police »","Un appel sévère.","« Votre identité est mêlée à un trafic. Pour éviter l'arrestation, payez une caution en coupons prépayés. »",1,"Aucune police ne réclame de paiement au téléphone, encore moins en coupons. Raccroche."],
["mail","Boutique en ligne","Tu viens de passer commande.","Confirmation de commande : 1 lampe de bureau, 24,90 €. Livraison estimée vendredi.",0,"Correspond à ton achat, montant compris. Une confirmation pour un achat que tu n'as PAS fait, avec un numéro à appeler, serait suspecte."],
["message","Contact « administrateur »","Sur une messagerie.","Votre compte sera banni. Envoyez le code de connexion à ce support pour le vérifier.",1,"Le code de connexion ne se donne à personne, surtout pas à un « support » qui t'écrit en message privé."],
["page web","Lecteur vidéo","Sur un site de films gratuits.","Votre lecteur est obsolète. Téléchargez « lecteur-update.exe » pour continuer.",1,"Fausse mise à jour qui installe un logiciel malveillant. Ferme la page."],
["notif","Appli de transport","Tu prends le train demain.","Votre train de 8 h 12 partira de la voie B. Retard prévu : 10 minutes.",0,"Information de voyage sur un trajet réservé, sans demande."]
],[
["sms","Prime énergie","Tu n'as rien demandé.","Vous êtes éligible à une prime de 450 €. Déposez votre RIB et pièce d'identité : prime-energie-2.example",1,"RIB et pièce d'identité suffisent à monter des fraudes à ton nom. Les aides publiques se vérifient sur les sites officiels."],
["mail","Employeur","C'est la fin du mois.","Votre bulletin de paie est disponible dans le coffre-fort numérique habituel.",0,"Pas de lien, pas de pièce jointe : tu passes par ton accès habituel."],
["réseau social","Message d'un « ami »","Accompagné d'un lien.","C'est toi sur cette vidéo ?? Connecte-toi pour voir : video-choc.example",1,"La curiosité fait saisir le mot de passe sur une fausse page de connexion. Préviens ton ami : son compte est probablement piraté."],
["appel","Vendeur insistant","Au sujet d'isolation.","« L'isolation à 1 €, mais il faut confirmer maintenant et me lire votre avis d'impôt. »",1,"Pression immédiate et documents fiscaux demandés au téléphone. Raccroche : un vrai professionnel laisse un devis écrit et du temps."],
["sms","Vétérinaire","Ton chat a été vacciné l'an dernier.","Le rappel de vaccin de Pixel est à prévoir ce mois-ci. Appelez la clinique pour fixer un créneau.",0,"Informations que seule ta clinique connaît, et aucune demande de paiement."]
],[
["mail","Héritage","D'un notaire à l'étranger.","Un parent éloigné vous lègue 4,2 millions. Avancez 750 € de frais de dossier.",1,"Une fortune d'un inconnu contre des frais d'avance : arnaque vieille comme le courrier."],
["notif","Appli de santé","Tu as programmé des rappels.","Il est 20 h : pensez à votre traitement.",0,"C'est le rappel que tu as réglé toi-même."],
["sms","Banque","Lien dans le message.","Votre carte est suspendue. Réactivez-la ici : ma-carte-securite.example",1,"Une carte ne se réactive pas via un lien SMS. Ouvre ton application bancaire ou appelle le numéro au dos."],
["message","Vendeur d'occasion","Tu achètes une console.","Paie en « envoi à un proche », comme ça pas de frais. J'expédie ce soir.",1,"Le paiement « entre proches » supprime la protection acheteur. Paie par le moyen prévu pour les achats."],
["mail","Lettre d'information","Tu t'y es abonné le mois dernier.","Voici notre sélection de la semaine. Pour ne plus la recevoir, utilisez le lien de désinscription.",0,"Un courrier que tu as demandé, avec une désinscription prévue."]
],[
["rue","QR code dans la boîte aux lettres","Un avis de passage sans nom de transporteur.","Votre colis vous attend. Scannez pour payer 2,50 € et choisir un créneau.",1,"Aucun nom, aucun numéro de suivi, un paiement : faux avis de passage."],
["appel","Ta banque","Tu as demandé un rendez-vous pour un prêt.","« Je vous confirme mardi à 11 h à l'agence. Apportez vos trois derniers bulletins de salaire. »",0,"Il répond à ta demande, ne réclame aucun code et les papiers se remettent en agence."],
["mail","Réseau professionnel","Pièce jointe inattendue.","Offre exclusive : ouvrez « contrat.zip » et activez les macros pour lire.",1,"Activer des macros dans un fichier inconnu peut installer un rançongiciel. Supprime le message."],
["sms","« Ton fils »","Numéro inconnu.","Papa j'ai un nouveau tel. Envoie-moi une photo de ta carte, je dois payer un truc urgent.",1,"Une photo de carte vaut la carte. Appelle ton fils à son numéro habituel."],
["notif","Appli de la bibliothèque","Tu avais réservé un roman.","Votre réservation est disponible. Elle vous attend jusqu'au 20.",0,"Attendu, gratuit et sans lien à suivre."]
],[
["mail","« Service fiscal »","Objet urgent.","Dernière relance : saisie sur salaire demain. Réglez 189 € par carte : dossier-fiscal.example",1,"Menace immédiate et lien non officiel. Tes avis sont dans ton espace fiscal, que tu ouvres toi-même."],
["sms","Restaurant","Tu as réservé pour quatre.","Votre table pour 4 est confirmée ce soir à 20 h. Un empêchement ? Appelez-nous.",0,"Confirmation d'une réservation réelle."],
["réseau social","Concours","Un compte copie celui d'un commerçant.","Vous êtes tiré au sort ! Envoyez votre numéro de carte pour recevoir le lot.",1,"Compte récent et demande de carte. Un lot ne s'encaisse pas avec ton numéro de carte."],
["appel","« Assurance maladie »","On propose un remboursement.","« Pour vous verser 164 €, il me faut votre numéro de carte et les trois chiffres au dos. »",1,"Les trois chiffres servent à payer, jamais à recevoir. Raccroche."],
["message","Voisine","Elle a ton double de clés.","Un colis dépasse de ta boîte, je te le garde. Passe quand tu veux.",0,"Personne connue, service gratuit, aucune pression."]
],[
["page web","Moteur de recherche","Tu cherches le service client d'une boutique, le premier résultat est une annonce.","Assistance 24 h/24 : appelez le 08 99 •• •• ••.",1,"Des annonces affichent de faux numéros surtaxés. Prends le numéro sur la facture ou le site officiel."],
["mail","Service de musique","Tu viens de créer un compte.","Confirmez votre adresse e-mail pour terminer l'inscription. Aucun paiement n'est demandé.",0,"Arrive juste après ton inscription et ne demande que la confirmation."],
["sms","Vote en ligne","Une amie t'écrit.","Vote pour ma fille au concours ! Connecte-toi avec ton compte de messagerie : vote-mimi.example",1,"Ces « votes » volent les comptes. Demande à ton amie, de vive voix, si elle a vraiment envoyé ça."],
["message","Faux support","Après ton message public sur un problème.","Bonjour, je suis du support. Partagez votre phrase de récupération pour débloquer le portefeuille.",1,"La phrase de récupération donne tout. Aucun support n'en a besoin, jamais."],
["notif","Banque","Tu viens de faire un virement à un ami.","Votre virement de 20,00 € a été exécuté.",0,"Correspond exactement à ton action."]
],[
["sms","Livraison","Tu n'attends rien.","Adresse incomplète. Répondez OUI puis ouvrez le lien : adresse-colis.example",1,"« Répondre puis ouvrir » sert à activer le lien et à confirmer que ton numéro est actif. Ne réponds pas, signale au 33700."],
["appel","Opticien","Tu attends tes lunettes.","« Vos lunettes sont arrivées, passez les essayer quand vous voulez. »",0,"Attendu, sans demande d'argent au téléphone."],
["mail","Petites annonces","Un acheteur à l'étranger.","Je vous envoie un chèque de 900 € pour un article à 400 €. Renvoyez-moi la différence.",1,"Le chèque sera rejeté après ton remboursement. Refuse tout trop-perçu."],
["réseau social","Offre de crédit","Sans vérification.","Prêt 10 000 € accepté pour tous, même interdit bancaire. Payez d'abord 120 € d'assurance.",1,"Un prêteur sérieux ne demande pas d'argent avant de prêter."],
["notif","Appli de sport","Tu as un abonnement à la salle.","La piscine sera fermée dimanche pour vidange.",0,"Simple information pratique."]
],[
["mail","« Messagerie »","Avec un lien.","Un message vocal vous attend. Connectez-vous pour l'écouter : vocal-en-attente.example",1,"Faux message vocal, vraie page de vol d'identifiants. Tes vocaux sont dans ton application, pas derrière un lien."],
["sms","Sécurité","Tu n'essaies de te connecter nulle part.","Votre code de vérification : 991 204. Ne le partagez pas.",0,"Le SMS lui-même peut être authentique : quelqu'un a saisi ton numéro, par erreur ou non. Ne le communique à personne et vérifie la sécurité du compte."],
["appel","Numéro inconnu","Juste après ce code.","« J'ai tapé mon numéro de travers, vous pouvez me lire le code reçu ? »",1,"C'est l'étape qui permet d'entrer dans ton compte. Ne lis jamais un code à quelqu'un."],
["message","Ton club","Groupe habituel.","Entraînement déplacé à 19 h au gymnase B ce jeudi.",0,"Groupe connu, information simple."],
["page web","Boutique inconnue","Lien venu d'une pub.","Plus que 2 en stock ! 14 personnes regardent. Paiement par virement : -20 %.",1,"Compteurs de pression et virement favorisé. Vérifie les mentions légales, les avis ailleurs, et paie par carte."]
],[
["sms","Péage","Tu as pris l'autoroute récemment.","Péage impayé de 6,80 €. Évitez 90 € d'amende : peage-regul.example",1,"Petite somme crédible, lien faux. Vérifie sur le site du gestionnaire de l'autoroute, en tapant l'adresse."],
["mail","Fournisseur d'eau","Tu as demandé la mensualisation.","Votre mensualisation est enregistrée. Premier prélèvement le 5.",0,"Confirme ta demande, sans rien réclamer."],
["message","« Ta patronne »","Depuis un numéro inconnu.","Tu peux m'acheter 5 cartes cadeaux de 100 € et m'envoyer les codes ? Discret, c'est une surprise.",1,"Des codes de cartes cadeaux, c'est du liquide intraçable. Vérifie en personne."],
["rue","Faux coursier","À ta porte.","« Votre banque m'envoie récupérer votre carte défectueuse. Donnez-la moi avec le code. »",1,"Aucune banque n'envoie chercher ta carte et ton code. Ferme la porte et fais opposition si tu l'as donnée."],
["notif","Appli photo","Tu as activé les souvenirs.","Il y a un an : vos photos à la mer.",0,"Une fonction de ta galerie."]
],[
["mail","Université","Fausse bourse.","Une aide exceptionnelle vous est attribuée. Identifiez-vous avec votre mot de passe étudiant : aide-campus.example",1,"On vise ton identifiant. Passe par le portail habituel de l'établissement."],
["sms","Banque","Tu viens de commander une nouvelle carte.","Votre carte est disponible à l'agence. Merci de vous munir d'une pièce d'identité.",0,"Attendu, retrait en personne, aucun lien."],
["appel","« Cabinet de récupération »","Après une arnaque subie.","« Nous pouvons récupérer votre argent perdu, contre 300 € d'avance. »",1,"La seconde arnaque vise les victimes de la première. Porte plainte et demande conseil à un service public comme 17Cyber."],
["message","Compte inconnu","Avec une photo flatteuse.","J'ai des photos de toi. Paie ou je les envoie à tes contacts.",1,"Chantage : ne paie pas, garde les preuves, bloque, et demande de l'aide sur 17Cyber ou à la police."],
["notif","Magasin","Carte de fidélité que tu possèdes.","Vous avez 340 points. Ils se dépensent en caisse.",0,"Rien à fournir, utilisation en magasin."]
],[
["sms","« Sécurité sociale »","Lien joint.","Un arrêt de travail anormal a été détecté. Justifiez-vous : dossier-arret.example",1,"Accusation inquiétante pour te faire cliquer. Consulte ton compte en tapant toi-même l'adresse."],
["mail","Hébergeur de ton site","Tu renouvelles chaque année.","Votre nom de domaine expire dans 30 jours. Renouvelez-le depuis votre espace client.",0,"Délai raisonnable et renvoi vers ton espace. Vérifie quand même l'expéditeur : de fausses versions existent."],
["réseau social","Faux profil d'association","Animaux à adopter.","Chiot gratuit, payez seulement 180 € de transport par mandat.",1,"Animal jamais visible et frais par mandat : il n'y a pas de chiot."],
["appel","Robot vocal","Message automatique.","« Votre compte sera débité de 500 €. Tapez 1 pour annuler. »",1,"Taper 1 te met en ligne avec un escroc. Raccroche et vérifie ton compte."],
["message","Ami","Vous avez dîné ensemble hier.","Merci pour la soirée ! Tu as oublié ton écharpe, je la garde.",0,"Détail que seul un proche présent connaît, aucune demande."]
],[
["page web","Faux CAPTCHA","Sur un site quelconque.","Pour prouver que vous êtes humain : ouvrez la fenêtre Exécuter, collez le texte copié puis validez.",1,"Tu lancerais toi-même un programme malveillant. Aucune vérification ne demande de coller une commande."],
["mail","Plateforme de covoiturage","Tu as réservé un trajet.","Votre conducteur a confirmé le départ à 7 h 40 devant la gare.",0,"Suite de ta réservation."],
["sms","Impayé inconnu","D'un « huissier ».","Saisie imminente. Appelez le 01 99 00 30 30 pour régler 278 € aujourd'hui.",1,"Un recouvrement officiel commence par des documents écrits et vérifiables, pas par un SMS. Ne rappelle pas."],
["message","Sondage rémunéré","Message inconnu.","50 € pour 2 questions ! Indiquez votre IBAN et votre date de naissance.",1,"Tes données sont le vrai produit. Ne réponds pas."],
["notif","Appli de recharge","Ta voiture électrique est branchée.","Recharge terminée. Libérez la borne.",0,"Correspond à ta recharge en cours."]
],[
["mail","Mise à jour de conditions","Avec un bouton rouge.","Acceptez nos nouvelles conditions sous 1 heure ou votre compte sera effacé. Identifiez-vous ici.",1,"Une heure pour éviter l'effacement : pression artificielle. Ouvre le service par tes moyens habituels."],
["appel","Secrétariat médical","Tu attends un rendez-vous.","« Un créneau s'est libéré jeudi matin, le voulez-vous ? »",0,"Cohérent, et rien de sensible n'est demandé."],
["sms","Chèque énergie","Lien joint.","Votre chèque énergie attend. Confirmez avec votre carte bancaire : cheque-energie-vite.example",1,"Une aide ne demande pas ta carte. Vérifie sur le site officiel du dispositif."],
["message","Inconnu serviable","Sur une appli de rencontre, très vite.","Passons sur une autre appli. J'ai un oncle qui connaît un placement infaillible.",1,"Changer d'appli puis parler placement : arnaque à l'investissement sentimental."],
["notif","Système","Tu branches un nouvel accessoire.","Autoriser cet accessoire à se connecter ?",0,"Question normale du système quand TU viens de brancher quelque chose. Sans action de ta part, refuse."]
],[
["sms","Proposition d'emploi","Numéro étranger.","Votre CV a été retenu ! 3000 €/mois, 1 h par jour. Écrivez-nous en privé.",1,"Salaire énorme pour presque rien, sans candidature réelle. Ignore."],
["mail","Mutuelle","Tu as envoyé une facture de lunettes.","Votre demande a été traitée. Le détail est dans votre espace adhérent.",0,"Répond à ton envoi, sans lien pressant."],
["rue","Pétition","Sur un trottoir.","Signez pour les enfants, puis donnez 20 € en espèces. Pas de reçu.",1,"Sans reçu ni organisme identifiable, ne donne pas. Une association sérieuse propose un don traçable."],
["page web","Extension","Tu installes un « bon plan ».","Cette extension demande à lire et modifier toutes vos données sur tous les sites, mots de passe compris.",1,"Pour des coupons, c'est démesuré. Refuse : elle pourrait espionner ta navigation."],
["message","Frère","Il prépare le repas.","Tu peux prendre du pain en venant ?",0,"Une vraie demande du quotidien."]
],[
["appel","« Conseiller anti-fraude »","Il connaît ton nom et ton adresse.","« Validez la notification dans votre appli pour BLOQUER le paiement. »",1,"Valider, c'est autoriser le paiement. Ton nom et ton adresse circulent dans des fuites : ils ne prouvent rien."],
["sms","Banque","Sans lien, après un achat inhabituel.","Un paiement en ligne a été refusé. Ouvrez votre application pour en savoir plus.",0,"Il ne contient ni lien ni numéro : tu vérifies dans ton application. C'est la bonne façon d'alerter."],
["mail","Cadeau d'enseigne","Questionnaire.","Répondez à 3 questions et recevez une perceuse. Frais : 1 € par carte.",1,"Ce 1 € cache souvent un abonnement mensuel. Supprime."],
["message","Faux locataire","Tu loues une chambre.","Je paie 3 mois d'avance, envoyez-moi d'abord une copie de votre pièce d'identité et votre RIB.",1,"Méfie-toi de la précipitation. N'envoie pas de pièce d'identité à un inconnu ; si nécessaire, filigrane-la avec l'usage prévu."],
["notif","Appli de cuisine","Minuteur.","Le minuteur « Gratin » est terminé.",0,"Ton propre minuteur. Va sortir le gratin."]
],[
["mail","Nouvel an","Carte de vœux.","Quelqu'un vous envoie une carte surprise. Téléchargez le programme pour la voir.",1,"Une carte de vœux n'est pas un programme à installer. Supprime."],
["sms","Ami","Le 31 au soir.","Bonne année ! On se voit toujours samedi ?",0,"Contexte connu, rien de suspect."],
["réseau social","Vente flash de billets","Spectacle complet.","Il me reste 2 places, virement immédiat et je t'envoie la capture.",1,"Une capture d'écran peut être vendue dix fois. Passe par la revente officielle de la billetterie."],
["appel","« Loterie »","Tu n'as pas joué.","« Vous avez gagné une voiture. Réglez les frais d'immatriculation par coupons. »",1,"Pas de jeu, pas de gain. Des coupons à lire au téléphone, c'est de l'argent donné."],
["notif","Appli de ta banque","Tu as réglé un plafond hier.","Votre nouveau plafond de paiement est actif.",0,"Confirme ton réglage de la veille."]
],[
["sms","Signalement","Lien joint.","Vous avez été signalé. Vérifiez votre compte sous 12 h : verif-profil.example",1,"Fausse sanction pour voler ton mot de passe. Regarde les notifications dans l'application elle-même."],
["mail","Cinéma","Tu as réservé en ligne.","Vos billets pour 18 h 15, salle 3. Bon film !",0,"Correspond à ta réservation."],
["message","« Service clients »","Tu t'es plaint d'un retard.","Pour vous dédommager, installez cette appli de partage d'écran et ouvrez votre banque.",1,"Montrer ta banque à un inconnu, c'est lui donner tes codes. Coupe tout."],
["rue","Distributeur de billets","Un inconnu te propose son aide.","« Votre carte est coincée, retapez votre code devant moi. »",1,"Il cherche ton code, puis récupère la carte. Ne tape rien, fais opposition."],
["appel","Plombier que tu as appelé","Tu as une fuite.","« J'arrive dans vingt minutes, coupez l'arrivée d'eau en attendant. »",0,"Tu l'as sollicité et son conseil est prudent. Demande tout de même un devis avant les travaux."]
]
];
if (typeof module !== "undefined") module.exports = JOURS;
