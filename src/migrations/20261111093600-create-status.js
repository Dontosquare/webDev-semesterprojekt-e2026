'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   return queryInterface.createTable('Status', {
      status: DataTypes.STRING,
      type: DataTypes.STRING,
      defaultValue: 'pending',
      allowNull: false,
   })},
   statusid: {
    type: DataTypes.INTEGER,
    references: {
      model: { tableName: 'Status' },
      key: 'id'
    },
    allowNull: false,
  },
  

  async down (queryInterface, Sequelize) {
    return queryInterface.dropTable('Status');
  }
};
