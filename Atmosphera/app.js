/* =========================================
   1. CONFIGURACIÓN Y CONSTANTES
   ========================================= */
const CONFIGURACION_ESTACIONES = {
    primavera: {
        nombre: 'Primavera',
        rangoTemperatura: { min: 10, max: 22 }, 
        textos: { 
            amanecer: 'Rocío Matinal', 
            dia: 'Brisa de Pétalos', 
            atardecer: 'Atardecer Rosado', 
            noche: 'Noche Serena' 
        },
        precipitacion: 'petalos',
        cielosPorHora: {
            amanecer: ['#ff9a44', '#fc6076', '#9999ff'],
            mediodia: ['#4facfe', '#00f2fe', '#87ceeb'],
            atardecer: ['#726193', '#e38d87', '#f4c183'],
            noche: ['#0f2027', '#203a43', '#2c5364']
        },
        colores: { 
            hoja: '#ff80ab', 
            suelo1: '#66bb6a', 
            suelo2: '#43a047', 
            nieve: 'rgba(255,255,255,0)', 
            flor: '#ff69b4', 
            opacidadPasto: 1 
        }
    },
    verano: {
        nombre: 'Verano',
        rangoTemperatura: { min: 18, max: 35 },
        textos: { 
            amanecer: 'Amanecer Dorado', 
            dia: 'Sol Radiante', 
            atardecer: 'Calor Vespertino', 
            noche: 'Cielo Despejado' 
        },
        precipitacion: 'ninguna',
        cielosPorHora: {
            amanecer: ['#fceabb', '#f8b500', '#f79d00'],
            mediodia: ['#2980b9', '#6dd5fa', '#ffffff'],
            atardecer: ['#c31432', '#240b36', '#512b58'],
            noche: ['#000000', '#0f0f10', '#1a1a2e']
        },
        colores: { 
            hoja: '#2e7d32', 
            suelo1: '#4caf50', 
            suelo2: '#2e7d32', 
            nieve: 'rgba(255,255,255,0)', 
            flor: '#ff1744', 
            opacidadPasto: 1 
        }
    },
    otono: {
        nombre: 'Otoño',
        rangoTemperatura: { min: 8, max: 18 },
        textos: { 
            amanecer: 'Niebla Matinal', 
            dia: 'Viento Dorado', 
            atardecer: 'Ocaso Cobrizo', 
            noche: 'Frío de Otoño' 
        },
        precipitacion: 'hoja',
        cielosPorHora: {
            amanecer: ['#eacda3', '#d6ae7b', '#c06c84'],
            mediodia: ['#ff7e5f', '#feb47b', '#ffb347'],
            atardecer: ['#3e5151', '#decba4', '#e17055'],
            noche: ['#191654', '#43C6AC', '#191654']
        },
        colores: { 
            hoja: '#e65100', 
            suelo1: '#8d6e63', 
            suelo2: '#5d4037', 
            nieve: 'rgba(255,255,255,0)', 
            flor: '#ff9800', 
            opacidadPasto: 0.8 
        }
    },
    invierno: {
        nombre: 'Invierno',
        rangoTemperatura: { min: -5, max: 6 },
        textos: { 
            amanecer: 'Escarcha', 
            dia: 'Nieve Silenciosa', 
            atardecer: 'Cielo de Hielo', 
            noche: 'Noche Polar' 
        },
        precipitacion: 'nieve',
        cielosPorHora: {
            amanecer: ['#E6DADA', '#274046', '#4D6059'],
            mediodia: ['#83a4d4', '#b6fbff', '#e0ffff'],
            atardecer: ['#4B79A1', '#283E51', '#0a2342'],
            noche: ['#050510', '#101025', '#1c1c3c']
        },
        colores: { 
            hoja: '#eceff1', 
            suelo1: '#cfd8dc', 
            suelo2: '#b0bec5', 
            nieve: '#ffffff', 
            flor: 'transparent', 
            opacidadPasto: 0 
        }
    }
};

// ESTADO GLOBAL DE LA APLICACIÓN
const ESTADO = { 
    estacion: 'primavera', 
    valorDeslizador: 50, // 0 a 100
    hora: 12,            // 0 a 24
    particulas: [] 
};

