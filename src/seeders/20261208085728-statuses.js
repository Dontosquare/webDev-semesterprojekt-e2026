'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
      await queryInterface.bulkInsert('Statuses', [
        { id: 1, statusType: 'pending', createdAt: now, updatedAt: now },
        {  id: 2, statusType: 'paid', createdAt: now, updatedAt: now },
        { id: 3, statusType: 'shipped', createdAt: now, updatedAt: now },
        { id: 4, statusType: 'cancelled', createdAt: now, updatedAt: now },
      ]);
    },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Statuses', null, {});
  }
};
