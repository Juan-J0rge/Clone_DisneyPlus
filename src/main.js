document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('[data-tab-button]');
    const questions = document.querySelectorAll('[data-faq-question]');

    const heroSection = document.querySelector('.hero');
    const alturaHero = heroSection.clientHeight;  

    window.addEventListener('scroll', function() {
       const posicaoAtual = window.scrollY;

       if(posicaoAtual < alturaHero) {
        ocultaElementoHeader();
       }else {
        exibeElementoHeader();
       }
    });


    //secao atração
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', function(botao) {
            const abaAlvo = botao.target.dataset.tabButton;
            const aba = document.querySelector(`[data-tab-id=${abaAlvo}]`);

            escondeTodasAbas();
            aba.classList.add('show__list--is-active');

            removeBotaoAtivo();
            botao.target.classList.add('show__tabs__button--is-active');
        });
    }

    //faq acorddion
   for (let i = 0; i < questions.length; i++) {
    questions[i].addEventListener('click', abreEFechaResposta);
    }
});


function abreEFechaResposta(event) {
    const classe = 'faq__questions__item--is-open';
    const elementoPai = event.target.parentNode;

    elementoPai.classList.toggle(classe);
}

function removeBotaoAtivo() {
    const buttons = document.querySelectorAll('[data-tab-button]');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('show__tabs__button--is-active');
    }
}

function escondeTodasAbas() {
    const tabsContainer = document.querySelectorAll('[data-tab-id]');
    for (let i = 0; i < tabsContainer.length; i++) {
        tabsContainer[i].classList.remove('show__list--is-active');
    }
}

function ocultaElementoHeader() {
    const header = document.querySelector('header');
    header.classList.add('header--is-hidden');
}

function exibeElementoHeader() {
    const header = document.querySelector('header');
    header.classList.remove('header--is-hidden');
}
