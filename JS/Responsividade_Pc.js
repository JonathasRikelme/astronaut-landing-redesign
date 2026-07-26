const background_image = document.querySelector('.hero-background img');
const background_video = document.querySelector('#hero-video source');
const background_video_element = document.getElementById('hero-video');

function trocarBackground() {
    if (window.innerWidth > 1200) {
        background_image.src = 'Assets/Images/Product-Pc.png';
        background_video.src = 'Assets/Videos/Background-animado.mp4'
    } else {
        background_image.src = 'Assets/Images/Product-mobile.png'; // volta pro mobile se encolher
        background_video.src = 'Assets/Videos/Background-animado-mobile.mp4'
    }
    background_video_element.load();
}
// Roda uma vez assim que a página carrega
trocarBackground();
// Roda de novo toda vez que o usuário redimensionar a janela
window.addEventListener('resize', trocarBackground);