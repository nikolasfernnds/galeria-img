'use strict'

const imagens = [
    {
        nome: 'Romarinho',
        url: './img/img1.jpg'
    },
    {
        nome: 'Rincon',
        url: './img/img2.webp'
    },
    {
        nome: 'Edilson',
        url: './img//img3.jpg'
    },
    {
        nome: 'Sheik',
        url: './img/img4.jpg'
    },
    {
        nome: 'Ronaldo',
        url: './img/img5.jpg'
    },
    {
        nome: 'Tevez',
        url: './img/img6.jpg'
    },
    {
        nome: 'Cassio',
        url: './img/img7.jpg'
    },
    {
        nome: 'Socrates',
        url: './img/img8.jpg'                         
    },
]

function criarImagem(srcImagem) {
    const galeria = document.getElementById('galeria')
    const div = document.createElement('div')
    const imagem = document.createElement('img')
    imagem.src = srcImagem.url
    galeria.appendChild(div)
    imagem.style.marginBottom = '0px'
    imagem.style.marginLeft = '0'
    imagem.style.backgroundColor = 'black'
    imagem.style.color = 'white'
    imagem.style.content = 'ahhhhhhh'
    div.appendChild(imagem)
}

function carregarImagem() {
    const galeria = document.getElementById('galeria')

    // let i = 0
    // while (i < imagens.length) {
    //     const imagem = document.createElement('img')
    //     imagem.src = imagens[i]

    //     galeria.appendChild(imagem)
    //     i++
    // }

    imagens.forEach(criarImagem)
}

carregarImagem()