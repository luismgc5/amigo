let amigos = [];
let listaAmigos = document.getElementById('listaAmigos');
let resultado = document.getElementById('resultado');
let resultadosSorteo = [];
let indiceResultado = 0; 

function agregarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let amigo = amigoInput.value.trim();

    if (amigo === '') {
        alert('Por favor, ingresa un nombre para añadir a la lista.');
        return;
    }

    if (amigos.includes(amigo)) {
        alert('Este nombre ya ha sido agregado.');
        amigoInput.value = '';
        return;
    }
    
    amigos.push(amigo);
    amigoInput.value = '';
    actualizarListaAmigos();
}

function actualizarListaAmigos() {
    listaAmigos.innerHTML = '';
    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}
function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Necesitas al menos 2 personas para poder sortear un amigo secreto.');
        return;
    }


    if (resultadosSorteo.length === 0) {
        let sorteo = shuffle(amigos.slice());
        for (let i = 0; i < amigos.length; i++) {
            resultadosSorteo.push(`${amigos[i]} --> ${sorteo[i]}`);
        }
        
        const botonSortear = document.querySelector('.button-draw');
        botonSortear.textContent = 'Ver siguiente resultado';
    }


    if (indiceResultado < resultadosSorteo.length) {
        resultado.innerHTML = resultadosSorteo[indiceResultado];
        indiceResultado++;
    } else {
        alert('Ya se han mostrado todos los resultados del sorteo.');
        const botonSortear = document.querySelector('.button-draw');
        botonSortear.textContent = 'Reiniciar sorteo';
        botonSortear.style.backgroundColor = 'red';
        botonSortear.setAttribute('onclick', 'reiniciarSorteo()');
    }
}

function reiniciarSorteo() {
    amigos = [];
    listaAmigos.innerHTML = '';
    resultado.innerHTML = '';

    const botonSortear = document.querySelector('.button-draw');
    botonSortear.textContent = 'Sortear amigo';
    botonSortear.setAttribute('onclick', 'sortearAmigo()');
    botonSortear.style.backgroundColor = '';
}

function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}
