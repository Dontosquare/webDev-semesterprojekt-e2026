'use strict';

const bcrypt = require("bcrypt");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await queryInterface.bulkInsert("Users", [{
      firstName: "New",
      lastName: "Admin",
      email: "new-admin@test.dk",
      hashedPassword,
      phone: "12345678",
      address: "Admin Address",
      postalCode: 1165,
      roleId: 1,
      createdAt: now,
      updatedAt: now
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("Users", {
      email: "new-admin@test.dk"
    });
  }
};
