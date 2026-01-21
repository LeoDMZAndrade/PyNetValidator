// Faz a logo cair devagar
let y = 100;
const logo = document.getElementById('logo');

function fall() {
    y += 1.5;                 // velocidade da queda
    logo.style.transform = `translateY(${y}px)`;

    // Quando sair da tela, volta ao topo
    if (y > window.innerHeight) {
        y = -100;
    }
    requestAnimationFrame(fall);
}

fall();
