// Benjor · interações da página (JavaScript puro, sem bibliotecas)
// 1 menu do celular · 2 detalhe da peça · 3 sacola · 4 newsletter com validação

const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })

const anunciar = (texto) => {
  // Região aria-live: leitores de tela falam a mensagem sem mover o foco
  const regiao = document.querySelector('[data-anuncio]')
  regiao.textContent = ''
  requestAnimationFrame(() => { regiao.textContent = texto })
}

/* 1 · Menu do celular */
const botaoMenu = document.querySelector('.topo__menu-botao')
const menu = document.querySelector('#menu-principal')

const fecharMenu = () => {
  botaoMenu.setAttribute('aria-expanded', 'false')
  botaoMenu.querySelector('.visualmente-oculto').textContent = 'Abrir menu'
  menu.classList.remove('esta-aberto')
}

botaoMenu.addEventListener('click', () => {
  const aberto = botaoMenu.getAttribute('aria-expanded') === 'true'
  if (aberto) return fecharMenu()
  botaoMenu.setAttribute('aria-expanded', 'true')
  botaoMenu.querySelector('.visualmente-oculto').textContent = 'Fechar menu'
  menu.classList.add('esta-aberto')
})

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) fecharMenu()
})

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menu.classList.contains('esta-aberto')) {
    fecharMenu()
    botaoMenu.focus()
  }
})

/* 2 · Detalhe da peça */
const modalPeca = document.querySelector('[data-modal-peca]')
let pecaAtual = null

document.querySelectorAll('[data-ver-peca]').forEach((botao) => {
  botao.addEventListener('click', () => {
    const cartao = botao.closest('[data-produto]')
    const foto = cartao.querySelector('img')
    pecaAtual = {
      id: cartao.dataset.produto,
      nome: cartao.dataset.nome,
      preco: Number(cartao.dataset.preco),
    }

    modalPeca.querySelector('[data-peca-nome]').textContent = pecaAtual.nome
    modalPeca.querySelector('[data-peca-detalhe]').textContent = cartao.dataset.detalhe
    modalPeca.querySelector('[data-peca-preco]').textContent = formatarPreco(pecaAtual.preco)
    const fotoModal = modalPeca.querySelector('[data-peca-foto]')
    fotoModal.src = foto.currentSrc || foto.src
    fotoModal.alt = foto.alt

    modalPeca.showModal()
  })
})

/* 3 · Sacola (guardada no localStorage para sobreviver ao recarregar) */
const CHAVE = 'benjor-sacola'
const modalSacola = document.querySelector('[data-modal-sacola]')

const lerSacola = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? []
  } catch {
    return []
  }
}

let sacola = lerSacola()

const desenharSacola = () => {
  const quantidade = sacola.reduce((soma, item) => soma + item.quantidade, 0)
  const total = sacola.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  document.querySelectorAll('[data-contador-sacola]').forEach((el) => { el.textContent = quantidade })

  const lista = modalSacola.querySelector('[data-sacola-itens]')
  lista.replaceChildren(
    ...sacola.map((item) => {
      const li = document.createElement('li')
      const nome = document.createElement('span')
      nome.textContent = item.quantidade > 1 ? `${item.nome} × ${item.quantidade}` : item.nome
      const preco = document.createElement('span')
      preco.textContent = formatarPreco(item.preco * item.quantidade)
      li.append(nome, preco)
      return li
    }),
  )

  modalSacola.querySelector('[data-sacola-vazia]').hidden = sacola.length > 0
  modalSacola.querySelector('[data-sacola-total]').hidden = sacola.length === 0
  modalSacola.querySelector('[data-sacola-valor]').textContent = formatarPreco(total)
}

modalPeca.querySelector('[data-adicionar]').addEventListener('click', () => {
  const existente = sacola.find((item) => item.id === pecaAtual.id)
  if (existente) existente.quantidade += 1
  else sacola.push({ ...pecaAtual, quantidade: 1 })

  localStorage.setItem(CHAVE, JSON.stringify(sacola))
  desenharSacola()
  modalPeca.close()
  anunciar(`${pecaAtual.nome} adicionado à sacola.`)
})

document.querySelectorAll('[data-abrir-sacola]').forEach((botao) => {
  botao.addEventListener('click', () => modalSacola.showModal())
})

modalSacola.querySelector('[data-fechar-e-ir]').addEventListener('click', () => modalSacola.close())

desenharSacola()

/* 4 · Newsletter: estados padrão, foco (CSS), erro e sucesso */
const formulario = document.querySelector('[data-form-newsletter]')
const campo = formulario.querySelector('.campo')
const entrada = formulario.querySelector('input')
const ajuda = formulario.querySelector('.campo__ajuda')
const AJUDA_PADRAO = ajuda.textContent

const definirEstado = (estado, mensagem) => {
  campo.dataset.estado = estado
  ajuda.textContent = mensagem
  entrada.setAttribute('aria-invalid', String(estado === 'erro'))
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const email = entrada.value.trim()

  if (!email) return definirEstado('erro', 'Escreva seu e-mail para receber o drop.')
  if (!entrada.checkValidity()) return definirEstado('erro', 'Esse e-mail parece incompleto. Ex.: voce@email.com')

  definirEstado('sucesso', 'Pronto! Você recebe o próximo drop primeiro.')
  formulario.reset()
})

entrada.addEventListener('input', () => {
  if (campo.dataset.estado === 'erro') definirEstado('padrao', AJUDA_PADRAO)
})
