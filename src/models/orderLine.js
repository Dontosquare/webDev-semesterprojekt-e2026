'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OrderLine extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      OrderLine.belongsTo(models.Order, { foreignKey: "orderId" });
      OrderLine.belongsTo(models.Product, { foreignKey: "productId" });
    }
  }
  OrderLine.init({
    quantity: DataTypes.INTEGER,
    price: DataTypes.DECIMAL(10, 2)
  }, {
    sequelize,
    modelName: 'OrderLine',
  });
  return OrderLine;
};