'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Users', [{
      firstName: 'partha',
      lastName: 'ac',
      email: 'partha@gmail.com',
      password:123456,
      expires:1,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      firstName: 'Sisir',
      lastName: 'ad',
      email: 'sisir@gmail.com',
      password:232323,
      expires:2,
      createdAt: new Date(),
      updatedAt:new Date()
    },
    {
      firstName: 'Saikat',
      lastName: 'dev',
      email: 'saikat@gmail.com',
      password:232323,
      expires:2,
      createdAt:new Date(),
      updatedAt:new Date()
    }]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Users', null, {});

  }
};
