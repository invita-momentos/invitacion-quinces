// JavaScript para la invitación de XV años

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Invitación cargada');
    
    // Scroll suave al hacer clic en el botón
    const scrollButton = document.getElementById('scrollButton');
    
    if (scrollButton) {
        scrollButton.addEventListener('click', function() {
            // Feedback táctil para móviles
            if ('vibrate' in navigator) {
                navigator.vibrate(50);
            }
            
            const detailsSection = document.getElementById('details');
            
            if (detailsSection) {
                detailsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Botones de ubicación (agregar URLs de Google Maps)
    const ceremoniaBtn = document.getElementById('ceremoniaBtn');
    const recepcionBtn = document.getElementById('recepcionBtn');
    
    if (ceremoniaBtn) {
        ceremoniaBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Feedback táctil para móviles
            if ('vibrate' in navigator) {
                navigator.vibrate(50);
            }
            // Reemplaza con la URL real de Google Maps para la ceremonia
            const urlCeremonia = 'https://maps.google.com/?q=Iglesia+San+Francisco';
            window.open(urlCeremonia, '_blank');
        });
    }
    
    if (recepcionBtn) {
        recepcionBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Feedback táctil para móviles
            if ('vibrate' in navigator) {
                navigator.vibrate(50);
            }
            // Reemplaza con la URL real de Google Maps para la recepción
            const urlRecepcion = 'https://maps.google.com/?q=Salon+Jardin+Real';
            window.open(urlRecepcion, '_blank');
        });
    }
    
    // Las funcionalidades adicionales se agregarán en los siguientes módulos
});

// Cuenta regresiva
function initCountdown() {
    const eventDate = new Date('2026-03-21T19:00:00').getTime();
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const messageEl = document.getElementById('countdownMessage');
    
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;
        
        // Si el evento ya pasó
        if (distance < 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            
            if (messageEl) {
                messageEl.textContent = '¡El gran día ha llegado!';
            }
            
            clearInterval(countdownInterval);
            return;
        }
        
        // Cálculos de tiempo
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Actualizar los números con efecto de pulso
        updateNumber(daysEl, days);
        updateNumber(hoursEl, hours);
        updateNumber(minutesEl, minutes);
        updateNumber(secondsEl, seconds);
    }
    
    function updateNumber(element, value) {
        const formattedValue = value.toString().padStart(2, '0');
        
        if (element.textContent !== formattedValue) {
            element.textContent = formattedValue;
            
            // Añadir efecto de pulso al card
            const card = element.closest('.countdown-card');
            if (card) {
                card.classList.add('pulse');
                setTimeout(() => {
                    card.classList.remove('pulse');
                }, 600);
            }
        }
    }
    
    // Actualizar inmediatamente
    updateCountdown();
    
    // Actualizar cada segundo
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Inicializar countdown cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCountdown);
} else {
    initCountdown();
}

