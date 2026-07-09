// Array com frases reais e inspiradoras do CR7
const frasesCR7 = [
    '"Eu não preciso mostrar nada para ninguém. Não há nada para provar."',
    '"Seu amor me faz forte, seu ódio me faz imparável."',
    '"Eu vivo um sonho do qual nunca quero acordar."',
    '"Talento sem trabalho duro não é nada."',
    '"Eu não sigo os recordes, os recordes me seguem. SIUUU!"'
];

// Seleção de elementos do DOM
const btnMotivar = document.getElementById('btn-motivar');
const campoFrase = document.getElementById('frase-motivacional');
const formNews = document.getElementById('form-news');

// Evento para gerar frase aleatória
btnMotivar.addEventListener('click', () => {
    // Sorteia um índice do array
    const indiceAleatorio = Math.floor(Math.random() * frasesCR7.length);
    
    // Atualiza o texto e exibe o elemento
    campoFrase.textContent = frasesCR7[indiceAleatorio];
    campoFrase.classList.remove('hidden');
});

// Evento do Formulário de Fã Clube
formNews.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede a página de recarregar
    
    const email = document.getElementById('email-input').value;
    
    // Simulação de cadastro com feedback para o usuário
    alert(`Recebemos o e-mail: ${email}. Agora você faz parte do fã clube oficial! SIUUU!`);
    
    // Limpa o campo após o envio
    formNews.reset();
});