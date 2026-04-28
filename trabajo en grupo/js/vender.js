// Script para página de vender

// Variables para simulación
let uploadedPhotos = [];
let offers = [];

// Función para hacer scroll a una sección
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        showStep(sectionId.replace('step', ''));
    }
}

// Función para mostrar un paso específico
function showStep(stepNumber) {
    // Ocultar todos los pasos
    for (let i = 1; i <= 4; i++) {
        const step = document.getElementById(`step${i}`);
        if (step) {
            step.style.display = 'none';
        }
    }
    // Mostrar el paso actual
    const currentStep = document.getElementById(`step${stepNumber}`);
    if (currentStep) {
        currentStep.style.display = 'block';
    }
}

// Función para ir al siguiente paso
function nextStep(currentStep) {
    if (currentStep < 4) {
        showStep(currentStep + 1);
        scrollToSection(`step${currentStep + 1}`);
        if (currentStep + 1 === 4) {
            generateSummary();
        }
    }
}

// Función para ir al paso anterior
function prevStep(currentStep) {
    if (currentStep > 1) {
        showStep(currentStep - 1);
        scrollToSection(`step${currentStep - 1}`);
    }
}

// Función para simular subida de fotos
function simulatePhotoUpload() {
    const photoCount = Math.floor(Math.random() * 5) + 1; // 1-5 fotos simuladas
    const samplePhotos = [
        'https://images.pexels.com/photos/1136566/pexels-photo-1136566.jpeg',
        'https://images.pexels.com/photos/23748896/pexels-photo-23748896.jpeg',
        'https://images.pexels.com/photos/21051434/pexels-photo-21051434.jpeg',
        'https://images.pexels.com/photos/36366992/pexels-photo-36366992.jpeg',
        'https://images.pexels.com/photos/36922872/pexels-photo-36922872.jpeg'
    ];

    for (let i = 0; i < photoCount; i++) {
        const randomPhoto = samplePhotos[Math.floor(Math.random() * samplePhotos.length)];
        uploadedPhotos.push(randomPhoto);
    }

    updatePhotoPreview();
    alert(`¡${photoCount} foto(s) subida(s) correctamente! (Simulación)`);
}

// Función para actualizar la vista previa de fotos
function updatePhotoPreview() {
    const preview = document.getElementById('photo-preview');
    if (preview) {
        preview.innerHTML = '';

        uploadedPhotos.forEach((photo, index) => {
            const photoItem = document.createElement('div');
            photoItem.className = 'photo-item';
            photoItem.innerHTML = `
                <img src="${photo}" alt="Foto ${index + 1}">
                <button class="remove-photo" onclick="removePhoto(${index})">&times;</button>
            `;
            preview.appendChild(photoItem);
        });
    }
}

// Función para eliminar foto
function removePhoto(index) {
    uploadedPhotos.splice(index, 1);
    updatePhotoPreview();
}

// Función para manejar el formulario de venta
function handleSellForm() {
    // Obtener datos del formulario
    const marca = document.getElementById('marca').value;
    const modelo = document.getElementById('modelo').value;
    const anio = document.getElementById('anio').value;
    const km = document.getElementById('km').value;
    const combustible = document.getElementById('combustible').value;
    const cambio = document.getElementById('cambio').value;
    const plazas = document.getElementById('plazas').value;
    const precio = document.getElementById('precio').value;
    const descripcion = document.getElementById('descripcion').value;

    // Validar que se hayan subido fotos
    if (uploadedPhotos.length === 0) {
        alert('Por favor, sube al menos una foto del vehículo.');
        return;
    }

    // Simular publicación del anuncio
    alert(`¡Anuncio publicado correctamente!\n\nVehículo: ${marca} ${modelo} ${anio}\nPrecio: ${precio}€\nFotos subidas: ${uploadedPhotos.length}\n\nNos pondremos en contacto pronto.`);

    // Simular recepción de ofertas después de un tiempo
    setTimeout(() => {
        simulateOffers(marca, modelo, precio);
    }, 3000);

    // Resetear formulario
    resetForm();
}