/* =========================================
   2. REFERENCIAS DEL DOM
   ========================================= */
const DOM = {
    raiz: document.documentElement,
    cuerpo: document.body,
    
    // Elementos de UI y Textos
    displayTemperatura: document.getElementById('temp-display'),
    etiquetaEstacion: document.getElementById('season-label'),
    etiquetaHora: document.getElementById('time-label'),
    
    // Controles e Inputs
    lienzo: document.getElementById('weather-canvas'),
    ctx: null,
    botones: document.querySelectorAll('.dock-icon'),
    deslizador: document.getElementById('time-slider'),
    pantallInicio: document.getElementById('intro-screen'),
    botonIniciar: document.getElementById('start-btn'),
    
    // Elementos visuales y parallax
    sol: document.querySelector('.sun-container'),
    luna: document.querySelector('.moon'),
    contenedorVegetacion: document.getElementById('vegetation'),
    montanaAtras: document.querySelector('.mountain.back'),
    montanaMedio: document.querySelector('.mountain.mid'),
    nubes: document.querySelector('.clouds-container'),
    pajaros: document.querySelector('.birds-container')
};

// Inicializar contexto del canvas
if (DOM.lienzo) {
    DOM.ctx = DOM.lienzo.getContext('2d');
}

/* =========================================
   3. INICIALIZACIÓN DE LA APLICACIÓN
   ========================================= */
if (DOM.botonIniciar) {
    DOM.botonIniciar.addEventListener('click', () => {
        DOM.pantallInicio.style.opacity = '0';
        setTimeout(() => {
            DOM.pantallInicio.style.visibility = 'hidden';
        }, 1000);
        inicializarMundo();
    });
} else {
    inicializarMundo();
}

function inicializarMundo() {
    // 1. Configurar botones de estación con mapeo español
    const mapeoEstaciones = {
        'spring': 'primavera',
        'summer': 'verano',
        'autumn': 'otono',
        'winter': 'invierno'
    };
    
    DOM.botones.forEach(boton => {
        boton.addEventListener('click', (evento) => {
            DOM.botones.forEach(b => b.classList.remove('active'));
            const objetivo = evento.target.closest('button');
            objetivo.classList.add('active');
            
            const estacionIngles = objetivo.dataset.season;
            ESTADO.estacion = mapeoEstaciones[estacionIngles];
            actualizarTexturasEstacion();     
            actualizarMundoSegunHora();      
        });
    });

    // 2. Configurar control deslizador de tiempo
    if (DOM.deslizador) {
        DOM.deslizador.addEventListener('input', (evento) => {
            ESTADO.valorDeslizador = parseFloat(evento.target.value);
            actualizarMundoSegunHora();
        });
    }

    // 3. Configurar listeners globales
    window.addEventListener('resize', redimensionarLienzo);
    document.addEventListener('mousemove', manejarParallax);

    // 4. Arranque inicial del sistema
    redimensionarLienzo();
    generarVegetacion();
    actualizarTexturasEstacion();
    actualizarMundoSegunHora(); 
    animar(); 
}

/* =========================================
   4. LÓGICA DE TIEMPO Y FÍSICA
   ========================================= */
function actualizarMundoSegunHora() {
    ESTADO.hora = (ESTADO.valorDeslizador / 100) * 24;

    calcularTemperatura(ESTADO.hora);
    actualizarCieloEIluminacion(ESTADO.hora);
    actualizarCuerposCelestes(ESTADO.hora);
    actualizarSombras(ESTADO.hora);
}

function calcularTemperatura(hora) {
    const configuracion = CONFIGURACION_ESTACIONES[ESTADO.estacion];
    
    // Curva sinusoidal simulando ciclo de temperatura diario
    const ciclo = -Math.cos((hora - 2) * (Math.PI / 12)); 
    const factor = (ciclo + 1) / 2; 
    const temperaturaActual = configuracion.rangoTemperatura.min + 
        (factor * (configuracion.rangoTemperatura.max - configuracion.rangoTemperatura.min));
    
    if (DOM.displayTemperatura) {
        DOM.displayTemperatura.innerText = `${Math.round(temperaturaActual)}°C`;
    }
    
    // Determinar fase del día
    let fase = 'noche';
    if (hora >= 6 && hora < 9) fase = 'amanecer';
    else if (hora >= 9 && hora < 18) fase = 'dia';
    else if (hora >= 18 && hora < 21) fase = 'atardecer';

    if (DOM.etiquetaEstacion) {
        DOM.etiquetaEstacion.innerText = `${configuracion.nombre} • ${configuracion.textos[fase]}`;
    }

    actualizarDisplayHora(hora);
}

