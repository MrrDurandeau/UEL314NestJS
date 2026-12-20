'use strict';

const billets = [
  { eventId: 1, client: 'Xavier Morgenthaler', classe: null, type: null, prix: 35.00, dateAchat: new Date('2025-11-09T14:00:00'), numeroPlace: null },
  { eventId: 1, client: 'Marie Dupont', classe: 'VIP', type: 'Adulte', prix: 89.90, dateAchat: new Date('2025-11-12T09:30:00'), numeroPlace: 14 },
  { eventId: 2, client: 'Lucas Martin', classe: 'Standard', type: 'Adulte', prix: 49.50, dateAchat: new Date('2026-01-05T18:45:00'), numeroPlace: null },
  { eventId: 3, client: 'Emma Bernard', classe: null, type: 'Enfant', prix: 12.00, dateAchat: new Date('2026-02-14T11:15:00'), numeroPlace: 203 },
  { eventId: 5, client: 'Hugo Petit', classe: 'Premium', type: null, prix: 120.00, dateAchat: new Date('2026-03-01T20:00:00'), numeroPlace: 7 },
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
	await queryInterface.bulkInsert('Billets', [{
        ...billets[0],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...billets[1],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...billets[2],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...billets[3],
		createdAt: now,
		updatedAt: now,
	  },
	  {
		...billets[4],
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
	 await queryInterface.bulkDelete('Billets', billets[0], {});
	 await queryInterface.bulkDelete('Billets', billets[1], {});
	 await queryInterface.bulkDelete('Billets', billets[2], {});
	 await queryInterface.bulkDelete('Billets', billets[3], {});
	 await queryInterface.bulkDelete('Billets', billets[4], {});
  }
};
