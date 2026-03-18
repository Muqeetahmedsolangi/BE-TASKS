'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable('movies');

    if (!table.user_id) {
      await queryInterface.addColumn('movies', 'user_id', {
        type: Sequelize.UUID,
        allowNull: true,
      });
    }

    if (!table.release_date) {
      await queryInterface.addColumn('movies', 'release_date', {
        type: Sequelize.DATE,
        allowNull: true,
      });
    }

    if (!table.is_active) {
      await queryInterface.addColumn('movies', 'is_active', {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      });
    }

    if (!table.is_deleted) {
      await queryInterface.addColumn('movies', 'is_deleted', {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      });
    }

    const [foreignKeys] = await queryInterface.sequelize.query(`
      SELECT CONSTRAINT_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = 'movies'
        AND COLUMN_NAME = 'user_id'
        AND REFERENCED_TABLE_NAME = 'users'
    `);

    if (!foreignKeys.length) {
      await queryInterface.addConstraint('movies', {
        fields: ['user_id'],
        type: 'foreign key',
        name: 'fk_movies_user_id',
        references: {
          table: 'users',
          field: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      });
    }
  },

  async down(queryInterface) {
    const table = await queryInterface.describeTable('movies');

    try {
      await queryInterface.removeConstraint('movies', 'fk_movies_user_id');
    } catch (error) {
      // Ignore if the constraint does not exist.
    }

    if (table.is_deleted) {
      await queryInterface.removeColumn('movies', 'is_deleted');
    }

    if (table.is_active) {
      await queryInterface.removeColumn('movies', 'is_active');
    }

    if (table.release_date) {
      await queryInterface.removeColumn('movies', 'release_date');
    }

    if (table.user_id) {
      await queryInterface.removeColumn('movies', 'user_id');
    }
  },
};
