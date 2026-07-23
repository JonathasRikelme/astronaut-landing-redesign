const poster = document.getElementById('hero-poster');
const video = document.getElementById('hero-video');

// Deixa o vídeo pronto para tocar, mas ainda invisível (embaixo da imagem)
video.style.opacity = '0';
video.style.transition = 'opacity 0.6s ease';

// Tenta iniciar o play assim que possível (mudo é obrigatório para autoplay em mobile)
function tentarTocar() {
    video.play().catch(() => {
        // Alguns navegadores exigem interação do usuário; nesse caso,
        // a imagem estática permanece até o primeiro toque na tela.
        document.addEventListener('touchstart', () => video.play(), { once: true });
    });
}

// "canplaythrough" = o vídeo já tem buffer suficiente para tocar sem travar
video.addEventListener('canplaythrough', () => {
    tentarTocar();
});

// Só troca a visibilidade quando o vídeo já está de fato tocando (sem travar)
video.addEventListener('playing', () => {
    video.style.opacity = '1';
    poster.style.transition = 'opacity 0.6s ease';
    poster.style.opacity = '0';

    // Remove a imagem do DOM depois da transição, pra economizar memória
    setTimeout(() => {
        poster.style.display = 'none';
    }, 600);
});

tentarTocar();