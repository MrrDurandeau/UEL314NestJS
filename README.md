Lien vers la vidéo explicative : https://www.youtube.com/watch?v=xgEEONfu5W8

Lancer le projet :

git clone

npm install

configurer .env (modèle sur .env.example)

npm start


Choix de l'ORM : 
J'ai choisi l'ORM Sequelize. Lors de la première semaine, il a été pratique à prendre en main et n'a pas démontré de faiblesses. De plus, une partie du travail produit en semaine 1 a pu être réutilisée ici. Je n'ai donc pas cherché à le remplacer.


Toutes les routes :

GET /evenements

GET /evenements/:id

GET /evenements/:id/billets

POST /evenements

PATCH /evenements/:id

DELETE /evenements/:id


GET /billets

GET /billets/:id

POST /billets

PATCH /billets/:id

DELETE /billets/:id


Exemples d'objets JSON pour POST :


Evenement :
{
  "nom": "Concert",
  "categorie": "musique",
  "date": "2026-12-20T20:00:00Z",
  "lieu": "Zénith",
  "ville": "Metz",
  "description": "Soirée de lancement"
}


Billet :
{
  "eventId": 1,
  "client": "Marie Durand",
  "prix": 45.5,
  "dateAchat": "2026-12-12T14:30:00Z",
  "classe": "standard",
  "type": "plein tarif",
  "numeroPlace": 42
}