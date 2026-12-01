let errores = 0;

const palabras = [

"TE AMO DE AQUI A LA LUNA A PASITOS DE TORTUGA"

];

let palabraSecreta =
    palabras[Math.floor(Math.random() * palabras.length)];

const teclado =
document.getElementById("teclado");

const letras =
"ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

let progreso = [];

for (let i = 0; i < palabraSecreta.length; i++) {

    if (palabraSecreta[i] === " ") {

        progreso.push("    ");

    } else {

        progreso.push("_");
    }
}

document.getElementById("palabra")
.innerText = progreso.join("");

for (let letra of letras) {

    const boton =
    document.createElement("button");

    boton.innerText = letra;

    boton.onclick = function () {

        boton.disabled = true;

        let encontrada = false;

        for (let i = 0; i < palabraSecreta.length; i++) {

            if (palabraSecreta[i] === letra) {

                progreso[i] = letra;

                encontrada = true;
            }
        }

        document.getElementById("palabra")
        .innerText = progreso.join("");

        if (!encontrada) {

            errores++;

            document.getElementById("ahorcado")
            .src = `imagenes/${errores}.png`;

            if (errores >= 12) {

                document.getElementById("mensaje")
                .innerText =
                `💀 Has perdido. La palabra era: ${palabraSecreta}`;

                progreso =
                palabraSecreta.split("");

                document.getElementById("palabra")
                .innerText =
                progreso.join("");

                desactivarTeclado();

                document.getElementById("reintentar")
                .style.display = "inline-block";
            }
        }

    if (!progreso.includes("_") && errores < 12) { 
            document.getElementById("mensaje")
            .innerText =
            "🎉 ¡Lo has conseguido!";

            desactivarTeclado();

            document.getElementById("siguiente")
            .style.display = "inline-block";
        }
    };

    teclado.appendChild(boton);
}

document.getElementById("siguiente")
.onclick = function () {

    location.reload();
};

document.getElementById("reintentar")
.onclick = function () {

    location.reload();
};

function desactivarTeclado() {

    const botones =
    document.querySelectorAll("#teclado button");

    botones.forEach(boton => {

        boton.disabled = true;
    });
}

document.addEventListener("keydown", function(event) {

    let tecla = event.key.toUpperCase();

    let botones =
    document.querySelectorAll("#teclado button");

    botones.forEach(boton => {

        if(
            boton.innerText === tecla &&
            !boton.disabled
        ){
            boton.click();
        }

    });

});
