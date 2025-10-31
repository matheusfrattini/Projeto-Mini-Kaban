const cartaoModel = require('../models/cartaoModel');

// Processa a requisição para listar todos os cartões
const listarCartoes = async (req, res) => {
    try {
        const cartoes = await cartaoModel.getAll();
        res.status(200).json(cartoes);
    } catch (error) {
        res.status(500).json({ message: 'Erro no servidor' });
    }
};

// Processa a requisição para criar um novo cartão
const criarCartao = async (req, res) => {
    try {
        const { titulo } = req.body;
        await cartaoModel.create(titulo);
        res.status(201).json({ message: 'Cartão criado com sucesso!' });
    } catch (error) {
        res.status(500).json({ message: 'Erro no servidor' });
    }
};

// Processa a requisição para atualizar (mover) um cartão
const atualizarCartao = async (req, res) => {
    try {
        const { id } = req.params;
        const { idColuna } = req.body;
        await cartaoModel.update(id, idColuna);
        res.status(200).json({ message: 'Cartão atualizado com sucesso!' });
    } catch (error) {
        res.status(500).json({ message: 'Erro no servidor' });
    }
};

// Processa a requisição para deletar um cartão
const deletarCartao = async (req, res) => {
    try {
        const { id } = req.params;
        await cartaoModel.deleteById(id);
        res.status(200).json({ message: 'Cartão deletado com sucesso!' });
    } catch (error) {
        res.status(500).json({ message: 'Erro no servidor' });
    }
};

module.exports = { listarCartoes, criarCartao, atualizarCartao, deletarCartao };