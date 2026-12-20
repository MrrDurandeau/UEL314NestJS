'use strict';

const evenements = [
  { nom: 'Concert Avatar', categorie: 'Concert', date: new Date('2026-12-11T18:30:00'), lieu: "Esch-Belval LU, 5 Av. du Rock'n'Roll", ville: 'Esch-sur-Alzette', description: 'Concert de Doors, Neckbreakker et Avatar' },
  { nom: 'Festival Lumières du Nord', categorie: 'Festival', date: new Date('2027-02-20T19:00:00'), lieu: 'Parc des Expositions, 12 Rue des Lilas', ville: 'Metz', description: 'Trois scènes, vingt groupes et des spectacles de lumière' },
  { nom: 'Match Les Aigles vs Les Loups', categorie: 'Sport', date: new Date('2027-03-06T20:45:00'), lieu: 'Stade Municipal, 3 Boulevard du Sport', ville: 'Nancy', description: 'Derby régional de handball' },
  { nom: 'Soirée Stand-up Rires en Boîte', categorie: 'Humour', date: new Date('2027-04-10T21:00:00'), lieu: 'Théâtre de la Comédie, 8 Place Stanislas', ville: 'Strasbourg', description: null },
  { nom: 'Opéra Nocturne', categorie: 'Théâtre', date: new Date('2027-05-22T19:30:00'), lieu: "Opéra National, 1 Rue de l'Harmonie", ville: 'Luxembourg', description: 'Une création originale en trois actes' },
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
	const now = new Date();
	await queryInterface.bulkInsert('Evenements', [{
        ...evenements[0],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...evenements[1],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...evenements[2],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...evenements[3],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...evenements[4],
		createdAt: now,
		updatedAt: now,
    }], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
	 await queryInterface.bulkDelete('Evenements', evenements[0], {});
	 await queryInterface.bulkDelete('Evenements', evenements[1], {});
	 await queryInterface.bulkDelete('Evenements', evenements[2], {});
	 await queryInterface.bulkDelete('Evenements', evenements[3], {});
	 await queryInterface.bulkDelete('Evenements', evenements[4], {});
  }
};
