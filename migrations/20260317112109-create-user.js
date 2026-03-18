'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
        comment: "Unique user identifier"
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        comment: "User's full name"
      },
      email: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
        comment: "User email, must be unique"
      },
      password: {
        type: Sequelize.STRING(255),
        allowNull: false,
        comment: "Hashed password"
      },

      // ✅ RBAC FIELD
      role: {
        type: Sequelize.ENUM('user', 'admin'),
        allowNull: false,
        defaultValue: 'user',
        comment: "Role of the user (RBAC)"
      },

      is_active: { 
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      },
      is_deleted: { 
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      }
    });

    await queryInterface.addIndex('users', ['email'], {
      name: 'idx_users_email'
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('users');
  }
};