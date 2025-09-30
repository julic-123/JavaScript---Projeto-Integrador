const tabela = document.getElementById("tabelaUsuarios");

function carregarUsuarios() {
    let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    tabela.innerHTML = "";

    usuarios.forEach ((u, index) => {
        tabela.innerHTML += `
        <tr> 
            <td>${u.nome}</td>    
            <td>${u.email}</td>
            <td>        
                <button onclick="editarUsuario(${index})">Editar</button>
                <button onclick="excluirUsuario(${index})">Excluir</button>

            </td>   
        </tr>
        `
    });
}

