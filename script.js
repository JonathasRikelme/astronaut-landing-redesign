function mostrar_solucao(x) { // função para aparecer a "solução" das duvidas
    const solucao = document.getElementById("solucao" + x);
    const btn_solucao = document.getElementById("solucaoON" + x);

    solucao.classList.toggle("ativa");

    if (solucao.classList.contains("ativa")) {
        btn_solucao.innerHTML = `<i class="ti ti-chevron-up"></i>`;
    } else {
        btn_solucao.innerHTML = `<i class="ti ti-chevron-down"></i>`;
    }
}

function MostrarMenu(){
    const menuOpen = document.querySelector(".navbar");
    menuOpen.classList.toggle("Aberta");
}