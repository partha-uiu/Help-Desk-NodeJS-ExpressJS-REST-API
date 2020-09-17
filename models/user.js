'use strict';
const md5 = require('md5');
var bcrypt = require('bcrypt');
var nanoid = require('nanoid');

const hashPassword = async user => {
  const salt = await bcrypt.genSalt();
  user.password = await bcrypt.hash(user.password, salt);
}

module.exports = (sequelize, DataTypes) => {
  
  const User = sequelize.define(
    'User', 
    {
      email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      },
      firstName: DataTypes.STRING(30),
      lastName: DataTypes.STRING(30),
      expires: DataTypes.INTEGER,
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
      resetToken: {
        type: DataTypes.CHAR(32)
      },
      resetTokenExpires: DataTypes.INTEGER,
      active: {
        type: DataTypes.VIRTUAL,
        get: function() {

          const expires = this.get('expires');

          if( !expires || Math.floor(new Date().getTime() / 1000) > expires ){
            return false;
          }

          return true;
        }
      },
      avatar: {
        type: DataTypes.VIRTUAL,
        get: function() {
          const email = this.get('email');
          let url = 'https://www.gravatar.com/avatar/';
          if(email){
            url += md5(email.toLowerCase());
          }else{
            url += md5('jhondoe@example.com');
          }
          url += "?s=40&d=mp&r=x";
          return url;
        }
      }
    },
    {
      tableName: 'users',
      hooks: {
        beforeCreate: hashPassword,
        beforeUpdate: hashPassword
      }
    }
  );

  User.associate = function(models) {
    // associations can be defined here
    User.hasMany(models.Ticket, {
      foreignKey: 'userId'
    });
    User.hasMany(models.Message, {
      foreignKey: 'userId'
    });
  };

  User.prototype.validPassword = function(password) {
     return bcrypt.compare(password, this.password);
  }

  User.prototype.generateResetToken = function(){
    this.resetToken = nanoid(32);
    this.resetTokenExpires = Math.floor(Date.now() / 1000) + 60 * 60 * 24
  }

  return User;
};