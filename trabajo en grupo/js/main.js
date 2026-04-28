// Datos de vehículos
const vehiculos = [
    {
        id: 1,
        marca: 'BMW',
        modelo: 'Serie 3',
        año: 2019,
        km: 87000,
        combustible: 'Diésel',
        cambio: 'Manual',
        precio: 19900,
        precioOriginal: 24200,
        ciudad: 'Barcelona',
        descuento: 18,
        imagen: '🚗',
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
        precio: 15800,
        precioOriginal: 17900,
        ciudad: 'Valencia',
        descuento: 12,
        imagen: '🚗',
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
        precio: 9900,
        precioOriginal: 10900,
        ciudad: 'Sevilla',
        descuento: 9,
        imagen: '🚗',
        destacado: true,
        nuevo: false,
        popular: false,
        vistas: 1891
    },
    {
        id: 4,
        marca: 'Renault',
        modelo: 'Kadjer',
        año: 2021,
        km: 41000,
        combustible: 'Gasolina',
        cambio: 'Manual',
        precio: 18700,
        precioOriginal: 22000,
        ciudad: 'Bilbao',
        descuento: 15,
        imagen: '🚗',
        destacado: false,
        nuevo: true,
        popular: false,
        vistas: 1745
    },
    {
        id: 5,
        marca: 'BMW',
        modelo: 'Serie 3',
        año: 2019,
        km: 87000,
        combustible: 'Diésel',
        cambio: 'Manual',
        precio: 19900,
        precioOriginal: 24200,
        ciudad: 'Barcelona',
        descuento: 15,
        imagen: '🚗',
        destacado: false,
        nuevo: false,
        popular: true,
        vistas: 2987
    },
    {
        id: 6,
        marca: 'Volkswagen',
        modelo: 'Golf',
        año: 2021,
        km: 34000,
        combustible: 'Gasolina',
        cambio: 'Auto',
        precio: 21500,
        precioOriginal: 25900,
        ciudad: 'Madrid',
        descuento: 12,
        imagen: '🚗',
        destacado: false,
        nuevo: true,
        popular: false,
        vistas: 3241
    },
    {
        id: 7,
        marca: 'Ford',
        modelo: 'Focus',
        año: 2019,
        km: 74000,
        combustible: 'Gasolina',
        cambio: 'Manual',
        precio: 13200,
        precioOriginal: 15800,
        ciudad: 'Sevilla',
        descuento: 20,
        imagen: '🚗',
        destacado: false,
        nuevo: false,
        popular: true,
        vistas: 1998
    },
    {
        id: 8,
        marca: 'Mercedes',
        modelo: 'Clase C',
        año: 2018,
        km: 95000,
        combustible: 'Diésel',
        cambio: 'Auto',
        precio: 22100,
        precioOriginal: 28700,
        ciudad: 'Madrid',
        descuento: 11,
        imagen: '🚗',
        destacado: false,
        nuevo: false,
        popular: false,
        vistas: 1876
    },
    {
        id: 9,
        marca: 'Audi',
        modelo: 'A3 Sportback',
        año: 2020,
        km: 68000,
        combustible: 'Gasolina',
        cambio: 'Auto',
        precio: 23400,
        precioOriginal: 27600,
        ciudad: 'Valencia',
        descuento: 15,
        imagen: '🚗',
        destacado: false,
        nuevo: false,
        popular: false,
        vistas: 2270
    }
];

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedOffers();
    renderMostViewed();
    renderCatalog();
    renderSpecialOffers();
    setupEventListeners();
    setupSmoothScroll();
});

// Renderizar ofertas destacadas
function renderFeaturedOffers() {
    const container = document.getElementById('featuredOffers');
    const featured = vehiculos.filter(v => v.destacado).slice(0, 3);
    
    container.innerHTML = featured.map((v, index) => `
        <div class="offer-card">
            <div class="card-image">
                ${v.imagen}
                ${v.descuento ? `<span class="discount-badge">-${v.descuento}%</span>` : ''}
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
            </div>
        </div>
    `).join('');
}

