const frasesCR7 = [
    '"Eu não preciso mostrar nada para ninguém. Não há nada para provar."',
    '"Seu amor me faz forte, seu ódio me faz imparável."',
    '"Eu vivo um sonho do qual nunca quero acordar."',
    '"Talento sem trabalho duro não é nada."',
    '"Eu não sigo os recordes, os recordes me seguem. SIUUU!"'
];

const btnMotivar = document.getElementById('btn-motivar');
const campoFrase = document.getElementById('frase-motivacional');
const formNews = document.getElementById('form-news');

btnMotivar.addEventListener('click', () => {
    const indiceAleatorio = Math.floor(Math.random() * frasesCR7.length);
    campoFrase.textContent = frasesCR7[indiceAleatorio];
    campoFrase.classList.remove('hidden');
});

formNews.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('email-input').value;
    alert(`Recebemos o e-mail: ${email}. Agora você faz parte do fã clube oficial! SIUUU!`);
    formNews.reset();
});