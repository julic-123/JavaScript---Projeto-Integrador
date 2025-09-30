// LISTAR PRODUTOS (lista.html)
function carregarProdutos() {
    const tabela = document.getElementById("tableProdutos");
    if (!tabela) return; // se não estiver na lista.html, não faz nada

    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    tabela.innerHTML = "";

    produtos.forEach((p) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${p.nome}</td>
            <td>R$ ${p.preco.toFixed(2)}</td>
            <td>${p.categoria}</td>
            <td>${p.origem}</td>
            <td>${p.lote}</td>
            <td>${p.validade}</td>
            <td>
                <button onclick="editarProduto(${p.id})">Editar</button>
                <button onclick="excluirProduto(${p.id})">Excluir</button>
            </td>
        `;
        tabela.appendChild(row);
    });
}

function excluirProduto(id) {
    let produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    produtos = produtos.filter(p => p.id !== id);
    localStorage.setItem("produtos", JSON.stringify(produtos));
    carregarProdutos();
}

function editarProduto(id) {
    localStorage.setItem("produtoEditando", id);
    window.location.href = "editar.html";
}

carregarProdutos();
