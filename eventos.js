let listaEventos = getData("eventos");

function render() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  listaEventos.forEach((ev, i) => {

    lista.innerHTML += `
      <div>
        ${ev.titulo} - ${ev.data}
        <button onclick="remover(${i})">X</button>
      </div>
    `;
  });
}

function remover(i) {
  listaEventos.splice(i, 1);
  saveData("eventos", listaEventos); 
  render();
}

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const data = document.getElementById("data").value;

  listaEventos.push({ titulo, data });
  saveData("eventos", listaEventos); 

  e.target.reset();
  render();
});

render();

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
