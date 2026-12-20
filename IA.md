Utilisation de l'IA (Claude forfait gratuit, depuis le navigateur) :

- Configuration du projet
- Apprentissage & clarification de certaines notions
- Extraits de code
- Code des tests
- Correction d'erreurs

Qui a codé quoi :

La configuration vient du cours, de la semaine dernière, et parfois aidé de l'IA.

Les modèles et migrations sont ceux de semaine 1 générés par sequelize-cli : l'IA a aidé à la transition des modèles vers sequelize-typescript

Le boilerplate des modules, services, controllers et DTO a été généré par le CLI de NestJS.

Les controllers ont été ajustés à la main. Les services sont grandement inspirés du cours sur la forme, et de la première semaine sur le fond.

Les DTOs sont faits à la main (l'IA a remarqué le besoin de @Min(0) au lieu de @IsPositive)

Le code des tests vient en grande majorité de l'IA.

Quelques prompts importants :

- "Why is this.evenementModel used and not just Evenement ?" (sur les services)

- "Can you explain this line ? : @InjectModel(User) private userModel: typeof User" (toujours sur les services)

- "Please generate tests for the evenement service from this list"

Erreurs/faiblesses :
Lorsqu'un prompt imprécis est lancé, l'IA peut prendre des initiatives. C'est plutôt une erreur de la part du prompteur, mais il faut s'assurer que l'IA signale le problème et demande la solution, plutôt que de partir sur sa propre initiative.
L'ajout de cette règle au contexte de la discussion/de l'agent devrait être suffisant pour éviter cette faiblesse.
