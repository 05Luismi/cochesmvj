// Script para página de catálogo
let filtroActual = { marca: '', modelo: '', combustible: '', cambio: '', plazas: '', zona: '', anioMin: '', anioMax: '', kmMin: '', kmMax: '', color: '', precioMin: '', precioMax: '' };

document.addEventListener('DOMContentLoaded', () => {
    renderCatalogo(vehiculos);
    // Inicializar sliders de precio
    updatePriceDisplay();
});

function renderCatalogo(items) {
    const container = document.getElementById('catalogGrid');
    document.getElementById('resultsCount').textContent = items.length;
    
    container.innerHTML = items.map((v) => createCardHTML(v)).join('');
    
    if (items.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; padding: 40px; text-align: center; color: #b0b0b0;">No se encontraron vehículos que coincidan con los filtros.</div>';
    }
}

function filtrarCatalogo() {
    const marca = document.getElementById('filterMarca').value;
    const modelo = document.getElementById('filterModelo').value.toLowerCase();
    const combustible = document.getElementById('filterCombustible').value;
    const cambio = document.getElementById('filterCambio').value;
    const plazas = document.getElementById('filterPlazas').value;
    const zona = document.getElementById('filterZona').value;
    const anioMin = parseInt(document.getElementById('filterAnioMin').value) || 0;
    const anioMax = parseInt(document.getElementById('filterAnioMax').value) || 9999;
    const kmMin = parseInt(document.getElementById('filterKmMin').value) || 0;
    const kmMax = parseInt(document.getElementById('filterKmMax').value) || 999999;
    const precioMin = parseInt(document.getElementById('filterPrecioMin').value) || 0;
    const precioMax = parseInt(document.getElementById('filterPrecioMax').value) || 999999;

    filtroActual = { marca, modelo, combustible, cambio, plazas, zona, anioMin, anioMax, kmMin, kmMax, precioMin, precioMax };

    let filtered = vehiculos.filter(v => {
        if (marca && v.marca !== marca) return false;
        if (modelo && !v.modelo.toLowerCase().includes(modelo)) return false;
        if (combustible && v.combustible !== combustible) return false;
        if (cambio && v.cambio !== cambio) return false;
        if (plazas && v.plazas != plazas) return false;
        if (zona && v.zona !== zona) return false;
        if (v.anio < anioMin || v.anio > anioMax) return false;
        if (v.km < kmMin || v.km > kmMax) return false;
        if (v.precio < precioMin || v.precio > precioMax) return false;
        return true;
    });

    renderCatalogo(filtered);
}

function restablecerFiltros() {
    document.getElementById('filterMarca').value = '';
    document.getElementById('filterModelo').value = '';
    document.getElementById('filterCombustible').value = '';
    document.getElementById('filterCambio').value = '';
    document.getElementById('filterPlazas').value = '';
    document.getElementById('filterZona').value = '';
    document.getElementById('filterAnioMin').value = '';
    document.getElementById('filterAnioMax').value = '';
    document.getElementById('filterKmMin').value = '';
    document.getElementById('filterKmMax').value = '';
    document.getElementById('filterPrecioMin').value = '0';
    document.getElementById('filterPrecioMax').value = '50000';
    document.getElementById('priceSliderMin').value = '0';
    document.getElementById('priceSliderMax').value = '50000';
    updatePriceDisplay();
    document.querySelector('.sort-dropdown').value = '';
    filtroActual = { marca: '', modelo: '', combustible: '', cambio: '', plazas: '', zona: '', anioMin: '', anioMax: '', kmMin: '', kmMax: '', precioMin: '', precioMax: '' };
    renderCatalogo(vehiculos);
}

function updatePriceDisplay() {
    const min = document.getElementById('priceSliderMin').value;
    const max = document.getElementById('priceSliderMax').value;
    document.getElementById('priceDisplay').textContent = `${min} € - ${max} €`;
    document.getElementById('filterPrecioMin').value = min;
    document.getElementById('filterPrecioMax').value = max;
}

// Event listeners para sliders
document.addEventListener('DOMContentLoaded', () => {
    const minSlider = document.getElementById('priceSliderMin');
    const maxSlider = document.getElementById('priceSliderMax');
    if (minSlider && maxSlider) {
        minSlider.addEventListener('input', updatePriceDisplay);
        maxSlider.addEventListener('input', updatePriceDisplay);
    }
});

function ordenarCatalogo(opcion) {
    let sorted = [...vehiculos];

    switch(opcion) {
        case 'price-asc':
            sorted.sort((a, b) => a.precio - b.precio);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.precio - a.precio);
            break;
        case 'km-asc':
            sorted.sort((a, b) => a.km - b.km);
            break;
    }

    // Aplicar filtros actuales después de ordenar
    let filtered = sorted.filter(v => {
        if (filtroActual.marca && v.marca !== filtroActual.marca) return false;
        if (filtroActual.combustible && v.combustible !== filtroActual.combustible) return false;
        if (filtroActual.cambio && v.cambio !== filtroActual.cambio) return false;
        return true;
    });

    renderCatalogo(filtered);
}
