//carrossel lojas
let contagemSlide = 1; // sempre representa o slide REAL atual (1 a 4)

const slider_lojas = document.getElementById("slider_lojas");

document.getElementById("slide_lojas1").checked = true;

let intervaloSlides = setInterval(proximoSlide_lojas, 5000);

function irParaClone_lojas(idClone, novocontagemSlideReal, idSlideReal) {
    document.getElementById(idClone).checked = true;

    setTimeout(() => {
        slider_lojas.classList.add("no-transition_lojas");
        contagemSlide = novocontagemSlideReal;
        document.getElementById(idSlideReal).checked = true;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                slider_lojas.classList.remove("no-transition_lojas");
            });
        });
    }, 500); // mesmo tempo do transition no CSS
}

function proximoSlide_lojas() {
    if (contagemSlide === 4) {
        irParaClone_lojas("slide_lojas5", 1, "slide_lojas1"); // vai até o clone do 1º, depois "teleporta" pro slide1_lojas real
        return;
    }
    contagemSlide++;
    document.getElementById("slide_lojas" + contagemSlide).checked = true;
}

function slideAnterior_lojas() {
    if (contagemSlide === 1) {
        irParaClone_lojas("slide_lojas0", 4, "slide_lojas4"); // vai até o clone do 4º, depois "teleporta" pro slide4 real
        return;
    }
    contagemSlide--;
    document.getElementById("slide_lojas" + contagemSlide).checked = true;
}

function reiniciarIntervaloSlides_lojas() {
    clearInterval(intervaloSlides);
    intervaloSlides = setInterval(proximoSlide_lojas, 3000);
}

let startX_lojas = 0;
let endX_lojas = 0;

slider_lojas.addEventListener("touchstart", (e) => {
    startX_lojas = e.touches[0].clientX;
});

slider_lojas.addEventListener("touchend", (e) => {
    endX_lojas = e.changedTouches[0].clientX;

    if (startX_lojas - endX_lojas > 50) {
        proximoSlide_lojas();
        reiniciarIntervaloSlides_lojas();
    } else if (endX_lojas - startX_lojas > 50) {
        slideAnterior_lojas();
        reiniciarIntervaloSlides_lojas();
    }
});