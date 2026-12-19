'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Billets', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      eventId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Evenements', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      client: {
        type: Sequelize.STRING,
        allowNull: false
      },
      classe: {
        type: Sequelize.STRING
      },
      type: {
        type: Sequelize.STRING
      },
      prix: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      dateAchat: {
        type: Sequelize.DATE,
        allowNull: false
      },
      numeroPlace: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Billets');
  }
};