// Renderizar artículos más vistos
function renderMostViewed() {
    const container = document.getElementById('mostViewed');
    const sorted = [...vehiculos].sort((a, b) => b.vistas - a.vistas).slice(0, 8);
    
    container.innerHTML = sorted.map((v, index) => `
        <div class="article-card">
            <div class="card-image">
                ${v.imagen}
                <span class="article-number">${index + 1}</span>
                ${v.nuevo ? `<span class="new-badge">Nuevo</span>` : ''}
                ${v.popular ? `<span class="popular-badge">Popular</span>` : ''}
                ${v.descuento && !v.nuevo ? `<span class="discount-badge">-${v.descuento}%</span>` : ''}
            </div>
            <div class="card-content">
                <div class="card-title">${v.marca} ${v.modelo}</div>
                <div class="card-details">${v.cambio} · ${v.año} · ${v.combustible}</div>
                <div class="card-location">${v.km.toLocaleString()} km · ${v.ciudad}</div>
                <div class="card-price">
                    <div class="current-price">${v.precio.toLocaleString()} €</div>
                    ${v.precioOriginal ? `<div class="original-price">${v.precioOriginal.toLocaleString()} €</div>` : ''}
                </div>
                <div class="views-count">${v.vistas.toLocaleString()} visitas</div>
            </div>
        </div>
    `).join('');
}

// Renderizar catálogo
function renderCatalog() {
    const container = document.getElementById('catalogGrid');
    
    container.innerHTML = vehiculos.map(v => `
        <div class="catalog-card">
            <div class="card-image">
                ${v.imagen}
                ${v.nuevo ? `<span class="new-badge">Nuevo</span>` : ''}
                ${v.popular ? `<span class="popular-badge">Popular</span>` : ''}
                ${v.descuento ? `<span class="discount-badge">-${v.descuento}%</span>` : ''}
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
            </div>
        </div>
    `).join('');
}

