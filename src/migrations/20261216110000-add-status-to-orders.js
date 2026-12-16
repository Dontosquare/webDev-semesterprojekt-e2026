'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('Statuses', [
      { id: 1, statusType: 'pending', createdAt: now, updatedAt: now },
      { id: 2, statusType: 'paid', createdAt: now, updatedAt: now },
      { id: 3, statusType: 'shipped', createdAt: now, updatedAt: now },
      { id: 4, statusType: 'cancelled', createdAt: now, updatedAt: now }
    ], { ignoreDuplicates: true });

    const orderColumns = await queryInterface.describeTable('Orders');
    if (!orderColumns.statusId) {
      await queryInterface.addColumn('Orders', 'statusId', {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'Statuses', key: 'id' },
        onUpdate: 'CASCADE'
      });
      await queryInterface.sequelize.query(
        'UPDATE `Orders` SET `statusId` = 1 WHERE `statusId` IS NULL'
      );
      await queryInterface.changeColumn('Orders', 'statusId', {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Statuses', key: 'id' },
        onUpdate: 'CASCADE'
      });
    }
  },

  async down(queryInterface) {
    const orderColumns = await queryInterface.describeTable('Orders');
    if (orderColumns.statusId) {
      await queryInterface.removeColumn('Orders', 'statusId');
    }
  }
};
