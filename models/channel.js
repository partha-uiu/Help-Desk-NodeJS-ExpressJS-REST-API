'use strict';

module.exports = (sequelize, DataTypes) => {
  const Channel = sequelize.define(
    'Channel', 
      {
        name: {
          type:DataTypes.STRING(100),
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
    
      Channel.associate = function(models) {
        // associations can be defined here
        Channel.hasMany(models.Ticket, {
          foreignKey: 'channelId'
        });
      };  

    return Channel;
};
  
  
  
  
  
  
  
   