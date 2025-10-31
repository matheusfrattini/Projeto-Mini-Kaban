const { mssql, sqlConfig } = require('../config/database');

// Busca todos os cartões no banco de dados
async function getAll() {
    try {
        await mssql.connect(sqlConfig);
        const result = await mssql.query`SELECT * FROM Cartoes`;
        return result.recordset;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

// Cria um novo cartão no banco de dados
async function create(titulo) {
    try {
        await mssql.connect(sqlConfig);
        const result = await mssql.query`INSERT INTO Cartoes (Titulo, ID_Coluna) VALUES (${titulo}, 1)`;
        return result;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

// Atualiza a coluna de um cartão específico
async function update(id, idColuna) {
    try {
        await mssql.connect(sqlConfig);
        const result = await mssql.query`UPDATE Cartoes SET ID_Coluna = ${idColuna} WHERE ID = ${id}`;
        return result;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

// Deleta um cartão do banco de dados pelo seu ID
async function deleteById(id) {
    try {
        await mssql.connect(sqlConfig);
        const result = await mssql.query`DELETE FROM Cartoes WHERE ID = ${id}`;
        return result;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

module.exports = { getAll, create, update, deleteById };