// Renderizar ofertas especiales
function renderSpecialOffers() {
    const container = document.getElementById('specialOffers');
    const specials = vehiculos.filter(v => v.descuento >= 12).slice(0, 6);
    
    container.innerHTML = specials.map(v => `
        <div class="offer-card">
            <div class="card-image">
                ${v.imagen}
                <span class="discount-badge">-${v.descuento}%</span>
            </div>
            <div class="card-content">
                <div class="card-title">${v.marca} ${v.modelo}</div>
                <div class="card-details">${v.cambio} · ${v.año} · ${v.combustible}</div>
                <div class="card-location">${v.km.toLocaleString()} km · ${v.ciudad}</div>
                <div class="card-price">
                    <div>
                        <div class="current-price">${v.precio.toLocaleString()} €</div>
                        <div class="original-price">${v.precioOriginal.toLocaleString()} €</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Event listeners para filtros
function setupEventListeners() {
    // Botón Aplicar filtros
    document.querySelector('.btn-apply').addEventListener('click', () => {
        filtrarCatalogo();
    });

    // Botón Restablecer
    document.querySelector('.btn-reset').addEventListener('click', () => {
        document.querySelectorAll('.filter-group select').forEach(select => {
            select.value = '';
        });
        document.querySelectorAll('.filter-group input').forEach(input => {
            input.value = '';
        });
        if (document.querySelector('input[placeholder="0"]')) {
            document.querySelector('input[placeholder="0"]').value = '0';
        }
        if (document.querySelector('input[placeholder="50000"]')) {
            document.querySelector('input[placeholder="50000"]').value = '50000';
        }
        renderCatalog();
    });

    // Cambios en selects de filtros
    document.querySelectorAll('.filter-group select').forEach(select => {
        select.addEventListener('change', () => {
            filtrarCatalogo();
        });
    });

    // Cambios en inputs de filtros
    document.querySelectorAll('.filter-group input').forEach(input => {
        input.addEventListener('change', () => {
            filtrarCatalogo();
        });
    });

    // Selector de marca (se puede expandir con lógica de modelos)
    const marcaSelect = document.getElementById('filterMarca');
    marcaSelect.addEventListener('change', () => {
        // Aquí se podría actualizar los modelos disponibles
        filtrarCatalogo();
    });

    // Botones de color
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.color-btn').forEach(b => {
                b.style.borderColor = 'transparent';
            });
            e.target.style.borderColor = '#00d4aa';
        });
    });

    // Formularios
    document.querySelector('.sell-form').addEventListener('submit', handleSellForm);
    document.querySelector('.valuation-form').addEventListener('submit', handleValuationForm);
    document.querySelector('.contact-form').addEventListener('submit', handleContactForm);

    // Botón calcular cuota
    document.querySelector('.btn-calculate').addEventListener('click', calculateQuote);

    // Búsqueda principal
    document.querySelector('.btn-search').addEventListener('click', () => {
        const searchTerm = document.querySelector('.search-input').value;
        if (searchTerm) {
            document.querySelector('a[href="#catalogo"]').click();
        }
    });
}

// Filtrar catálogo
function filtrarCatalogo() {
    const marca = document.getElementById('filterMarca').value;
    const combustible = document.getElementById('filterCombustible').value;
    const cambio = document.getElementById('filterCambio').value;

    let filtered = vehiculos.filter(v => {
        if (marca && v.marca !== marca) return false;
        if (combustible && v.combustible !== combustible) return false;
        if (cambio && v.cambio !== cambio) return false;
        return true;
    });

    const container = document.getElementById('catalogGrid');
    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; padding: 40px; text-align: center; color: #b0b0b0;">No se encontraron vehículos que coincidan con los filtros.</div>';
    } else {
        container.innerHTML = filtered.map(v => `
            <div class="catalog-card">
                <div class="card-image">
                    ${v.imagen}
                    ${v.nuevo ? `<span class="new-badge">Nuevo</span>` : ''}
                    ${v.popular ? `<span class="popular-badge">Popular</span>` : ''}
                    ${v.descuento ? `<span class="discount-badge">-${v.descuento}%</span>` : ''}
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
                </div>
            </div>
        `).join('');
    }
}

// Event listeners para navegación suave
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                
                // Actualizar nav link activo
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Scroll suave
                const target = document.querySelector(href);
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Actualizar nav link activo al scrollear
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Manejadores de formularios
function handleSellForm(e) {
    e.preventDefault();
    alert('¡Anuncio publicado correctamente! Nos pondremos en contacto pronto.');
    e.target.reset();
}

function handleValuationForm(e) {
    e.preventDefault();
    const marca = e.target.querySelector('select').value;
    const modelo = e.target.querySelectorAll('input')[0].value;
    const km = e.target.querySelectorAll('input')[1].value;
    
    // Cálculo simulado
    const basePrice = Math.random() * 30000 + 5000;
    const kmDiscount = (parseInt(km) / 100000) * 5000;
    const estimatedPrice = Math.round(basePrice - kmDiscount);
    
    alert(`Estimación de valor para ${marca} ${modelo}:\n\n€ ${estimatedPrice.toLocaleString()}`);
}

function handleContactForm(e) {
    e.preventDefault();
    alert('Mensaje enviado correctamente. Te responderemos en menos de 24 horas.');
    e.target.reset();
}

function calculateQuote() {
    const inputs = document.querySelectorAll('.calculator-inputs input, .calculator-inputs select');
    const carPrice = parseFloat(inputs[0].value) || 0;
    const downPayment = parseFloat(inputs[1].value) || 0;
    const months = parseFloat(inputs[2].value) || 12;
    
    const loanAmount = carPrice - downPayment;
    const interestRate = 0.039; // 3.9% TAE
    
    if (loanAmount <= 0) {
        alert('La entrada debe ser menor que el precio del coche');
        return;
    }
    
    const monthlyRate = interestRate / 12;
    const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                          (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - loanAmount;
    
    alert(`
Cuota mensupal aproximada:
€ ${Math.round(monthlyPayment).toLocaleString()}

Importe del préstamo: € ${Math.round(loanAmount).toLocaleString()}
Intereses totales: € ${Math.round(totalInterest).toLocaleString()}
Importe total a pagar: € ${Math.round(totalPayment).toLocaleString()}
    `);
}

// Actualizar nav activo al cargar página
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}, { passive: true });
