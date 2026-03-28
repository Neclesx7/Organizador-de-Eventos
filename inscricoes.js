function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


let listaInscricoes = getData("inscricoes");
let usuariosCadastrados = getData("usuarios"); 
let listaEventosCadastrados = getData("eventos");

function atualizarDatalists() {
    const dlUsuarios = document.getElementById("lista-usuarios");
    const dlEventos = document.getElementById("lista-eventos");

    dlUsuarios.innerHTML = usuariosCadastrados
        .map(u => `<option value="${u.nome}">`)
        .join("");
    
    dlEventos.innerHTML = listaEventosCadastrados
        .map(e => `<option value="${e.titulo}">`)
        .join("");
}


function render() {
    const listaDiv = document.getElementById("lista");
    listaDiv.innerHTML = "";

    listaInscricoes.forEach((inscricao, i) => {
        listaDiv.innerHTML += `
            <div class="item">
                <strong>${inscricao.usuario}</strong> confirmou presença em: <strong>${inscricao.evento}</strong>
                <button onclick="remover(${i})">X</button>
            </div>
        `;
    });
}

window.remover = function(i) {
    listaInscricoes.splice(i, 1);
    saveData("inscricoes", listaInscricoes);
    render();
}


document.getElementById("form").addEventListener("submit", e => {
    e.preventDefault();

    const usuarioVal = document.getElementById("usuario").value;
    const eventoVal = document.getElementById("evento").value;


    listaInscricoes.push({ usuario: usuarioVal, evento: eventoVal });
    saveData("inscricoes", listaInscricoes);

    e.target.reset();
    render();
});


render();
atualizarDatalists();