// Cuadrado 
const inpLado = document.getElementById('idlado');
const btnCalcularAreaCuadrado = document.getElementById('btnCalcularAreaCuadrado');
const btnCalcularPerimetroCuadrado = document.getElementById('btnCalcularPerimetroCuadrado');
const btnCalcularVolumen = document.getElementById('btnCalcularVolumen');
const pResult = document.getElementById("idRespuesta");

// Calcular área del cuadrado
btnCalcularAreaCuadrado.addEventListener('click', () => {
    const lado = parseFloat(inpLado.value);
    if (isNaN(lado) || lado <= 0) {
        pResult.textContent = "Por favor, ingresa un valor válido para el lado.";
    } else {
        const area = lado ** 2;
        pResult.textContent = `El área del cuadrado con lado ${lado} es ${area} cm².`;
    }
});

// Calcular perímetro del cuadrado
btnCalcularPerimetroCuadrado.addEventListener('click', () => {
    const lado = parseFloat(inpLado.value);
    if (isNaN(lado) || lado <= 0) {
        pResult.textContent = "Por favor, ingresa un valor válido para el lado.";
    } else {
        const perimetro = lado * 4;
        pResult.textContent = `El perímetro del cuadrado con lado ${lado} es ${perimetro} cm.`;
    }
});

// Calcular volumen (suponiendo un cubo)
btnCalcularVolumen.addEventListener('click', () => {
    const lado = parseFloat(inpLado.value);
    if (isNaN(lado) || lado <= 0) {
        pResult.textContent = "Por favor, ingresa un valor válido para el lado.";
    } else {
        const volumen = lado ** 3;
        pResult.textContent = `El volumen del cubo con lado ${lado} es ${volumen} cm³.`;
    }
});

// Círculo
const inpEsfera = document.getElementById('idEsfera');
const btnCalcularDiametroDelCirculo = document.getElementById('btnCalcularDiametroDelCirculo');
const btnCalcularAreaDelCirculo = document.getElementById('btnCalcularAreaDelCirculo');
const btnCalcularPerimetroDelCirculo = document.getElementById('btnCalcularPerimetroDelCirculo');
const pResulta = document.getElementById("idRespuestaEsfera");

// Calcular diámetro del círculo
btnCalcularDiametroDelCirculo.addEventListener('click', () => {
    const radio = parseFloat(inpEsfera.value);
    if (isNaN(radio) || radio <= 0) {
        pResulta.textContent = "Por favor, ingresa un valor válido para el radio.";
    } else {
        const diametro = 2 * radio;
        pResulta.textContent = `El diámetro del círculo con radio ${radio} es ${diametro} cm.`;
    }
});

// Calcular área del círculo
btnCalcularAreaDelCirculo.addEventListener('click', () => {
    const radio = parseFloat(inpEsfera.value);
    if (isNaN(radio) || radio <= 0) {
        pResulta.textContent = "Por favor, ingresa un valor válido para el radio.";
    } else {
        const area = Math.PI * (radio ** 2);
        pResulta.textContent = `El área del círculo con radio ${radio} es ${area.toFixed(2)} cm².`;
    }
});

// Calcular perímetro del círculo
btnCalcularPerimetroDelCirculo.addEventListener('click', () => {
    const radio = parseFloat(inpEsfera.value);
    if (isNaN(radio) || radio <= 0) {
        pResulta.textContent = "Por favor, ingresa un valor válido para el radio.";
    } else {
        const perimetro = 2 * Math.PI * radio;
        pResulta.textContent = `El perímetro del círculo con radio ${radio} es ${perimetro.toFixed(2)} cm.`;
    }
});

// Triángulo
const inpBaseTriangulo = document.getElementById('baseTriangulo');
const inpAlturaTriangulo = document.getElementById('alturaTriangulo');
const btnCalcularAreaTriangulo = document.getElementById('btnCalcularAreaTriangulo');
const btnCalcularPerimetroTriangulo = document.getElementById('btnCalcularPerimetroTriangulo');
const pResultTriangulo = document.getElementById("idRespuestaTriangulo");

// Calcular área del triángulo
btnCalcularAreaTriangulo.addEventListener('click', () => {
    const base = parseFloat(inpBaseTriangulo.value);
    const altura = parseFloat(inpAlturaTriangulo.value);
    if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0) {
        pResultTriangulo.textContent = "Por favor, ingresa valores válidos para la base y altura del triángulo.";
    } else {
        const areaTriangulo = (base * altura) / 2;
        pResultTriangulo.textContent = `El área del triángulo con base ${base} y altura ${altura} es ${areaTriangulo} cm².`;
    }
});

// Calcular perímetro del triángulo
btnCalcularPerimetroTriangulo.addEventListener('click', () => {
    const base = parseFloat(inpBaseTriangulo.value); // Base del triángulo
    const altura = parseFloat(inpAlturaTriangulo.value); // Altura del triángulo
    const lado = parseFloat(document.getElementById('ladoTriangulo').value); // Lado del triángulo (solo uno disponible)

    if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0 || isNaN(lado) || lado <= 0) {
        pResultTriangulo.textContent = "Por favor, ingresa valores válidos para la base, altura y el lado del triángulo.";
    } else {
        // Para calcular el perímetro de un triángulo isósceles o equilátero
        // Si es un triángulo equilátero, solo necesitarías el valor de un lado
        const perimetroTriangulo = 2 * lado + base; 
        pResultTriangulo.textContent = `El perímetro del triángulo con base ${base} y lados ${lado} es ${perimetroTriangulo} cm.`;
    }
});

