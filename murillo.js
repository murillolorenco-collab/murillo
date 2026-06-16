// Evento inicial do botão começar
document.getElementById('btn-start').addEventListener('click', () => {
    rolarPara('step-1');
});

// Função universal que recebe o ID de qualquer tela e rola até ela
function rolarPara(idDoElemento) {
    const alvo = document.getElementById(idDoElemento);
    if (alvo) {
        alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}