const baloon = document.getElementById('baloon');
const btnTopo = document.getElementById('btn-topo');

const sections = {
    cardapio: "Confira o cardápio da semana para se alimentar bem!",
    dicas: "Não esqueça de beber muita água e comer frutas!",
    importancia: "Alimentação saudável = mais energia e saúde!",
    contato: "Mande um e-mail para o Chico Banana! 📬"
};

function updateBaloon() {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    for (const id in sections) {
        const sec = document.getElementById(id);
        if (sec.offsetTop <= scrollPos && (sec.offsetTop + sec.offsetHeight) > scrollPos) {
            baloon.textContent = sections[id];
            break;
        }
    }
}

window.addEventListener('scroll', () => {
    updateBaloon();
    btnTopo.style.display = window.scrollY > 300 ? 'block' : 'none';
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('mascote-container').addEventListener('click', () => {
    alert(baloon.textContent);
});

updateBaloon();
