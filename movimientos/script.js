// Escucha clics en todo el documento
document.addEventListener('click', function(e){
  // Busca si el clic fue en un botón con clase .btn-comprar
  const btn = e.target.closest('.btn-comprar');
  if(!btn) return; // Si no es, sale de la función
  
  // Obtiene la tarjeta padre del botón
  const card = btn.closest('.jugo-card, .jugo-card-secundario');
  
  // Extrae el nombre y descripción del jugo
  const nombre = btn.dataset.nombre || card.querySelector('.jugo-nombre')?.textContent || '';
  const desc = btn.dataset.desc || card.querySelector('.jugo-descripcion')?.textContent || '';
  
  // Obtiene el elemento de imagen
  const imgEl = card.querySelector('.jugo-imagen');
  
  // Extrae la URL de la imagen de fondo
  let bg = window.getComputedStyle(imgEl).backgroundImage;
  if(bg && bg !== 'none'){
    const m = bg.match(/url\(["']?(.*?)["']?\)/);
    bg = m ? m[1] : '';
  } else {
    bg = '';
  }

  // Crea un ID único para cada apartado
  const idApartado = 'jugo-' + nombre.toLowerCase().replace(/\s+/g, '-');
  
  // Crea el contenedor del nuevo apartado
  const apartado = document.createElement('section');
  apartado.id = idApartado;
  apartado.className = 'apartado-jugo';
  apartado.innerHTML = `
    <div class="apartado-contenido">
      <button class="btn-volver">← Volver</button>
      <h2>${nombre}</h2>
      <div class="apartado-imagen">
        <img src="${bg}" alt="${nombre}">
      </div>
      <p class="apartado-desc">${desc}</p>
      <button class="btn-comprar-apartado">Agregar al Carrito</button>
    </div>
  `;
  
  // Agrega el apartado al final del body
  document.body.appendChild(apartado);
  
  // Hace scroll suave hacia el apartado
  apartado.scrollIntoView({ behavior: 'smooth', block: 'start' });
  
  // Botón para volver
  apartado.querySelector('.btn-volver').addEventListener('click', function(){
    apartado.remove(); // Elimina el apartado
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Vuelve arriba
  });
  
  // Botón comprar en el apartado
  apartado.querySelector('.btn-comprar-apartado').addEventListener('click', function(){
    alert(`✅ ${nombre} agregado al carrito`);
  });
});

/* ============ FUNCIONALIDAD PARA LAS CAJAS ============ */

// Escucha clics en las cajas de características
document.addEventListener('click', function(e){
  // Busca si el clic fue en una caja de característica
  const caja = e.target.closest('.caja-caracteristica');
  if(!caja) return; // Si no es, sale de la función
  
  // Extrae el título y descripción de la caja
  const titulo = caja.querySelector('h3')?.textContent || 'Característica';
  const descripcion = caja.querySelector('p')?.textContent || '';
  const icono = caja.querySelector('.icono-caja')?.textContent || '✨';
  
  // Crea un ID único para cada detalle
  const idDetalle = 'detalle-' + titulo.toLowerCase().replace(/\s+/g, '-');
  
  // Crea el contenedor modal con más información
  const detalleModal = document.createElement('div');
  detalleModal.id = idDetalle;
  detalleModal.className = 'modal-backdrop';
  detalleModal.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-header">
        <span>${icono} ${titulo}</span>
      </div>
      <div class="modal-body">
        <p><strong>Descripción:</strong></p>
        <p>${descripcion}</p>
        <br>
        <p><strong>Detalles adicionales:</strong></p>
        <p>Esta es una característica importante de nuestro servicio. Nos esforzamos por brindar la mejor experiencia a nuestros clientes con estándares de calidad superiores.</p>
      </div>
      <div class="modal-footer">
        <button class="btn close" id="btnCerrarDetalleModal">Cerrar</button>
        <button class="btn ok" id="btnOkDetalleModal">Entendido</button>
      </div>
    </div>
  `;
  
  // Agrega el modal al body
  document.body.appendChild(detalleModal);
  
  // Mostrar modal con animación
  setTimeout(() => {
    detalleModal.style.display = 'flex';
  }, 10);
  
  // Botón cerrar modal
  detalleModal.querySelector('#btnCerrarDetalleModal').addEventListener('click', function(){
    detalleModal.remove(); // Elimina el modal
  });
  
  // Botón aceptar modal
  detalleModal.querySelector('#btnOkDetalleModal').addEventListener('click', function(){
    alert(`✅ ${titulo} - Gracias por tu interés`);
    detalleModal.remove(); // Elimina el modal
  });
  
  // Cerrar modal al hacer clic fuera del contenido
  detalleModal.addEventListener('click', function(e){
    if(e.target === detalleModal){
      detalleModal.remove(); // Elimina el modal
    }
  });
});

/* ============ FUNCIONALIDAD ADICIONAL ============ */

// Efecto de scroll suave para todos los links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Animación de entrada para las tarjetas
window.addEventListener('load', function(){
  const cards = document.querySelectorAll('.jugo-card, .tarjeta-info, .caja-caracteristica');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
});

// Contador de clics para analytics (opcional)
let contadorClicks = 0;
document.addEventListener('click', function(e){
  if(e.target.closest('.btn-comprar, .btn-comprar-apartado, .caja-caracteristica')){
    contadorClicks++;
    console.log(`📊 Total de interacciones: ${contadorClicks}`);
  }
});

