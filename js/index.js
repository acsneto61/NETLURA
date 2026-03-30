const PROFILE_NAME_KEY = 'perfilAtivoNome';
const PROFILE_IMAGE_KEY = 'perfilAtivoImagem';

function saveActiveProfile(link) {
    const nome = link.dataset.nome;
    const imagem = link.dataset.imagem;

    if (nome) {
        localStorage.setItem(PROFILE_NAME_KEY, nome);
    }
    if (imagem) {
        localStorage.setItem(PROFILE_IMAGE_KEY, imagem);
    }
}

const profileLinks = document.querySelectorAll('.profile-link');

profileLinks.forEach((link) => {
    link.addEventListener('click', () => saveActiveProfile(link));
});
