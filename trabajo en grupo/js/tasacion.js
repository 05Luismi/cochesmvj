// Script para página de tasación

function handleValuationForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const inputs = form.querySelectorAll('input, select');
    const marca = inputs[0].value;
    const modelo = inputs[1].value;
    const km = parseInt(inputs[2].value);
    
    // Cálculo simulado
    const basePrice = Math.random() * 30000 + 5000;
    const kmDiscount = (km / 100000) * 5000;
    const estimatedPrice = Math.round(basePrice - kmDiscount);
    
    alert(`Estimación de valor para ${marca} ${modelo}:\n\n€ ${estimatedPrice.toLocaleString()}`);
    form.reset();
}
