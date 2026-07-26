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

function MostrarMenu(){ //Função para abrir a barra de menu lateral
    const menuOpen = document.querySelector(".navbar");
    menuOpen.classList.toggle("Aberta");
}
const Title = document.querySelector('.hero-text h1'); // aqui eu pego o titulo e sub titulo
const textoFinal = Title.textContent; // armazeno o conteudo em uma variavel
Title.textContent = ''; // e "limpo" a tag, para começar o efeito de escrevendo

let i = 0; // contagem inicia em 0
function digitar_Title() {
    if (i < textoFinal.length) { // se o numero da contagem for menor que a quantidade d eletras
        Title.textContent += textoFinal[i]; //escreva a primeira letra indo de acordo com a contagem
        i++;
        setTimeout(digitar_Title, 60); // velocidade da digitação (ms por letra)
    }
}
digitar_Title();