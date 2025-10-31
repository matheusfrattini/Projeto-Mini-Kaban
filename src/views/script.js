const API_URL = 'http://localhost:3000/api';

// Busca os cartões da API e os exibe na tela
async function carregarCartoes() {
    const response = await fetch(`${API_URL}/cartoes`);
    const cartoes = await response.json();

    document.getElementById('coluna-1').innerHTML = '<h2>A Fazer</h2>';
    document.getElementById('coluna-2').innerHTML = '<h2>Em Andamento</h2>';
    document.getElementById('coluna-3').innerHTML = '<h2>Feito</h2>';

    cartoes.forEach(cartao => {
        const cartaoElement = document.createElement('div');
        cartaoElement.style.border = '1px solid gray';
        cartaoElement.style.padding = '5px';
        cartaoElement.style.margin = '5px 0';
        cartaoElement.innerHTML = `
            <p>${cartao.Titulo}</p>
            <select onchange="moverCartao(${cartao.ID}, this.value)">
                <option value="1" ${cartao.ID_Coluna == 1 ? 'selected' : ''}>A Fazer</option>
                <option value="2" ${cartao.ID_Coluna == 2 ? 'selected' : ''}>Em Andamento</option>
                <option value="3" ${cartao.ID_Coluna == 3 ? 'selected' : ''}>Feito</option>
            </select>
            <button onclick="deletarCartao(${cartao.ID})">X</button>
        `;
        document.getElementById(`coluna-${cartao.ID_Coluna}`).appendChild(cartaoElement);
    });
}

// Envia um novo cartão para a API
async function criarCartao() {
    const tituloInput = document.getElementById('novo-cartao-titulo');
    const titulo = tituloInput.value;

    if (!titulo) {
        alert('Por favor, digite um título para a tarefa.');
        return;
    }

    await fetch(`${API_URL}/cartoes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: titulo }),
    });

    tituloInput.value = '';
    carregarCartoes();
}

// Envia uma requisição para mover um cartão para outra coluna
async function moverCartao(cartaoId, novaColunaId) {
    await fetch(`${API_URL}/cartoes/${cartaoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idColuna: novaColunaId }),
    });
    carregarCartoes();
}

// Envia uma requisição para deletar um cartão
async function deletarCartao(cartaoId) {
    if (confirm('Tem certeza que deseja deletar este cartão?')) {
        await fetch(`${API_URL}/cartoes/${cartaoId}`, {
            method: 'DELETE',
        });
        carregarCartoes();
    }
}

// Carrega os cartões assim que a página é aberta
window.onload = carregarCartoes;