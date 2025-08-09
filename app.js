let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector(elemento); 
    elementoHTML.innerHTML = texto;
}   //manipulamos el archivo HTML con JS utlizando el DOM, en este caso con document.querySelector


function verificarIntento () {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); //convertir string a número entero para poder comparar a traves del === el valorUsuario con el numeroSecreto.
    
   if (numeroDeUsuario === numeroSecreto) {
       asignarTextoElemento("p", `Acertaste en ${intentos} ${(intentos === 1 ? "vez" : "veces")} `)
       document.getElementById("reiniciar").removeAttribute("disabled"); //removemos el atributo disabled del botón reiniciar para que el usuario pueda jugar nuevamente.
   } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor");
        } else {
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
   }
    return; //es importante colocar "return" para abetener el resultado de la función.
}

function limpiarCaja() {
    document.querySelector("#valorUsuario").value = ""; //limpiamos el input para que el usuario pueda ingresar un nuevo número.
}

function generarNumeroSecreto () {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles");
    } else {
        //Si el número ya fue sorteado, generar otro número
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }    
}

function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto!");
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalos de números
    //Generar un nuevo número secreto/aleatorio
    //Reiniciar el número de intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true"); //deshabilitamos el botón reiniciar para que el usuario no pueda jugar nuevamente hasta que se reinicie el juego.
}

condicionesIniciales();