function actualizarDisplayHora(hora) {
    if (!DOM.etiquetaHora) return;
    
    const horasEntero = Math.floor(hora);
    const minutos = Math.floor((hora - horasEntero) * 60);
    const periodo = horasEntero >= 12 ? 'PM' : 'AM';
    
    // Convertir a formato 12 horas
    let horaFormateada = horasEntero % 12;
    if (horaFormateada === 0) horaFormateada = 12; 
    
    const minutosFormateados = minutos < 10 ? '0' + minutos : minutos;
    DOM.etiquetaHora.innerText = `${horaFormateada}:${minutosFormateados} ${periodo}`;
}

/* =========================================
   5. SISTEMA VISUAL (CIELO Y VARIABLES CSS)
   ========================================= */
function actualizarTexturasEstacion() {
    const datos = CONFIGURACION_ESTACIONES[ESTADO.estacion];
    
    // Mapeo inverso para clases CSS
    const mapeoClasesCSS = {
        'primavera': 'spring',
        'verano': 'summer',
        'otono': 'autumn',
        'invierno': 'winter'
    };
    
    DOM.cuerpo.className = `season-${mapeoClasesCSS[ESTADO.estacion]}`;
    
    // Actualizar variables CSS personalizadas
    const estiloRaiz = DOM.raiz.style;
    estiloRaiz.setProperty('--tree-leaf', datos.colores.hoja);
    estiloRaiz.setProperty('--ground-1', datos.colores.suelo1);
    estiloRaiz.setProperty('--ground-2', datos.colores.suelo2);
    estiloRaiz.setProperty('--snow', datos.colores.nieve);
    estiloRaiz.setProperty('--flower-color', datos.colores.flor);
    estiloRaiz.setProperty('--grass-opacity', datos.colores.opacidadPasto);

    inicializarParticulas(datos.precipitacion);
}

function actualizarCieloEIluminacion(hora) {
    const datos = CONFIGURACION_ESTACIONES[ESTADO.estacion];
    const { cielosPorHora } = datos;
    
    let colorInicio, colorFinal, porcentaje;

    // Interpolación de gradientes según franja horaria
    if (hora < 6) { 
        colorInicio = cielosPorHora.noche; 
        colorFinal = cielosPorHora.amanecer; 
        porcentaje = hora / 6; 
    } else if (hora < 12) { 
        colorInicio = cielosPorHora.amanecer; 
        colorFinal = cielosPorHora.mediodia; 
        porcentaje = (hora - 6) / 6; 
    } else if (hora < 18) { 
        colorInicio = cielosPorHora.mediodia; 
        colorFinal = cielosPorHora.atardecer; 
        porcentaje = (hora - 12) / 6; 
    } else { 
        colorInicio = cielosPorHora.atardecer; 
        colorFinal = cielosPorHora.noche; 
        porcentaje = (hora - 18) / 6; 
    }

    DOM.raiz.style.setProperty('--sky-1', interpolarColor(colorInicio[0], colorFinal[0], porcentaje));
    DOM.raiz.style.setProperty('--sky-2', interpolarColor(colorInicio[1], colorFinal[1], porcentaje));
    DOM.raiz.style.setProperty('--sky-3', interpolarColor(colorInicio[2], colorFinal[2], porcentaje));

    aplicarEfectosNocturnos(hora);
}

