'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('Images', [
      { imagePath: '/images/products/product_1.webp', productId: 1, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_2.webp', productId: 2, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_3.webp', productId: 3, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_4.webp', productId: 4, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_5.webp', productId: 5, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_6.webp', productId: 6, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_7.webp', productId: 7, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_8_1.webp', productId: 8, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_8_2.webp', productId: 8, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_8_3.webp', productId: 8, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_8_4.webp', productId: 8, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_8_5.webp', productId: 8, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_9.webp', productId: 9, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_10.webp', productId: 10, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_11.webp', productId: 11, createdAt: now, updatedAt: now },
      { imagePath: '/images/products/product_12.webp', productId: 12, createdAt: now, updatedAt: now }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Images', null, {});
  }
};
