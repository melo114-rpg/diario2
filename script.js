document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const messageSound = document.getElementById('message-sound');
    const glitchSound = document.getElementById('glitch-sound');
    const glitchOverlay = document.getElementById('glitch-overlay');

    // Mapeamento de palavras-chave e respostas
    const responses = {
        'cachorro': {
            message: 'Cachorro... cachorro morde... cachorro mente? Meu irmão não gostava de cachorros...',
            character: 'S'
        },
        'mike': {
            message: 'MIKE NÃO ESTÁ AQUI. ELE ESTÁ COM FOME. ELE SEMPRE ESTÁ COM FOME.',
            character: 'M'
        },
        'morte': {
            message: 'A-h... não digite essa palavra. O diário fica confuso às vezes...',
            character: 'S'
        },
        'ella': {
            message: '... Ella está assistindo. Ela está em todos os lugares, em todas as casas, em todos os multiversos...',
            character: 'E'
        },
        'olá': {
            message: 'Olá. Quem é você? Você gosta de desenhar?',
            character: 'S'
        },
        // Adicione mais palavras-chave e respostas aqui!
    };

    // Função para adicionar uma nova mensagem ao chat com efeito de digitação gradual
    function addMessage(message, type, character, isTypingEffect = false) {
        const messageElement = document.createElement('p');
        messageElement.classList.add('message', type);
        
        const initialsSpan = document.createElement('span');
        initialsSpan.classList.add('initials');
        initialsSpan.textContent = `${character}:`;
        
        messageElement.appendChild(initialsSpan);
        chatBox.appendChild(messageElement);
        
        if (isTypingEffect) {
            let i = 0;
            const textContent = message;
            
            // Simula o efeito de digitação
            const typingInterval = setInterval(() => {
                if (i < textContent.length) {
                    messageElement.innerHTML += textContent.charAt(i);
                    i++;
                    chatBox.scrollTop = chatBox.scrollHeight;
                } else {
                    clearInterval(typingInterval);
                }
            }, 50); // Velocidade da digitação
        } else {
            messageElement.innerHTML += message;
        }

        chatBox.scrollTop = chatBox.scrollHeight;
        messageSound.play(); // Toca o som da mensagem
    }

    // Função para reiniciar o chat após o glitch
    function restartChat() {
        glitchOverlay.classList.add('active');
        glitchSound.play();
        setTimeout(() => {
            // Limpa o chat e adiciona a mensagem inicial
            chatBox.innerHTML = '';
            addMessage('Ella?', 'S');
            
            // Remove o efeito de glitch
            glitchOverlay.classList.remove('active');
        }, 2000); // Glitch dura 2 segundos
    }

    // Função que processa a entrada do jogador
    function processInput() {
        let userText = userInput.value.trim().toLowerCase();
        
        if (userText === '') return;

        // Adiciona a mensagem do jogador e toca o som
        addMessage(userText, 'user-message', 'Você', false);
        messageSound.play();

        // Limpa o campo de entrada
        userInput.value = '';

        // Procura por palavras-chave que causam o glitch
        if (userText.includes('mya') || userText.includes('aym')) {
            setTimeout(restartChat, 500); // 0.5s de delay antes do glitch
            return;
        if (userText.includes('aym') || userText.includes('aym')) {
            setTimeout(restartChat, 500);
            return;
        }

        // Procura por outras palavras-chave
        let foundMatch = false;
        for (const keyword in responses) {
            if (userText.includes(keyword)) {
                foundMatch = true;
                const responseData = responses[keyword];
                
                // Simula um delay de 1 segundo para a resposta da Sophie
                setTimeout(() => {
                    addMessage(responseData.message, 'bot-message', responseData.character, true);
                }, 1000); // 1 segundo de delay
                
                break;
            }
        }

        // Resposta padrão se nenhuma palavra-chave for encontrada
        if (!foundMatch) {
            setTimeout(() => {
                addMessage("Aqui esta escuro demais.. Você pode repetir?", 'bot-message', 'S', true);
            }, 1000);
        }
    }

    // Adiciona um "ouvinte" para a tecla Enter
    userInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            processInput();
        }
    });
});