function aplicarEfectosNocturnos(hora) {
    const distanciaDelMediodia = Math.abs(hora - 12);
    // Oscuridad: 0 al mediodía, cercano a 1 a medianoche
    const oscuridad = Math.min(0.85, Math.max(0, (distanciaDelMediodia - 5) / 7));
    
    DOM.raiz.style.setProperty('--night-opacity', oscuridad); 
    
    // Iluminación de ventanas al anochecer
    const colorVentana = (oscuridad > 0.5) ? '#ffca28' : '#1a1a1a';
    DOM.raiz.style.setProperty('--window-light', colorVentana);
    
    // Estrellas visibles en la noche
    const opacidadEstrellas = Math.max(0, (oscuridad - 0.4) * 2);
    DOM.raiz.style.setProperty('--stars-op', opacidadEstrellas);
    
    // Aurora boreal exclusiva del invierno
    const opacidadAurora = (ESTADO.estacion === 'invierno') 
        ? Math.max(0, (oscuridad - 0.6) * 2.5) 
        : 0;
    DOM.raiz.style.setProperty('--aurora-op', opacidadAurora);
}

function actualizarSombras(hora) {
    const distanciaDelMediodia = 12 - hora;
    let opacidad = 0.6;

    // Cálculo de visibilidad de sombras
    if (hora < 6 || hora > 18) {
        opacidad = 0; 
    } else if (hora > 5 && hora < 7) {
        opacidad = (hora - 5) * 0.3; 
    } else if (hora > 17 && hora < 19) {
        opacidad = (19 - hora) * 0.3; 
    }

    // Sombras dinámicas que se estiran según posición del sol
    const inclinacionSombra = `${distanciaDelMediodia * 15}deg`;
    const escalaHorizontal = 1 + Math.abs(distanciaDelMediodia) * 0.5;
    
    DOM.raiz.style.setProperty('--shadow-skew', inclinacionSombra);
    DOM.raiz.style.setProperty('--shadow-scale', escalaHorizontal);
    
    document.querySelectorAll('.shadow').forEach(sombra => {
        sombra.style.opacity = opacidad;
    });
}

function actualizarCuerposCelestes(hora) {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const centroX = ancho / 2;
    const centroY = alto * 1.2;
    const radio = Math.min(ancho, alto) * 0.95;

    // Posición del Sol en arco
    const anguloSol = Math.PI + (hora / 24) * Math.PI * 2;
    const ySol = centroY + radio * Math.sin(anguloSol);
    
    if (DOM.sol) {
        DOM.sol.style.left = `${centroX + radio * Math.cos(anguloSol)}px`; 
        DOM.sol.style.top = `${ySol}px`;
    }
    
    // Determinar visibilidad del sol
    const opacidadSol = (alto - ySol) / alto < -0.1 ? 0 : 1;
    DOM.raiz.style.setProperty('--sun-op', opacidadSol);

    // Posición de la Luna (opuesta al sol)
    const anguloLuna = anguloSol + Math.PI;
    const yLuna = centroY + radio * Math.sin(anguloLuna);
    
    if (DOM.luna) {
        DOM.luna.style.left = `${centroX + radio * Math.cos(anguloLuna)}px`;
        DOM.luna.style.top = `${yLuna}px`;
    }
    
    // Luna visible solo en horas nocturnas y cuando está sobre el horizonte
    const esLunaVisible = ((alto - yLuna) / alto > 0 && (hora < 7 || hora > 17)) ? 1 : 0;
    DOM.raiz.style.setProperty('--moon-op', esLunaVisible);
}

/* =========================================
   6. BUCLE DE ANIMACIÓN Y EVENTOS
   ========================================= */
function animar() {
    manejarEventosAleatorios();
    dibujarParticulas();
    requestAnimationFrame(animar);
}

function manejarParallax(evento) {
    const x = (evento.clientX / window.innerWidth) - 0.5;
    const y = (evento.clientY / window.innerHeight) - 0.5;
    
    // Efecto de profundidad en diferentes capas
    if (DOM.nubes) {
        DOM.nubes.style.transform = `translate(${x * 30}px, ${y * 10}px)`;
    }
    if (DOM.pajaros) {
        DOM.pajaros.style.transform = `translate(${x * 40}px, ${y * 20}px)`;
    }
    if (DOM.montanaAtras) {
        DOM.montanaAtras.style.transform = `translate(${x * 10}px, 0)`;
    }
    if (DOM.montanaMedio) {
        DOM.montanaMedio.style.transform = `translate(${x * 20}px, 0)`;
    }
}

