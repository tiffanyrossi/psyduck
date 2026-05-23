const galeriaCartas = document.getElementById('galeria-cartas');
const logContent = document.getElementById('log-content');
const consoleDiv = document.querySelector('.console');
const contadorCartas = document.getElementById('contador-cartas');
const somConfusao = new Audio('psy.wav');

async function carregarCartas() {
    try {
        
        const resposta = await fetch('data.json');
        
        if (!resposta.ok) {
            throw new Error(`erro http: ${resposta.status}`);
        }
        
        const colecaoPsyduck = await resposta.json();
        renderizarCartas(colecaoPsyduck);
        
    } catch (erro) {
        console.error('falha ao carregar data.json:', erro);
    }
}

function renderizarCartas(colecao) {
    galeriaCartas.innerHTML = '';
    contadorCartas.innerText = colecao.length;

    colecao.forEach(carta => {
        const htmlCarta = `
            <div class="card-wrapper">
                <div class="card-slot">
                    <div class="holo-overlay"></div>
                    <img src="${carta.imagem}" alt="${carta.nome}">
                </div>
                <div class="card-info">
                    <div><span class="label">set:</span> ${carta.set}</div>
                    <div><span class="label">id:</span> ${carta.id}</div>
                    <div><span class="label">raridade:</span> ${carta.raridade}</div>
                </div>
            </div>
        `;
        
        galeriaCartas.innerHTML += htmlCarta;
    });
}

function cutucarChaveiro() {
    const imgChaveiro = document.querySelector('.img-chaveiro');
    
    if (imgChaveiro.classList.contains('confusao-psiquica')) return;

    imgChaveiro.classList.add('confusao-psiquica');
    somConfusao.currentTime = 0;
    somConfusao.play();

    setTimeout(() => {
        imgChaveiro.classList.remove('confusao-psiquica');
    }, 1500);
}

carregarCartas();