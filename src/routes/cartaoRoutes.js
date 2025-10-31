const express = require('express');
const router = express.Router();
const cartaoController = require('../controllers/cartaoController');

// Rota para buscar todos os cartões (Ex: GET http://localhost:3000/api/cartoes)
router.get('/cartoes', cartaoController.listarCartoes);

// Rota para criar um novo cartão (Ex: POST http://localhost:3000/api/cartoes)
router.post('/cartoes', cartaoController.criarCartao);

// Rota para atualizar (mover) um cartão (Ex: PUT http://localhost:3000/api/cartoes/5)
router.put('/cartoes/:id', cartaoController.atualizarCartao);

// Rota para deletar um cartão (Ex: DELETE http://localhost:3000/api/cartoes/5)
router.delete('/cartoes/:id', cartaoController.deletarCartao);

module.exports = router;