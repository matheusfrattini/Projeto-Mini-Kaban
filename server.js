// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cartaoRoutes = require('./src/routes/cartaoRoutes');
const path = require('path');

const app = express();
const PORT = 3000;

// Middlewares: Funções que preparam o servidor para receber requisições
app.use(cors()); // Permite que o frontend acesse a API
app.use(express.json()); // Habilita o servidor a entender o formato JSON
app.use(express.static(path.join(__dirname, 'src/views'))); // Permite servir os arquivos estáticos (HTML, JS do frontend)

// Direciona todas as requisições que começam com /api para o arquivo de rotas
app.use('/api', cartaoRoutes);

// Inicia o servidor e o faz "ouvir" por requisições na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});