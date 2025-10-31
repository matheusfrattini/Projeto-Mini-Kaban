const mssql = require('mssql');

const sqlConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false, // Usar false para desenvolvimento local
        trustServerCertificate: true // Necessário para desenvolvimento local
    }
};

module.exports = {
    mssql,
    sqlConfig
};