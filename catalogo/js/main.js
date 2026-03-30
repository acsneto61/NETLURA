import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

function getProfileImageSrc(imagemPerfil) {
    if (!imagemPerfil) return null;
    if (imagemPerfil.startsWith('http://') || imagemPerfil.startsWith('https://')) {
        return imagemPerfil;
    }
    if (imagemPerfil.startsWith('..')) {
        return imagemPerfil;
    }
    if (imagemPerfil.startsWith('/')) {
        return '.' + imagemPerfil;
    }
    return '../' + imagemPerfil;
}

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) profileIcon.src = getProfileImageSrc(imagemPerfil);
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
