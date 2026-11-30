'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert('Roles', [
      {
        id: 1,
        name: "Admin",
        createdAt: now,
        updatedAt: now
      },
      {
        id: 2,
        name: "User",
        createdAt: now,
        updatedAt: now
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete('Roles', null, {});

  }
};
