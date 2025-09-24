document.addEventListener('DOMContentLoaded', () => {

    // array com o nome da pergunta e a resposta certa
    const perguntas = [
        { nome: 'q1', resposta: 'b' },
        { nome: 'q2', resposta: 'c' },
        { nome: 'q3', resposta: 'a' }
    ];

    // índice da pergunta atual
    let indicePergunta = 0
    // indica se a pergunta atual já foi acertada
    let respostaCorreta = false
    // usado pra controlar o tempo da mensagem de aviso
    let tempoAviso

    const botao = document.getElementById('submitBtn')
    const perguntasElementos = document.querySelectorAll('.question')
    const mensagemFinal = document.getElementById('finalMessage')

    // ao clicar no botão decide se verifica ou passa para a próxima pergunta
    botao.addEventListener('click', () => {
        if (respostaCorreta) irParaProximaPergunta()
        else verificarRespostaAtual()
    })

    function verificarRespostaAtual() {
        const dadosPergunta = perguntas[indicePergunta]
        const perguntaAtual = document.getElementById(`question${indicePergunta + 1}`)
        const alternativaSelecionada = document.querySelector(`input[name="${dadosPergunta.nome}"]:checked`)
        const mensagem = perguntaAtual.querySelector('.feedback')

        // limpa avisos anteriores
        clearTimeout(tempoAviso)
        mensagem.classList.remove('correct', 'incorrect', 'warning')
        mensagem.style.display = 'none'

        if (!alternativaSelecionada) {
            // mostra aviso se nada estiver selecionado
            mensagem.textContent = "por favor, selecione uma resposta"
            mensagem.classList.add('warning')
            mensagem.style.display = 'block'
            tempoAviso = setTimeout(() => {
                mensagem.style.display = 'none'
                mensagem.classList.remove('warning')
            }, 2000)
            return
        }

        if (alternativaSelecionada.value === dadosPergunta.resposta) {
            mensagem.textContent = "✅ resposta correta"
            mensagem.classList.add('correct')
            mensagem.style.display = 'block'

            const informacaoExtra = perguntaAtual.querySelector('.extra-info')
            informacaoExtra.classList.add('visible')

            const botoesRadio = perguntaAtual.querySelectorAll('input[type="radio"]')
            for (let i = 0; i < botoesRadio.length; i++) botoesRadio[i].disabled = true

            respostaCorreta = true
            if (indicePergunta < perguntas.length - 1) {
                botao.textContent = 'próxima pergunta'
                botao.classList.add('continue')
            } else {
                botao.textContent = 'finalizar quiz'
                botao.classList.add('continue')
            }
        } else {
            // mostra mensagem de erro se a resposta estiver errada
            mensagem.textContent = "❌ resposta errada tente novamente"
            mensagem.classList.add('incorrect')
            mensagem.style.display = 'block'
        }
    }

    function irParaProximaPergunta() {
        const perguntaAtual = document.getElementById(`question${indicePergunta + 1}`)
        perguntaAtual.style.display = 'none'

        indicePergunta++

        if (indicePergunta < perguntas.length) {
            const proximaPergunta = document.getElementById(`question${indicePergunta + 1}`)
            proximaPergunta.style.display = 'block'

            respostaCorreta = false
            botao.textContent = 'verificar resposta'
            botao.classList.remove('continue')
        } else {
            // se não houver mais perguntas mostra a mensagem final
            botao.style.display = 'none'
            mensagemFinal.style.display = 'block'
        }
    }
})
