//Coisas
    const clickSong = new Audio("songs/openSong.wav");
    const startSong = new Audio("songs/startSong.wav");
    const minimize = new Audio("songs/minimaze.wav");
    const max_apps = 12;
//Apps
const paginas = [
    {   nome: "Informações do Sistema", url: "pages/sistemInfos/index.html", w: 800, h: 500, icon: null },
    {   nome: "Persona Calculo", url: "pages/persona.html",  w: 400, h: 500, icon: "img/icons/persona.png"  },
    {   nome: "Angélica Infos", url: "pages/shiki/shiki.html",  w: 1200, h: 600,  icon: "img/icons/angelica.webp" },
];
//Apps Sistema
const system = [
    {},
]


//Script para fechar e abrir o iniciar
function iniciar(element) {
    const el = document.getElementById("start");

    if (element === 0) {
        // Toggle (abre/fecha)
        el.style.display = (el.style.display === "none" || el.style.display === "") 
            ? "block" 
            : "none";
        startSong.play();
    } else {
        el.style.display = "none";
    }
}

//Adiciona todos os apps da Const paginas
const apps = document.getElementById("apps");
const quantidade = paginas.length;

for (let i = 1; i < quantidade; i++){
    
    const app = document.createElement('button');

    app.textContent = paginas[i].nome;
    app.addEventListener('click', () => openAnotherWindow(i));

    const icon = document.createElement('img')
    icon.src = paginas[i].icon;
    app.appendChild(icon)

    apps.appendChild(app);
}

// impedir que clique dentro do painel feche ele
document.getElementById("start").addEventListener("click", (e) => {
    e.stopPropagation();
});
// fechar quando clicar fora
document.addEventListener("click", (e) => {
    const el = document.getElementById("start");

    // se o painel estiver aberto e o clique não vier do botão
    if (el.style.display === "block") {
        iniciar(1); // fecha
    }
});

//Script de mover janela
document.querySelectorAll(".janela").forEach(janela => {
    
    const barra = janela.querySelector(".barra");
    let movendo = false;
    let offsetX = 0;
    let offsetY = 0;

    barra.addEventListener("mousedown", (e) => {
        movendo = true;

        offsetX = e.clientX - janela.offsetLeft;
        offsetY = e.clientY - janela.offsetTop;

        barra.style.cursor = "grabbing";
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (movendo) {
            janela.style.left = (e.clientX - offsetX) + "px";
            janela.style.top = (e.clientY - offsetY) + "px";
        }
    });

    document.addEventListener("mouseup", () => {
        movendo = false;
        barra.style.cursor = "grab";
    });

});

function teste(p){
    console.log(p)
}

//Script de criação de Elementos
function openAnotherWindow(page) {
    
    //Fecha a Barra de Tarefas
    iniciar(1)
    
    //Tocar Som
    clickSong.play();


    const janela = document.createElement("div");
    janela.className = "janela";

    const barra = document.createElement("div");
    barra.className = "barra";

    // Título
    const titulo = document.createElement("span");
    titulo.textContent = paginas[page].nome;

    // Botão X
    const botaoFechar = document.createElement("div");
    botaoFechar.className = "botao-fechar";
    botaoFechar.textContent = "X";

    // Impede que clicar no X arraste a janela
    botaoFechar.addEventListener("mousedown", (e) => {
        e.stopPropagation();
    });

    //Colocar o app na barra de tarefas
    bar = document.getElementById("work")
    const app = document.createElement("button")
    app.textContent = paginas[page].nome;
    app.className = "app";
    bar.appendChild(app)

    //Clique para minimizar ou abrir dps o app
    app.addEventListener("click", () => {
    if (janela.style.display === "none") {
        janela.style.display = "block";
    } else {
        janela.style.display = "none";
        minimize.play();
    }
});

    botaoFechar.addEventListener("click", () => {
        janela.remove(); // remove a janela inteira
        app.remove();
        clickSong.play();
    });

    // Montar barra
    barra.appendChild(titulo);
    barra.appendChild(botaoFechar);

    const conteudo = document.createElement("div");
    conteudo.className = "conteudo";

    // criar iframe
    const frame = document.createElement("iframe");
    frame.src = paginas[page].url;
    frame.className = "conteudo-frame";

    const count = document.querySelectorAll('.janela').length;

    // estilizar como quiser
    frame.style.width = paginas[page].w+"px";
    frame.style.height = paginas[page].h+"px";
    frame.style.border = "none";

    conteudo.appendChild(frame);

    console.log(count)
    // Montar janela
    janela.appendChild(barra);
    janela.appendChild(conteudo);
    janela.style.top = 150 + (20*count)+"px"
    janela.style.left = 150 + (20*count)+"px"
    document.body.appendChild(janela);

    // SISTEMA DE ARRASTAR
    let movendo = false;
    let offsetX = 0;
    let offsetY = 0;

    barra.addEventListener("mousedown", (e) => {
        if (e.target === botaoFechar) return; // se clicar no X, não arrasta
        movendo = true;
        offsetX = e.clientX - janela.offsetLeft;
        offsetY = e.clientY - janela.offsetTop;
        barra.style.cursor = "grabbing";
    });

    document.addEventListener("mousemove", (e) => {
        if (movendo) {
            janela.style.left = (e.clientX - offsetX) + "px";
            janela.style.top = (e.clientY - offsetY) + "px";
        }
    });

    document.addEventListener("mouseup", () => {
        movendo = false;
        barra.style.cursor = "grab";
    });
}