function generarVegetacion() {
    if (!DOM.contenedorVegetacion) return;
    
    DOM.contenedorVegetacion.innerHTML = '';
    
    // Generación procedural de pasto y flores
    for (let i = 0; i < 30; i++) {
        const posicionIzquierda = Math.random() * 50 + 50; // Concentrado hacia la derecha
        
        // Crear brizna de pasto
        const brizna = document.createElement('div');
        brizna.className = 'grass-blade';
        brizna.style.left = `${posicionIzquierda}%`;
        brizna.style.height = `${15 + Math.random() * 15}px`;
        brizna.style.animationDelay = `${Math.random() * 2}s`;
        DOM.contenedorVegetacion.appendChild(brizna);

        // Crear flores aleatoriamente
        if (Math.random() > 0.6) {
            const flor = document.createElement('div');
            flor.className = 'flower';
            flor.style.left = `${posicionIzquierda}%`;
            flor.style.bottom = `${10 + Math.random() * 20}px`;
            DOM.contenedorVegetacion.appendChild(flor);
        }
    }
}

function manejarEventosAleatorios() {
    const esDia = ESTADO.hora > 6 && ESTADO.hora < 18;
    
    // Probabilidad baja de estrella fugaz durante la noche
    if (!esDia && Math.random() < 0.002) {
        generarEstrellaFugaz();
    }
}

function generarEstrellaFugaz() {
    const estrella = document.createElement('div');
    estrella.className = 'shooting-star';
    
    Object.assign(estrella.style, {
        position: 'absolute',
        width: '2px',
        height: '2px',
        background: 'white',
        boxShadow: '0 0 10px white, 0 0 20px white',
        borderRadius: '50%',
        zIndex: '0',
        pointerEvents: 'none',
        top: `${Math.random() * 30}%`,
        left: `${50 + Math.random() * 50}%`,
        transition: 'all 1s linear'
    });
    
    document.body.appendChild(estrella);
    
    requestAnimationFrame(() => {
        estrella.style.transform = 'translate(-200px, 100px) scale(0)';
        estrella.style.opacity = '0';
    });
    
    setTimeout(() => estrella.remove(), 1000);
}

/* =========================================
   7. SISTEMA DE PARTÍCULAS
   ========================================= */
function redimensionarLienzo() { 
    if (DOM.lienzo) {
        DOM.lienzo.width = window.innerWidth; 
        DOM.lienzo.height = window.innerHeight; 
    }
}

function inicializarParticulas(tipo) {
    ESTADO.particulas = [];
    
    if (tipo === 'ninguna' && ESTADO.estacion !== 'verano') return;

    const cantidad = (tipo === 'nieve' || tipo === 'petalos') ? 100 : 50;
    
    for (let i = 0; i < cantidad; i++) {
        ESTADO.particulas.push({
            x: Math.random() * DOM.lienzo.width,
            y: Math.random() * DOM.lienzo.height,
            velocidad: Math.random() * 2 + 1,
            tamano: Math.random() * 3 + 2,
            tipo: tipo, 
            oscilacion: Math.random() * Math.PI, 
            rotacion: Math.random() * 360,
            velocidadRotacion: (Math.random() - 0.5) * 2
        });
    }
}

function dibujarParticulas() {
    if (!DOM.ctx) return;
    
    DOM.ctx.clearRect(0, 0, DOM.lienzo.width, DOM.lienzo.height);
    const esNoche = ESTADO.hora < 6 || ESTADO.hora > 19;

    // Sistema especial de luciérnagas para verano nocturno
    if (ESTADO.estacion === 'verano') {
        const tieneLuciernagas = ESTADO.particulas.length > 0 && 
            ESTADO.particulas[0].tipo === 'luciernaga';
        
        if (esNoche && !tieneLuciernagas) {
            generarLuciernagas();
        } else if (!esNoche && tieneLuciernagas) {
            ESTADO.particulas = [];
        }
    }

    ESTADO.particulas.forEach(particula => {
        DOM.ctx.save();
        
        switch (particula.tipo) {
            case 'nieve':
                dibujarNieve(particula);
                break;
            case 'luciernaga':
                dibujarLuciernaga(particula);
                break;
            case 'hoja':
            case 'petalos':
                dibujarElementoOtonoOPrimavera(particula);
                break;
        }
        
        DOM.ctx.restore();
        
        reciclarParticula(particula);
    });
}

