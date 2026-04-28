// Script para página de ofertas

document.addEventListener('DOMContentLoaded', () => {
    renderSpecialOffers();
});

function renderSpecialOffers() {
    const container = document.getElementById('specialOffers');
    const specials = vehiculos.filter(v => v.descuento >= 9).sort((a, b) => b.descuento - a.descuento);
    
    container.innerHTML = specials.map((v) => createCardHTML(v)).join('');
}