// Código de Vestimenta - Selector de género y colores interactivos
function initDressCode() {
    const womenBtn = document.getElementById('womenBtn');
    const menBtn = document.getElementById('menBtn');
    const womenContent = document.getElementById('womenContent');
    const menContent = document.getElementById('menContent');
    
    if (!womenBtn || !menBtn) return;
    
    // Cambiar entre contenido de mujeres y hombres
    womenBtn.addEventListener('click', function() {
        // Feedback táctil
        if ('vibrate' in navigator) {
            navigator.vibrate(30);
        }
        
        womenBtn.classList.add('active');
        menBtn.classList.remove('active');
        
        if (womenContent && menContent) {
            womenContent.classList.add('active');
            menContent.classList.remove('active');
        }
    });
    
    menBtn.addEventListener('click', function() {
        // Feedback táctil
        if ('vibrate' in navigator) {
            navigator.vibrate(30);
        }
        
        menBtn.classList.add('active');
        womenBtn.classList.remove('active');
        
        if (womenContent && menContent) {
            menContent.classList.add('active');
            womenContent.classList.remove('active');
        }
    });
    
    // Interactividad de colores
    const colorSwatches = document.querySelectorAll('.color-swatch');
    
    colorSwatches.forEach(swatch => {
        let touchTimer;
        let isLongPress = false;
        
        // Para dispositivos táctiles
        swatch.addEventListener('touchstart', function(e) {
            isLongPress = false;
            touchTimer = setTimeout(() => {
                isLongPress = true;
                showColorInfo(this);
            }, 500); // 500ms para long press
        });
        
        swatch.addEventListener('touchend', function(e) {
            clearTimeout(touchTimer);
            
            if (!isLongPress) {
                // Tap corto - toggle clase active
                toggleColorSwatch(this);
            }
            
            // Feedback táctil
            if ('vibrate' in navigator) {
                navigator.vibrate(isLongPress ? 50 : 20);
            }
        });
        
        swatch.addEventListener('touchmove', function() {
            clearTimeout(touchTimer);
        });
        
        // Para desktop
        swatch.addEventListener('click', function(e) {
            if (!('ontouchstart' in window)) {
                toggleColorSwatch(this);
            }
        });
    });
    
    function toggleColorSwatch(swatch) {
        // Remover active de otros swatches en el mismo grupo
        const parent = swatch.closest('.color-swatches');
        const siblings = parent.querySelectorAll('.color-swatch');
        
        siblings.forEach(s => {
            if (s !== swatch) {
                s.classList.remove('active');
            }
        });
        
        // Toggle active en el swatch clickeado
        swatch.classList.toggle('active');
    }
    
    function showColorInfo(swatch) {
        const colorName = swatch.querySelector('.swatch-name').textContent;
        
        // Crear toast notification temporal
        const toast = document.createElement('div');
        toast.className = 'color-toast';
        toast.textContent = `💡 ${colorName} es una excelente elección`;
        toast.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, var(--color-sage), var(--color-dark-sage));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 50px;
            font-family: var(--font-sans);
            font-size: 0.85rem;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            animation: toastSlideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'toastSlideOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 2000);
    }
}