function generarLuciernagas() {
    ESTADO.particulas = [];
    
    for (let i = 0; i < 30; i++) {
        ESTADO.particulas.push({
            x: Math.random() * DOM.lienzo.width,
            y: Math.random() * DOM.lienzo.height * 0.7 + (DOM.lienzo.height * 0.3),
            velocidad: Math.random() * 0.5 + 0.2,
            tamano: 2,
            tipo: 'luciernaga',
            oscilacion: Math.random() * Math.PI
        });
    }
}

function dibujarNieve(particula) {
    DOM.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    DOM.ctx.beginPath();
    DOM.ctx.arc(particula.x, particula.y, particula.tamano, 0, Math.PI * 2);
    DOM.ctx.fill();
    
    particula.y += particula.velocidad * 0.5;
    particula.x += Math.sin(particula.y * 0.02);
}

function dibujarLuciernaga(particula) {
    const tiempoActual = Date.now();
    const alpha = 0.5 + Math.sin(tiempoActual * 0.005 + particula.oscilacion) * 0.5;
    
    DOM.ctx.fillStyle = `rgba(255, 202, 40, ${alpha})`;
    DOM.ctx.shadowBlur = 10;
    DOM.ctx.shadowColor = '#ffca28';
    DOM.ctx.beginPath();
    DOM.ctx.arc(particula.x, particula.y, particula.tamano, 0, Math.PI * 2);
    DOM.ctx.fill();
    
    particula.y -= particula.velocidad * 0.5; // Flotan hacia arriba
    particula.x += Math.sin(tiempoActual * 0.002 + particula.oscilacion);
}

function dibujarElementoOtonoOPrimavera(particula) {
    DOM.ctx.translate(particula.x, particula.y);
    DOM.ctx.rotate(particula.rotacion * Math.PI / 180);
    
    const color = (particula.tipo === 'hoja') 
        ? '#d84315' 
        : 'rgba(255, 183, 213, 0.8)';
    const factorAltura = (particula.tipo === 'hoja') ? 0.5 : 0.7;
    
    DOM.ctx.fillStyle = color;
    DOM.ctx.beginPath();
    DOM.ctx.ellipse(0, 0, particula.tamano, particula.tamano * factorAltura, 0, 0, Math.PI * 2);
    DOM.ctx.fill();
    
    particula.y += particula.velocidad * 0.8;
    particula.x += Math.sin(particula.y * 0.01 + particula.oscilacion);
    particula.rotacion += particula.velocidadRotacion;
}

function reciclarParticula(particula) {
    // Reciclaje de partículas que salen de pantalla
    if (particula.tipo !== 'luciernaga' && particula.y > DOM.lienzo.height + 20) {
        particula.y = -20;
        particula.x = Math.random() * DOM.lienzo.width;
    }
    
    if (particula.tipo === 'luciernaga' && particula.y < -20) {
        particula.y = DOM.lienzo.height + 20;
        particula.x = Math.random() * DOM.lienzo.width;
    }
}

/* =========================================
   8. UTILIDADES
   ========================================= */
function interpolarColor(colorA, colorB, cantidad) {
    const hexA = parseInt(colorA.replace(/#/g, ''), 16);
    const hexB = parseInt(colorB.replace(/#/g, ''), 16);
    
    const rojoA = hexA >> 16;
    const verdeA = hexA >> 8 & 0xff;
    const azulA = hexA & 0xff;
    
    const rojoB = hexB >> 16;
    const verdeB = hexB >> 8 & 0xff;
    const azulB = hexB & 0xff;
    
    const rojoFinal = rojoA + cantidad * (rojoB - rojoA);
    const verdeFinal = verdeA + cantidad * (verdeB - verdeA);
    const azulFinal = azulA + cantidad * (azulB - azulA);
    
    return '#' + ((1 << 24) + (rojoFinal << 16) + (verdeFinal << 8) + azulFinal | 0).toString(16).slice(1);
}