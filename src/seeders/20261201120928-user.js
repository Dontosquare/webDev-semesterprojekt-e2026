'use strict';
const bcrypt = require("bcrypt");

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash("password", saltRounds)

    await queryInterface.bulkInsert('Users', [
      {
        email: 'joachim@example.com',
        hashedPassword: hashedPassword,
        roleId: 1,
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'bruger@example.com',
        hashedPassword: hashedPassword,
        roleId: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'guest@example.com',
        hashedPassword: hashedPassword,
        roleId: 2,
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
