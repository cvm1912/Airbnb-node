'use strict';
import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  async up(queryInterface: QueryInterface) {
    await queryInterface.addColumn('Hotels', 'rating', {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    });

     await queryInterface.addColumn('Hotels', 'review', {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ''
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.removeColumn('Hotels', 'rating');
    await queryInterface.removeColumn('Hotels', 'review');
  }
};