// Añadir estilos para las animaciones de toast
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes toastSlideIn {
        from {
            transform: translateX(-50%) translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes toastSlideOut {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(toastStyles);

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDressCode);
} else {
    initDressCode();
}

// Galería de Fotos
function initGallery() {
    // Array de fotos (reemplaza con tus rutas reales)
    const photos = [
        'assets/imagenes/foto1.jpg',
        'assets/imagenes/foto2.jpg',
        'assets/imagenes/foto3.jpg',
        'assets/imagenes/foto4.jpg',
        'assets/imagenes/foto5.jpg',
        'assets/imagenes/foto6.jpg',
        'assets/imagenes/foto7.jpg',
        'assets/imagenes/foto8.jpg',
        'assets/imagenes/foto9.jpg',
        'assets/imagenes/foto10.jpg',
        'assets/imagenes/foto11.jpg',
        'assets/imagenes/foto12.jpg',
        // Agrega más fotos aquí
    ];
    
    const photosPerPage = 6;
    let currentPage = 1;
    let currentModalIndex = 0;
    
    const galleryGrid = document.getElementById('galleryGrid');
    const paginationDots = document.getElementById('paginationDots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentPageEl = document.getElementById('currentPage');
    const totalPagesEl = document.getElementById('totalPages');
    const photoModal = document.getElementById('photoModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.getElementById('modalClose');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    const modalCounter = document.getElementById('modalCounter');
    
    if (!galleryGrid) return;
    
    const totalPages = Math.ceil(photos.length / photosPerPage);
    
    // Renderizar galería
    function renderGallery(page) {
        const start = (page - 1) * photosPerPage;
        const end = start + photosPerPage;
        const pagePhotos = photos.slice(start, end);
        
        galleryGrid.innerHTML = '';
        galleryGrid.style.opacity = '0';
        
        setTimeout(() => {
            pagePhotos.forEach((photo, index) => {
                const item = document.createElement('div');
                item.className = 'gallery-item loading';
                
                const img = document.createElement('img');
                img.src = photo;
                img.alt = `Foto ${start + index + 1}`;
                img.loading = 'lazy';
                
                img.onload = () => {
                    item.classList.remove('loading');
                };
                
                img.onerror = () => {
                    item.classList.remove('loading');
                    // Placeholder si la imagen no carga
                    img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif"%3EImagen no disponible%3C/text%3E%3C/svg%3E';
                };
                
                item.appendChild(img);
                
                // Click para abrir modal
                item.addEventListener('click', () => {
                    openModal(start + index);
                    if ('vibrate' in navigator) {
                        navigator.vibrate(30);
                    }
                });
                
                galleryGrid.appendChild(item);
            });
            
            galleryGrid.style.opacity = '1';
            
            // Reinicializar iconos de Lucide si existen
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 150);
    }
    
    // Renderizar paginación
    function renderPagination() {
        paginationDots.innerHTML = '';
        
        for (let i = 1; i <= totalPages; i++) {
            const dot = document.createElement('div');
            dot.className = 'pagination-dot';
            if (i === currentPage) {
                dot.classList.add('active');
            }
            
            dot.addEventListener('click', () => {
                if (i !== currentPage) {
                    goToPage(i);
                    if ('vibrate' in navigator) {
                        navigator.vibrate(20);
                    }
                }
            });
            
            paginationDots.appendChild(dot);
        }
        
        // Actualizar botones
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
        
        // Actualizar contador
        currentPageEl.textContent = currentPage;
        totalPagesEl.textContent = totalPages;
    }
    
    // Ir a página
    function goToPage(page) {
        currentPage = page;
        renderGallery(page);
        renderPagination();
        
        // Scroll suave hacia la galería
        const gallerySection = document.getElementById('gallery');
        if (gallerySection) {
            gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Eventos de paginación
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                goToPage(currentPage - 1);
                if ('vibrate' in navigator) {
                    navigator.vibrate(30);
                }
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                goToPage(currentPage + 1);
                if ('vibrate' in navigator) {
                    navigator.vibrate(30);
                }
            }
        });
    }
    
    // Modal de foto
    function openModal(index) {
        currentModalIndex = index;
        updateModal();
        photoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        photoModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function updateModal() {
        modalImage.src = photos[currentModalIndex];
        modalCounter.textContent = `${currentModalIndex + 1} / ${photos.length}`;
        
        modalPrev.disabled = currentModalIndex === 0;
        modalNext.disabled = currentModalIndex === photos.length - 1;
        
        // Reinicializar iconos
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    // Eventos del modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            closeModal();
            if ('vibrate' in navigator) {
                navigator.vibrate(30);
            }
        });
    }
    
    if (modalPrev) {
        modalPrev.addEventListener('click', () => {
            if (currentModalIndex > 0) {
                currentModalIndex--;
                updateModal();
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }
            }
        });
    }
    
    if (modalNext) {
        modalNext.addEventListener('click', () => {
            if (currentModalIndex < photos.length - 1) {
                currentModalIndex++;
                updateModal();
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }
            }
        });
    }
    
    // Cerrar modal con ESC o click fuera
    photoModal.addEventListener('click', (e) => {
        if (e.target === photoModal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (!photoModal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'ArrowLeft' && currentModalIndex > 0) {
            currentModalIndex--;
            updateModal();
        } else if (e.key === 'ArrowRight' && currentModalIndex < photos.length - 1) {
            currentModalIndex++;
            updateModal();
        }
    });
    
    // Soporte para swipe en móvil (modal)
    let touchStartX = 0;
    let touchEndX = 0;
    
    modalImage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    modalImage.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0 && currentModalIndex < photos.length - 1) {
                // Swipe left - siguiente
                currentModalIndex++;
                updateModal();
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }
            } else if (diff < 0 && currentModalIndex > 0) {
                // Swipe right - anterior
                currentModalIndex--;
                updateModal();
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }
            }
        }
    }
    
    // Inicializar
    renderGallery(1);
    renderPagination();
}

// Inicializar galería
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
} else {
    initGallery();
}

