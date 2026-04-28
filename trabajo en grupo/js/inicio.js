// Script para página de inicio

document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedOffers();
    renderMostViewed();
});

function renderFeaturedOffers() {
    const container = document.getElementById('featuredOffers');
    const featured = vehiculos.filter(v => v.destacado).slice(0, 3);
    
    container.innerHTML = featured.map((v) => createCardHTML(v)).join('');
}

function renderMostViewed() {
    const container = document.getElementById('mostViewed');
    const sorted = [...vehiculos].sort((a, b) => b.vistas - a.vistas).slice(0, 8);
    
    container.innerHTML = sorted.map((v, index) => createCardHTML(v, index)).join('');
}
