'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const conditionOptions = [
      { id: 1, name: 'Ny – Aldrig brugt, original stand.' },
      { id: 2, name: 'Som ny – Brugt meget lidt, ingen synlige tegn på brug.' },
      { id: 3, name: 'Meget god – Lettere brugt, minimale brugsspor.' },
      { id: 4, name: 'God – Almindelige brugsspor, men i god funktionel stand.' },
      { id: 5, name: 'Acceptabel – Tydelige brugsspor eller kosmetisk slid.' },
      { id: 6, name: 'Slidt – Markant slid, ridser eller andre synlige skader.' },
      { id: 7, name: 'Defekt – Fungerer ikke korrekt eller har fejl.' }
    ];
    const [existingConditions] = await queryInterface.sequelize.query(
      'SELECT id FROM Conditions'
    );
    const existingIds = new Set(existingConditions.map(condition => condition.id));

    for (const option of conditionOptions) {
      if (existingIds.has(option.id)) {
        await queryInterface.bulkUpdate('Conditions', {
          name: option.name,
          updatedAt: now
        }, { id: option.id });
      } else {
        await queryInterface.bulkInsert('Conditions', [{
          ...option,
          createdAt: now,
          updatedAt: now
        }]);
      }
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Conditions', { id: [5, 6, 7] });
    await queryInterface.bulkUpdate('Conditions', { name: 'Ny' }, { id: 1 });
    await queryInterface.bulkUpdate('Conditions', { name: 'Som ny' }, { id: 2 });
    await queryInterface.bulkUpdate('Conditions', { name: 'Brugt' }, { id: 3 });
    await queryInterface.bulkUpdate('Conditions', { name: 'Til reservedele' }, { id: 4 });
  }
};
