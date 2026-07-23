//carrossel parceiros
let contador = 1; // sempre representa o slide REAL atual (1 a 4)

const slider = document.getElementById("slider");

document.getElementById("slide1").checked = true;

let intervalo = setInterval(proximoSlide, 5000);

function irParaClone(idClone, novoContadorReal, idSlideReal) {
    document.getElementById(idClone).checked = true;

    setTimeout(() => {
        slider.classList.add("no-transition");
        contador = novoContadorReal;
        document.getElementById(idSlideReal).checked = true;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                slider.classList.remove("no-transition");
            });
        });
    }, 500); // mesmo tempo do transition no CSS
}

function proximoSlide() {
    if (contador === 4) {
        irParaClone("slide5", 1, "slide1"); // vai até o clone do 1º, depois "teleporta" pro slide1 real
        return;
    }
    contador++;
    document.getElementById("slide" + contador).checked = true;
}

function slideAnterior() {
    if (contador === 1) {
        irParaClone("slide0", 4, "slide4"); // vai até o clone do 4º, depois "teleporta" pro slide4 real
        return;
    }
    contador--;
    document.getElementById("slide" + contador).checked = true;
}

function reiniciarIntervalo() {
    clearInterval(intervalo);
    intervalo = setInterval(proximoSlide, 3000);
}

let startX = 0;
let endX = 0;

slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
        proximoSlide();
        reiniciarIntervalo();
    } else if (endX - startX > 50) {
        slideAnterior();
        reiniciarIntervalo();
    }
});