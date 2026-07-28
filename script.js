// Variables para guardar las selecciones
let selectedDate = '';
let selectedTime = '';
let selectedPlan = '';
let selectedFood = '';

document.addEventListener('DOMContentLoaded', () => {
    // Establecer la fecha mínima en el calendario como el día de hoy
    const dateInput = document.getElementById('fecha');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Configurar redirect dinámico de formsubmit para volver a la misma página
    const baseUrl = window.location.href.split('?')[0];
    document.getElementById('nextUrl').value = baseUrl + '?success=true';
    
    // Revisar si venimos de un envío exitoso
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        showStep(6);
    }
});

function showStep(stepNumber) {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(`step${stepNumber}`).classList.add('active');
}

function nextStep(current, next) {
    if (current === 1) {
        selectedDate = document.getElementById('fecha').value;
        selectedTime = document.getElementById('hora').value;
        
        if (!selectedDate || !selectedTime) {
            alert('¡Por favor elegí una fecha y un horario para nuestra cita! 🥰');
            return;
        }
    }
    showStep(next);
}

function prevStep(current, prev) {
    showStep(prev);
}

function selectPlan(plan, nextStepNumber) {
    selectedPlan = plan;
    showStep(nextStepNumber);
}

function selectFood(food, nextStepNumber) {
    selectedFood = food;
    prepareConfirmation();
    showStep(nextStepNumber);
}

function submitCustomFood() {
    const customFoodInput = document.getElementById('customFood').value.trim();
    if (!customFoodInput) {
        alert('¡Porfa escribí qué querés comer o tocá el botón de arriba! 🥺');
        return;
    }
    selectedFood = customFoodInput;
    prepareConfirmation();
    showStep(5);
}

function goBackToFoodSelection() {
    if (selectedPlan === 'Comer afuera') {
        showStep(3);
    } else {
        showStep(4);
    }
}

function prepareConfirmation() {
    // Formatear la fecha para que se vea bonita
    const dateObj = new Date(selectedDate);
    // Añadir el offset de la zona horaria para evitar que se atrase un día
    dateObj.setMinutes(dateObj.getMinutes() + dateObj.getTimezoneOffset());
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    let formattedDate = dateObj.toLocaleDateString('es-ES', options);
    // Poner la primera letra en mayúscula
    formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

    // Actualizar los textos en la pantalla de confirmación
    document.getElementById('resFecha').textContent = formattedDate;
    document.getElementById('resHora').textContent = selectedTime;
    document.getElementById('resLugar').textContent = selectedPlan;
    document.getElementById('resComida').textContent = selectedFood;

    // Actualizar los inputs ocultos que se enviarán por correo
    document.getElementById('inputFecha').value = formattedDate;
    document.getElementById('inputHora').value = selectedTime;
    document.getElementById('inputLugar').value = selectedPlan;
    document.getElementById('inputComida').value = selectedFood;
}
