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
        internal: {
          type: DataTypes.BOOLEAN,
          defaultValue: 0, 
          allowNull: false,
        },
        createdAt: {
          allowNull: false,
          type: DataTypes.DATE,
          defaultValue: sequelize.NOW
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: sequelize.NOW
        },
        deletedAt: {
          type: DataTypes.DATE
        }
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