// Confirmación de Asistencia por WhatsApp
function initRSVP() {
    const guestNameInput = document.getElementById('guestName');
    const guestCountInput = document.getElementById('guestCount');
    const decreaseBtn = document.getElementById('decreaseBtn');
    const increaseBtn = document.getElementById('increaseBtn');
    const attendYes = document.getElementById('attendYes');
    const attendNo = document.getElementById('attendNo');
    const whatsappBtn = document.getElementById('whatsappBtn');
    
    if (!whatsappBtn) return;
    
    // IMPORTANTE: Reemplaza este número con el número de WhatsApp real
    // Formato internacional sin +, espacios ni guiones
    // Ejemplo: 521234567890 (México), 34612345678 (España), 5491112345678 (Argentina)
    const WHATSAPP_NUMBER = '573008014847'; // ⚠️ CAMBIAR POR EL NÚMERO REAL
    
    let guestCount = 0;
    
    // Contador de invitados
    function updateCounter() {
        guestCountInput.value = guestCount;
        decreaseBtn.disabled = guestCount === 0;
        increaseBtn.disabled = guestCount === 5;
        
        // Reinicializar iconos
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            if (guestCount > 0) {
                guestCount--;
                updateCounter();
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }
            }
        });
    }
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            if (guestCount < 5) {
                guestCount++;
                updateCounter();
                if ('vibrate' in navigator) {
                    navigator.vibrate(20);
                }
            }
        });
    }
    
    // Enviar confirmación por WhatsApp
    whatsappBtn.addEventListener('click', () => {
        const name = guestNameInput.value.trim();
        const companions = parseInt(guestCountInput.value);
        const willAttend = attendYes.checked;
        
        // Validar nombre
        if (!name) {
            // Feedback visual
            guestNameInput.style.borderColor = '#ff6b6b';
            guestNameInput.focus();
            
            if ('vibrate' in navigator) {
                navigator.vibrate([100, 50, 100]);
            }
            
            setTimeout(() => {
                guestNameInput.style.borderColor = '';
            }, 2000);
            
            return;
        }
        
        // Construir el mensaje
        let message = `Confirmación XV Años - Marceline\n\n`;
        message += `Nombre: ${name}\n`;
        
        if (willAttend) {
            const totalGuests = companions + 1;
            message += `Asistencia: Confirmo mi asistencia\n`;
            message += `Total de personas: ${totalGuests} ${totalGuests === 1 ? 'persona' : 'personas'}`;
            
            if (companions > 0) {
                message += `\n   (Yo + ${companions} ${companions === 1 ? 'acompañante' : 'acompañantes'})`;
            }
            
            message += `\n\n¡Nos vemos el 21 de Marzo!`;
        } else {
            message += `Asistencia: Lamentablemente no podré asistir\n\n`;
            message += `Muchas gracias por la invitación`;
        }
        
        // Codificar el mensaje para URL
        const encodedMessage = encodeURIComponent(message);
        
        // Crear URL de WhatsApp
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        // Feedback táctil
        if ('vibrate' in navigator) {
            navigator.vibrate(50);
        }
        
        // Abrir WhatsApp
        window.open(whatsappURL, '_blank');
    });
    
    // Reinicializar iconos de Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Actualizar iconos cuando cambian los radio buttons
    const radioInputs = document.querySelectorAll('input[name="attendance"]');
    radioInputs.forEach(radio => {
        radio.addEventListener('change', () => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    });
    
    // Inicializar contador
    updateCounter();
}

// Inicializar RSVP
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRSVP);
} else {
    initRSVP();
}

