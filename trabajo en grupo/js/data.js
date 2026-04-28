// Datos de vehículos con imágenes reales
const vehiculos = [
    {
        id: 1,
        marca: 'BMW',
        modelo: 'Serie 3',
        año: 2019,
        km: 87000,
        combustible: 'Diésel',
        cambio: 'Manual',
        plazas: 5,
        zona: 'Barcelona',
        precio: 19900,
        precioOriginal: 24200,
        ciudad: 'Barcelona',
        descuento: 18,
        imagen: 'https://images.pexels.com/photos/1136566/pexels-photo-1136566.jpeg',
        destacado: true,
        nuevo: false,
        popular: false,
        vistas: 2987
    },
    {
        id: 2,
        marca: 'Toyota',
        modelo: 'Prius',
        año: 2020,
        km: 52000,
        combustible: 'Híbrido',
        cambio: 'Auto',
        plazas: 5,
        zona: 'Valencia',
        precio: 15800,
        precioOriginal: 17900,
        ciudad: 'Valencia',
        descuento: 12,
        imagen: 'https://images.pexels.com/photos/23748896/pexels-photo-23748896.jpeg',
        destacado: true,
        nuevo: false,
        popular: false,
        vistas: 2654
    },
    {
        id: 3,
        marca: 'Seat',
        modelo: 'León',
        año: 2018,
        km: 98000,
        combustible: 'Gasolina',
        cambio: 'Manual',
        plazas: 5,
        zona: 'Sevilla',
        precio: 9900,
        precioOriginal: 10900,
        ciudad: 'Sevilla',
        descuento: 9,
        imagen: 'https://images.pexels.com/photos/21051434/pexels-photo-21051434.jpeg',
        destacado: true,
        nuevo: false,
        popular: false,
        vistas: 1891
    },
    {
        id: 4,
        marca: 'Renault',
        modelo: 'Kadjar',
        año: 2021,
        km: 41000,
        combustible: 'Gasolina',
        cambio: 'Manual',
        plazas: 5,
        zona: 'Bilbao',
        precio: 18700,
        precioOriginal: 22000,
        ciudad: 'Bilbao',
        descuento: 15,
        imagen: 'https://images.pexels.com/photos/36366992/pexels-photo-36366992.jpeg',
        destacado: false,
        nuevo: true,
        popular: false,
        vistas: 1745
    },
    {
        id: 5,
        marca: 'Volkswagen',
        modelo: 'Golf',
        año: 2021,
        km: 34000,
        combustible: 'Gasolina',
        cambio: 'Auto',
        plazas: 5,
        zona: 'Madrid',
        precio: 21500,
        precioOriginal: 25900,
        ciudad: 'Madrid',
        descuento: 12,
        imagen: 'https://images.pexels.com/photos/36922872/pexels-photo-36922872.jpeg',
        destacado: false,
        nuevo: true,
        popular: false,
        vistas: 3241
    },
    {
        id: 6,
        marca: 'Ford',
        modelo: 'Focus',
        año: 2019,
        km: 74000,
        combustible: 'Gasolina',
        cambio: 'Manual',
        plazas: 5,
        zona: 'Zaragoza',
        precio: 12900,
        precioOriginal: 15800,
        ciudad: 'Sevilla',
        descuento: 20,
        imagen: 'https://images.pexels.com/photos/29093112/pexels-photo-29093112.jpeg',
        destacado: false,
        nuevo: false,
        popular: true,
        vistas: 1998
    },
    {
        id: 7,
        marca: 'Mercedes',
        modelo: 'Clase C',
        año: 2018,
        km: 95000,
        combustible: 'Diésel',
        cambio: 'Auto',
        plazas: 5,
        zona: 'Madrid',
        precio: 22100,
        precioOriginal: 28700,
        ciudad: 'Madrid',
        descuento: 11,
        imagen: 'https://images.pexels.com/photos/8766367/pexels-photo-8766367.jpeg',
        destacado: false,
        nuevo: false,
        popular: false,
        vistas: 1876
    },
    {
        id: 8,
        marca: 'Audi',
        modelo: 'A3 Sportback',
        año: 2020,
        km: 68000,
        combustible: 'Gasolina',
        cambio: 'Auto',
        plazas: 5,
        zona: 'Valencia',
        precio: 23400,
        precioOriginal: 27600,
        ciudad: 'Valencia',
        descuento: 15,
        imagen: 'https://images.pexels.com/photos/18379599/pexels-photo-18379599.jpeg',
        destacado: false,
        nuevo: false,
        popular: false,
        vistas: 2270
    },
    {
        id: 9,
        marca: 'BMW',
        modelo: 'X5',
        año: 2020,
        km: 62000,
        combustible: 'Diésel',
        cambio: 'Auto',
        plazas: 5,
        zona: 'Barcelona',
        precio: 35800,
        precioOriginal: 42000,
        ciudad: 'Barcelona',
        descuento: 14,
        imagen: 'https://images.pexels.com/photos/15469363/pexels-photo-15469363.jpeg',
        destacado: false,
        nuevo: false,
        popular: true,
        vistas: 3156
    },
    {
        id: 10,
        marca: 'Tesla',
        modelo: 'Model 3',
        año: 2021,
        km: 28000,
        combustible: 'Eléctrico',
        cambio: 'Auto',
        plazas: 5,
        zona: 'Madrid',
        precio: 38900,
        precioOriginal: 45000,
        ciudad: 'Madrid',
        descuento: 13,
        imagen: 'https://images.pexels.com/photos/34071018/pexels-photo-34071018.jpeg',
        destacado: true,
        nuevo: true,
        popular: true,
        vistas: 4521
    }
];

// Función para crear card HTML
function createCardHTML(v, index = null) {
    const badges = [];
    
    if (v.nuevo) badges.push(`<span class="new-badge">Nuevo</span>`);
    if (v.popular) badges.push(`<span class="popular-badge">Popular</span>`);
    if (v.descuento) badges.push(`<span class="discount-badge">-${v.descuento}%</span>`);
    
    const numberBadge = index !== null ? `<span class="article-number">${index + 1}</span>` : '';

    return `
        <div class="offer-card">
            <div class="card-image">
                <img src="${v.imagen}" alt="${v.marca} ${v.modelo}" loading="lazy">
                ${numberBadge}
                ${badges.join('')}
            </div>
            <div class="card-content">
                <div class="card-title">${v.marca} ${v.modelo}</div>
                <div class="card-details">${v.cambio} · ${v.año} · ${v.combustible}</div>
                <div class="card-location">${v.km.toLocaleString()} km · ${v.ciudad}</div>
                <div class="card-price">
                    <div>
                        <div class="current-price">${v.precio.toLocaleString()} €</div>
                        ${v.precioOriginal ? `<div class="original-price">${v.precioOriginal.toLocaleString()} €</div>` : ''}
                    </div>
                </div>
                ${v.vistas ? `<div class="views-count">${v.vistas.toLocaleString()} visitas</div>` : ''}
            </div>
        </div>
    `;
}
