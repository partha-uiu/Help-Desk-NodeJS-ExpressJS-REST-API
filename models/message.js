'use strict';

module.exports = (sequelize, DataTypes) => {
  const Message = sequelize.define(
    'Message', 
      {
        body: {
          type:DataTypes.TEXT,
          allowNull: false,
        },
        userId: DataTypes.INTEGER(9).UNSIGNED,
        ticketId:DataTypes.INTEGER(9).UNSIGNED,
        body: {
          type:DataTypes.BOOLEAN,
          defaultValue: 0,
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
        paranoid: true,
        timestamps: true,
        
      });
      
      Message.associate = function(models) {   
        Message.belongsTo(models.User, {
          foreignKey: 'userId'
        });
        Message.belongsTo(models.Ticket, {
          foreignKey: 'tickedId'
        });
      };  


    return Message;
};