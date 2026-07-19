/**
 Funcionalidades para Villa Olímpica
 */

// Con esto se espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {

    // 1. BOTONES "AGREGAR" EN MÁS VENDIDOS
    
    const botonesAgregar = document.querySelectorAll('.btn-add');

    botonesAgregar.forEach(function (boton) {
        boton.addEventListener('click', function (e) {
            // Prevenir comportamiento por defecto
            e.preventDefault();

            // Obtener el nombre del producto desde el atributo data-producto
            const producto = this.getAttribute('data-producto') || 'Producto';

            // Mostrar un mensaje de confirmación
            alert('✅ ¡' + producto + ' ha sido agregado al carrito!');

            // Opcional: cambiar estilo del botón para feedback visual
            this.textContent = '✓ Agregado';
            this.style.backgroundColor = '#2e7d32'; // Verde
            this.style.cursor = 'default';

            // Restaurar el botón después de 2 segundos (opcional)
            setTimeout(() => {
                this.textContent = 'Agregar';
                this.style.backgroundColor = '#0a2a4a';
            }, 2000);
        });
    });

   
    // 2. PARA RESALTAR EL ENLACE ACTIVO EN EL MENÚ
    
    // Obtener la URL actual de la página
    const currentPage = window.location.pathname.split('/').pop();

    // Seleccionar todos los enlaces del menú
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(function (link) {
        // Obtener el nombre del archivo del enlace (si tiene)
        const linkHref = link.getAttribute('href');

        // Si el enlace es "#" o está vacío, no hacer nada
        if (!linkHref || linkHref === '#') return;

        // Si el enlace apunta a la página actual, agregar clase 'active'
        if (linkHref === currentPage) {
            link.classList.add('active');
        }
    });



    console.log('✅ Villa Olímpica - Script cargado correctamente.');
});