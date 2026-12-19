require('dotenv').config({ quiet: true });

module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
	port: process.env.DB_PORT,
    dialect: 'mysql',
	dialectOptions: {
		allowPublicKeyRetrieval: true,
	},
	seederStorage: 'sequelize',
    seederStorageTableName: 'SequelizeData',
	logging: false,
  },
  test: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
	port: process.env.DB_PORT,
    dialect: 'mysql',
	dialectOptions: {
		allowPublicKeyRetrieval: true,
	},
	seederStorage: 'sequelize',
    seederStorageTableName: 'SequelizeData',
	logging: false,
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
	port: process.env.DB_PORT,
    dialect: 'mysql',
	dialectOptions: {
		allowPublicKeyRetrieval: true,
	},
	seederStorage: 'sequelize',
    seederStorageTableName: 'SequelizeData',
	logging: false,
  },
};