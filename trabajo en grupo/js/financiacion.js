// Script para página de financiación

function calculateQuote() {
    const carPrice = parseFloat(document.getElementById('carPrice').value) || 0;
    const downPayment = parseFloat(document.getElementById('downPayment').value) || 0;
    const months = parseFloat(document.getElementById('months').value) || 12;
    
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
Cuota mensual aproximada:
€ ${Math.round(monthlyPayment).toLocaleString()}

Importe del préstamo: € ${Math.round(loanAmount).toLocaleString()}
Intereses totales: € ${Math.round(totalInterest).toLocaleString()}
Importe total a pagar: € ${Math.round(totalPayment).toLocaleString()}
    `);
}
