require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DATABASE_URI,
    //process.env.DB_NAME, 
    //process.env.DB_USER, 
    //process.env.DB_PASSWORD, 
    {
        //host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false,
        //pool: {
        //    max: 5,
        //    min: 0,
        //    acquire: 30000,
        //    idle: 10000
        //}
    }
);

// Función asíncrona para probar la conexión
async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('Conexión a la base de datos establecida exitosamente.');
    } catch (error) {
        console.error('No se pudo conectar a la base de datos:', error);
    }
}

testConnection();

module.exports = { sequelize };