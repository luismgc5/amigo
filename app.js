// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigo = [];

function agregarAmigo(){     
let nombreAmigo = document.getElementById("nombreAmigo").ariaValueMax;

// validar la entrada
    if(nombreAmigo ===""){
        alert("Por favor, ingrese un nombre");
        return;

    }
// Actualizar el array de amigo
    amigo.push(nombreAmigo);

// Limpia el cammpo de entrada
    document.getElementById("nombreAmigo").ariaValueMax ="";

//Mostrar lista de amigo actualizada
    console.log(amigo);

//Obtener el elemento
    let listaAmigo = document.getElementById("listaAmigo");
    
//Limpiar la lista 
    listaAmigo.innerHTML ="";

// interar sobre el arreglo
    for(let i = 0; i< amigo.length; i++){

        listaAmigo-innerHTML += `<li>${amigo[i]}</li>`;
    }
}