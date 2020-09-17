'use strict';

module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define(
    'Ticket', 
      {
        title: {
          type:DataTypes.STRING,
          allowNull: false,
        },
        status: {
          type: DataTypes.ENUM,
          values: ['open', 'close', 'pending', 'spam'],
          allowNull: false,
        },
        priority: {
          type: DataTypes.ENUM,
          values: ['normal', 'urgent'],
          allowNull: false,
        },
        userId: DataTypes.INTEGER,
        channelId: DataTypes.INTEGER,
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
      
      Ticket.associate = function(models) {   
        Ticket.belongsTo(models.User, {
          foreignKey: 'userId'
        });
        Ticket.belongsTo(models.Channel, {
          foreignKey: 'channelId'
        });

        Ticket.hasMany(models.Message, {
          foreignKey: 'ticketId'
        });
      };  


    return Ticket;
};