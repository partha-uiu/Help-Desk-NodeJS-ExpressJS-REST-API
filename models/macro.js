'use strict';

module.exports = (sequelize, DataTypes) => {
  const Macro = sequelize.define(
    'Macro', 
      {
        title: {
          type:DataTypes.STRING,
          allowNull: false,
        },
        body: {
          type:DataTypes.STRING,
          allowNull: false,
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: sequelize.NOW
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: sequelize.NOW
        },
      }, {
        
      });
      
    return Macro;
};