// Reproductor de Música Flotante
function initMusicPlayer() {
    const musicToggle = document.getElementById('musicToggle');
    const musicInfo = document.getElementById('musicInfo');
    const musicInfoClose = document.getElementById('musicInfoClose');
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    if (!musicToggle || !backgroundMusic) return;
    
    let isPlaying = false;
    let hasInteracted = false;
    
    // Configuración
    const AUTO_SHOW_INFO_DURATION = 3000; // 3 segundos
    let infoTimeout;
    
    // Función para reproducir música
    function playMusic() {
        const playPromise = backgroundMusic.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    isPlaying = true;
                    musicToggle.classList.add('playing');
                    musicToggle.classList.remove('loading');
                    
                    // Mostrar info automáticamente la primera vez
                    if (!hasInteracted && musicInfo) {
                        showMusicInfo();
                    }
                })
                .catch(error => {
                    console.log('Error al reproducir música:', error);
                    musicToggle.classList.remove('loading');
                });
        }
    }
    
    // Función para pausar música
    function pauseMusic() {
        backgroundMusic.pause();
        isPlaying = false;
        musicToggle.classList.remove('playing');
        hideMusicInfo();
    }
    
    // Función para mostrar info de la canción
    function showMusicInfo() {
        if (musicInfo) {
            musicInfo.classList.add('show');
            
            // Ocultar automáticamente después de un tiempo
            clearTimeout(infoTimeout);
            infoTimeout = setTimeout(() => {
                hideMusicInfo();
            }, AUTO_SHOW_INFO_DURATION);
        }
    }
    
    // Función para ocultar info de la canción
    function hideMusicInfo() {
        if (musicInfo) {
            musicInfo.classList.remove('show');
            clearTimeout(infoTimeout);
        }
    }
    
    // Toggle reproducción
    musicToggle.addEventListener('click', () => {
        hasInteracted = true;
        
        // Feedback táctil
        if ('vibrate' in navigator) {
            navigator.vibrate(30);
        }
        
        if (isPlaying) {
            pauseMusic();
        } else {
            musicToggle.classList.add('loading');
            playMusic();
        }
    });
    
    // Cerrar panel de info
    if (musicInfoClose) {
        musicInfoClose.addEventListener('click', (e) => {
            e.stopPropagation();
            hideMusicInfo();
            
            if ('vibrate' in navigator) {
                navigator.vibrate(20);
            }
        });
    }
    
    // Mostrar info al hacer click en el botón si ya está reproduciendo
    musicToggle.addEventListener('click', () => {
        if (isPlaying && hasInteracted && musicInfo) {
            // Si ya está reproduciendo, mostrar info
            if (!musicInfo.classList.contains('show')) {
                showMusicInfo();
            }
        }
    });
    
    // Ajustar volumen
    backgroundMusic.volume = 0.4; // 40% de volumen por defecto
    
    // Fade in del volumen al reproducir
    backgroundMusic.addEventListener('play', () => {
        let vol = 0;
        backgroundMusic.volume = 0;
        
        const fadeIn = setInterval(() => {
            if (vol < 0.4) {
                vol += 0.05;
                backgroundMusic.volume = vol;
            } else {
                backgroundMusic.volume = 0.4;
                clearInterval(fadeIn);
            }
        }, 100);
    });
    
    // Fade out del volumen al pausar
    function fadeOutAndPause() {
        let vol = backgroundMusic.volume;
        
        const fadeOut = setInterval(() => {
            if (vol > 0.05) {
                vol -= 0.05;
                backgroundMusic.volume = vol;
            } else {
                backgroundMusic.volume = 0.4; // Restaurar para la próxima vez
                backgroundMusic.pause();
                clearInterval(fadeOut);
            }
        }, 100);
    }
    
    // Manejar errores de carga
    backgroundMusic.addEventListener('error', (e) => {
        console.error('Error al cargar el audio:', e);
        musicToggle.classList.remove('loading');
        musicToggle.style.opacity = '0.5';
        musicToggle.style.cursor = 'not-allowed';
    });
    
    // Cuando el audio esté listo
    backgroundMusic.addEventListener('canplaythrough', () => {
        musicToggle.classList.remove('loading');
    });
    
    // Reinicializar iconos de Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Auto-play opcional (comentado por políticas de navegadores)
    // Nota: La mayoría de navegadores bloquean auto-play sin interacción del usuario
    /*
    window.addEventListener('load', () => {
        setTimeout(() => {
            playMusic();
        }, 2000);
    });
    */
}

// Inicializar reproductor de música
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMusicPlayer);
} else {
    initMusicPlayer();
}