// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo(nombre) {
  let elemento = document.querySelector("input");
  if (elemento.value === "" || elemento.value === null) {
    alert("Error, Por favor, inserte un nombre");
  } else {
    amigos.push(elemento.value);
    elemento.value = "";
    console.log(amigos);
    mostrarAmigos(); // Actualizar la lista visual
  }
}

function mostrarAmigos() {
  // Obtener el elemento de la lista
  let lista = document.getElementById("listaAmigos");
  
  // Limpiar la lista existente
  lista.innerHTML = "";
  
  // Iterar sobre el arreglo amigos
  for (let i = 0; i < amigos.length; i++) {
    // Crear un nuevo elemento de lista para cada amigo
    lista.innerHTML += `<li>${amigos[i]}</li>`;
  }
}

function sortearAmigo() {
  // Validar que haya amigos disponibles
  if (amigos.length === 0) {
    alert("Error: No hay amigos en la lista para sortear");
    return;
  }
  
  // Generar un índice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  
  // Obtener el nombre sorteado
  let amigoSorteado = amigos[indiceAleatorio];
  
  // Mostrar el resultado
  let elementoResultado = document.getElementById("resultado");
  elementoResultado.innerHTML = `<li>El amigo secreto sorteado es: ${amigoSorteado}</li>`;
}

