let numeroUsuario;
let victorias = 0;
let derrotas = 0;

function generar() {
    return Math.floor(Math.random() * 50);
}

function disparadorUsuario () {
    numeroUsuario = generar();
    document.getElementById("marcadoUsuario").innerHTML = numeroUsuario;
}

function disparadorPc () {
    let numeroPc = generar();
    document.getElementById("marcadoPc").innerHTML = numeroPc;

    if (numeroUsuario > numeroPc) {
        victorias++;
        document.getElementById("mensaje").innerHTML = "¡Ganaste! 🎉<br><small>¡Excelente, sigue jugando!</small>";
    } else if (numeroUsuario < numeroPc) {
        derrotas++;
        document.getElementById("mensaje").innerHTML = "Perdiste. 😢<br><small>No te desanimes, intenta de nuevo.</small>";

    } else if (numeroUsuario === numeroPc)  {
        document.getElementById("mensaje").innerHTML = "Empate. 🤝<br><small>¡Buen empate!</small>";
    }
    document.getElementById("contadores").innerHTML = `Victorias: ${victorias} | Derrotas: ${derrotas}`;
}