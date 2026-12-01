let objetos = [
    { nome: "Garrafa azul", local: "Laboratório 2", categoria: "Acessórios", data: "2026-11-25", descricao: "Tem um adesivo na tampa." },
    { nome: "Estojo preto", local: "Biblioteca", categoria: "Material escolar", data: "2026-11-26", descricao: "Fecho vermelho." }
];

function cadastrarObjeto() {
    // 1 - PEGAR OS VALORES DOS INPUTS
    var nome = document.getElementById("nome").value;
    var local = document.getElementById("local").value;
    var categoria = document.getElementById("categoria").value;
    var data = document.getElementById("data").value;
    var descricao = document.getElementById("descricao").value;

    if (!nome || !local || !categoria || !data) {
        alert("OOO CABEÇÃO PREENCHE ALGUMA COISA AÍ!!!")
        return;
    }

    // 2 - CRIAR UM NOVO OBJETO COM OS VALORES CAPTURADOS
    var novoObjeto = {
        nome: nome,
        local: local,
        categoria: categoria,
        data: data,
        descricao: descricao
    }

    // 3 - JOGO O NOVO OBJETO PARA LISTA
    objetos.push(novoObjeto);

    // 4 - ATUALIZAR A TELA
    mostrarObjetos();

    // 5 - LIMPA OS INPUTS
    document.getElementById("nome").value = "";
    document.getElementById("local").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("data").value = "";
    document.getElementById("descricao").value = "";
}

function atualizar(nome) {
    var i = objetos.findIndex(item => item.nome === nome);

    document.getElementById("nome").value = objetos[i].nome
    document.getElementById("local").value = objetos[i].local
    document.getElementById("descricao").value = objetos[i].descricao
    document.getElementById("categoria").value = objetos[i].categoria
    document.getElementById("data").value = objetos[i].data;
    document.getElementById("btn-cadastrar").innerText = "Salvar";



}

function mostrarObjetos() {
    const listaObjetosHtml = document.getElementById("lista-objetos");

    listaObjetosHtml.innerHTML = "";
    for (var objeto of objetos.reverse()) {
        const dataFormatada = objeto.data.split("-").reverse().join("/");

        listaObjetosHtml.innerHTML += `
            <li>
                <span class="categoria">${objeto.categoria}</span>
                <h3>${objeto.nome}</h3>
                <p class="detalhes">${objeto.local} - ${dataFormatada}</p>
                <p>${objeto.descricao}</p>
                <button type="button" onclick="deletar('${objeto.nome}')">Deletar</button>
                <button type="button" onclick="atualizar('${objeto.nome}')">Atualizar</button>
            </li>
        `;
    }
}

function deletar(nome) {
    var querDeletar = confirm("DESEJA MESMO APAGAR O OBJETO " + nome);
    if (querDeletar === false) {
        return;
    }

    objetos = objetos.filter((item) => item.nome !== nome);
    mostrarObjetos();
}


mostrarObjetos();
