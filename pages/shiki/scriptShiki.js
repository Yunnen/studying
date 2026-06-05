//Função para mudar os informações
function showHideInfos(info, btn){

    const parent = btn.closest('.card');

    const elementos = parent.querySelectorAll('.sheet');
    const buttons = parent.querySelectorAll("button");
    const sheetTitle = parent.querySelector('.title');

    const title = {
    0: "Ações",
    1: "Caracteristicas",
    2: "TRs Profs",
    };

    elementos.forEach(el => el.style.display = "none");

    Array.from(buttons).forEach(el => el.classList.remove('click'));
    Array.from(buttons).forEach(el => el.classList.remove('square'));
    
    for (let i = 0; i < info+1 && i < buttons.length; i++) {
        buttons[i].classList.add("click");
        
        switch (i){
            case 1:
                buttons[0].classList.add("square")
                break
            case 2:
                buttons[1].classList.add("square")
                break
        }
    }

    elementos[info].style.display = "grid";

    const estilo = window.getComputedStyle(elementos[info]);
    parent.style.background = estilo.background;

    sheetTitle.innerHTML = title[info];
}

