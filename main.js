const form = document.querySelector('form')
const nomeContato = document.querySelector('#nome-contato')
const telefoneContato = document.querySelector('#telefone-contato')
let contatosExistentes = []
let linhas = ''
let botaoExcluir = document.querySelectorAll('.btn-excluir')
const telefoneRegex = /^(\(?[1-9]{2}\)?\s?)?(9\d{4}|\d{4})-?\d{4}$/;

form.addEventListener('submit', function(e) {
    e.preventDefault()

    const mensagemErro = document.querySelector('.erro-mensagem');

    const telefone = telefoneContato.value.trim();

    if (telefoneRegex.test(telefone)) {
        mensagemErro.style.display = 'none'
        telefoneContato.classList.remove('erro-input')


        removeMensagemInical()
        adicionarContato()
        atualizaLista()
        atualizaContator()

        nomeContato.value = ''
        telefoneContato.value = ''
    } else {
        mensagemErro.style.display = 'block'
        telefoneContato.classList.add('erro-input')
    }
})

function adicionarContato() {
    contatosExistentes.push({
        nome: nomeContato.value,
        telefone: telefoneContato.value
    })
}

function atualizaLista() {
    const tbody = document.querySelector('table tbody')

    tbody.innerHTML = ""

    for (let i = 0; i < contatosExistentes.length; i++) {
        let novaLinha = document.createElement('tr')

        let colunaNome = document.createElement('td')
        let colunaTelefone = document.createElement('td')
        let colunaBotoes = document.createElement('td')

        colunaNome.textContent = contatosExistentes[i].nome
        colunaTelefone.textContent = contatosExistentes[i].telefone

        let botaoEditar = document.createElement('img')
        botaoEditar.src = './images/logo-editar.png'
        botaoEditar.alt = 'Logo de editar'
        botaoEditar.className = 'btn-editar'
        
        let botaoExcluir = document.createElement('img')
        botaoExcluir.src = './images/logo-remover.png'
        botaoExcluir.alt = 'Logo de remover'
        botaoExcluir.className = 'btn-excluir'

        colunaBotoes.appendChild(botaoEditar)
        colunaBotoes.appendChild(botaoExcluir)

        novaLinha.appendChild(colunaNome)
        novaLinha.appendChild(colunaTelefone)
        novaLinha.appendChild(colunaBotoes)
        
        tbody.appendChild(novaLinha)

        botaoEditar.addEventListener('click', function() {
            nomeContato.value = contatosExistentes[i].nome
            telefoneContato.value = contatosExistentes[i].telefone
            removeContato(i)
        })

        botaoExcluir.addEventListener('click', function() {
            removeContato(i)
        })
    }
}

function removeMensagemInical() {
    let mensagem = document.querySelector('#mensagem-inicial')
    if (mensagem) {
        mensagem.style.display = 'none'
    }
}

function atualizaContator() {
    document.querySelector('.rodape-contatos span').innerHTML = contatosExistentes.length
}

function removeContato(i) {
    contatosExistentes.splice(i, 1)
    atualizaLista()                
    atualizaContator()     
}