// Función para generar resumen en el paso 4
function generateSummary() {
    const marca = document.getElementById('marca').value;
    const modelo = document.getElementById('modelo').value;
    const anio = document.getElementById('anio').value;
    const km = document.getElementById('km').value;
    const combustible = document.getElementById('combustible').value;
    const cambio = document.getElementById('cambio').value;
    const plazas = document.getElementById('plazas').value;
    const precio = document.getElementById('precio').value;
    const descripcion = document.getElementById('descripcion').value;

    const summary = document.getElementById('summary');
    summary.innerHTML = `
        <div style="background: #2d2d2d; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: #00d4aa; margin-bottom: 15px;">Resumen de tu anuncio</h4>
            <p><strong>Marca:</strong> ${marca}</p>
            <p><strong>Modelo:</strong> ${modelo}</p>
            <p><strong>Año:</strong> ${anio}</p>
            <p><strong>Kilómetros:</strong> ${km}</p>
            <p><strong>Combustible:</strong> ${combustible}</p>
            <p><strong>Cambio:</strong> ${cambio}</p>
            <p><strong>Plazas:</strong> ${plazas || 'No especificado'}</p>
            <p><strong>Precio:</strong> ${precio}€</p>
            <p><strong>Descripción:</strong> ${descripcion}</p>
            <p><strong>Fotos subidas:</strong> ${uploadedPhotos.length}</p>
        </div>
    `;
}

// Función para simular recepción de ofertas
function simulateOffers(marca, modelo, precio) {
    const offerCount = Math.floor(Math.random() * 3) + 1; // 1-3 ofertas
    offers = [];

    for (let i = 0; i < offerCount; i++) {
        const offerPrice = parseInt(precio) - Math.floor(Math.random() * 2000) - 500; // Oferta menor
        const buyerName = ['Carlos M.', 'Ana G.', 'Miguel R.', 'Laura P.'][Math.floor(Math.random() * 4)];

        offers.push({
            buyer: buyerName,
            price: offerPrice,
            message: `Estoy interesado en tu ${marca} ${modelo}. ¿Podemos hablar del precio?`
        });
    }

    // Mostrar ofertas en un modal simulado
    showOffersModal();
}

// Función para mostrar modal de ofertas
function showOffersModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

    let offersHTML = '<h3 style="color: #00d4aa; margin-bottom: 20px;">¡Has recibido ofertas!</h3>';
    offers.forEach((offer, index) => {
        offersHTML += `
            <div style="background: #2d2d2d; padding: 15px; margin: 10px 0; border-radius: 8px; border-left: 4px solid #00d4aa;">
                <p style="color: #fff; margin: 0;"><strong>${offer.buyer}</strong> ofrece <strong style="color: #00d4aa;">${offer.price}€</strong></p>
                <p style="color: #b0b0b0; margin: 5px 0 0 0; font-size: 0.9em;">"${offer.message}"</p>
                <button onclick="respondToOffer(${index}, 'accept')" style="background: #00d4aa; color: #000; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 10px; cursor: pointer;">Aceptar</button>
                <button onclick="respondToOffer(${index}, 'counter')" style="background: #444; color: #fff; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 10px; cursor: pointer;">Contraoferta</button>
                <button onclick="respondToOffer(${index}, 'decline')" style="background: #ff4444; color: #fff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Rechazar</button>
            </div>
        `;
    });

    modal.innerHTML = `
        <div style="background: #1a1a1a; padding: 30px; border-radius: 8px; max-width: 500px; width: 90%; max-height: 80%; overflow-y: auto;">
            ${offersHTML}
            <button onclick="this.parentElement.parentElement.remove()" style="background: #444; color: #fff; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; margin-top: 20px;">Cerrar</button>
        </div>
    `;

    document.body.appendChild(modal);
}

// Función para responder a ofertas
function respondToOffer(index, action) {
    const offer = offers[index];
    let message = '';

    switch(action) {
        case 'accept':
            message = `¡Has aceptado la oferta de ${offer.buyer} por ${offer.price}€!`;
            break;
        case 'counter':
            const counterPrice = offer.price + Math.floor(Math.random() * 500) + 200;
            message = `Has enviado una contraoferta de ${counterPrice}€ a ${offer.buyer}`;
            break;
        case 'decline':
            message = `Has rechazado la oferta de ${offer.buyer}`;
            break;
    }

    alert(message + '\n\n(Simulación - En un sitio real, esto enviaría un email o mensaje al comprador)');
}
