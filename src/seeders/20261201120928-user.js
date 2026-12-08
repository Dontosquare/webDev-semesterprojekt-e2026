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
        id: 1,
        firstName: 'Anna',
        lastName: 'Admin',
        email: 'admin@test.dk',
        hashedPassword,
        phone: '12345678',
        address: 'Nørregade 1',
        postalCode: 1165,
        roleId: 1,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 2,
        firstName: 'Mads',
        lastName: 'Hansen',
        email: 'mads@test.dk',
        hashedPassword,
        phone: '23456789',
        address: 'Vestergade 12',
        postalCode: 8000,
        roleId: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 3,
        firstName: 'Sofie',
        lastName: 'Jensen',
        email: 'sofie@test.dk',
        hashedPassword,
        phone: '34567890',
        address: 'Algade 5',
        postalCode: 5000,
        roleId: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 4,
        firstName: 'Jonas',
        lastName: 'Nielsen',
        email: 'jonas@test.dk',
        hashedPassword,
        phone: '45678901',
        address: 'Strandvejen 20',
        postalCode: 9000,
        roleId: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 5,
        firstName: 'Emma',
        lastName: 'Pedersen',
        email: 'emma@test.dk',
        hashedPassword,
        phone: '56789012',
        address: 'Havnegade 8',
        postalCode: 6700,
        roleId: 2,
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
