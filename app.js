// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo(nombre) {
  let elemento = document.querySelector("input");
  if (elemento.value === "" || elemento.value === null) {
    alert("Error, Por favor, inserte un nombre");
  } else {
    amigos.push(elemento.value);
    elemento.value = "";
  }
}

console.log(amigos);
