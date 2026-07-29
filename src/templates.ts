import { ModalTemplate } from './types';

export const TEMPLATES: ModalTemplate[] = [
  {
    id: 'website-iframe',
    title: '🌐 Sito Web & iFrame Embed',
    category: 'siti',
    categoryLabel: 'Sito Web',
    description: 'Modal responsive per incorporare qualsiasi sito web o pagina tramite iFrame con loader e controlli.',
    iconName: 'Globe',
    html: `<!-- Modal per Sito Web / iFrame -->
<div id="website-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <div class="modal-container modal-lg">
    <!-- Modal Header -->
    <div class="modal-header">
      <div class="modal-title-group">
        <span class="modal-badge">Sito Web</span>
        <h3 id="modal-title" class="modal-title">Anteprima Sito Incorporato</h3>
      </div>
      <div class="modal-actions">
        <button id="modal-refresh" class="btn-icon" title="Ricarica iFrame">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
        </button>
        <a id="modal-external-link" href="https://www.openstreetmap.org/export/embed.html" target="_blank" rel="noopener" class="btn-icon" title="Apri in nuova scheda">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
        </a>
        <button id="modal-close-btn" class="btn-close" onclick="closeWebsiteModal()" aria-label="Chiudi Modal">&times;</button>
      </div>
    </div>

    <!-- Modal Body con Loader & iFrame -->
    <div class="modal-body modal-iframe-body">
      <div id="iframe-loader" class="iframe-spinner">
        <div class="spinner"></div>
        <span>Caricamento sito in corso...</span>
      </div>
      <iframe 
        id="modal-iframe" 
        src="https://www.openstreetmap.org/export/embed.html?bbox=12.4,41.8,12.6,42.0&layer=mapnik" 
        title="Anteprima Mappa Sito"
        frameborder="0"
        allowfullscreen>
      </iframe>
    </div>

    <!-- Modal Footer -->
    <div class="modal-footer">
      <span class="modal-footer-text">🔒 Connessione protetta via iFrame Sandbox</span>
      <button class="btn btn-secondary" onclick="closeWebsiteModal()">Chiudi Modal</button>
    </div>
  </div>
</div>`,
    css: `/* CSS del Modal Sito Web */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 9999;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.modal-container {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 960px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  transform: scale(0.95) translateY(10px);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-overlay.active .modal-container {
  transform: scale(1) translateY(0);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.modal-title-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.modal-badge {
  background: #e0e7ff;
  color: #4338ca;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.modal-title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: #0f172a;
}

.modal-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-icon {
  background: transparent;
  border: 1px solid #cbd5e1;
  color: #475569;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  text-decoration: none;
}

.btn-icon:hover {
  background: #f1f5f9;
  color: #0f172a;
  border-color: #94a3b8;
}

.btn-close {
  background: transparent;
  border: none;
  font-size: 1.75rem;
  line-height: 1;
  color: #64748b;
  cursor: pointer;
  padding: 0 0.5rem;
  transition: color 0.2s;
}

.btn-close:hover {
  color: #ef4444;
}

.modal-iframe-body {
  position: relative;
  height: 520px;
  background: #0f172a;
}

.iframe-spinner {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  background: #f8fafc;
  color: #64748b;
  font-size: 0.875rem;
  z-index: 2;
  transition: opacity 0.3s ease;
}

.iframe-spinner.hidden {
  opacity: 0;
  pointer-events: none;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #cbd5e1;
  border-top-color: #4f46e5;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

#modal-iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.modal-footer {
  padding: 0.875rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
}

.modal-footer-text {
  font-size: 0.8125rem;
  color: #64748b;
}

.btn {
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary {
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #cbd5e1;
}

.btn-secondary:hover {
  background: #e2e8f0;
}`,
    js: `// Codice JavaScript per gestione Modal Sito Web
function openWebsiteModal() {
  var modal = document.getElementById('website-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeWebsiteModal() {
  var modal = document.getElementById('website-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Esporta su window immediatamente
window.openWebsiteModal = openWebsiteModal;
window.closeWebsiteModal = closeWebsiteModal;
window.triggerModalOpen = openWebsiteModal;

function initWebsiteModal() {
  var modal = document.getElementById('website-modal');
  if (!modal) return;

  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeWebsiteModal();
  });

  var iframe = document.getElementById('modal-iframe');
  var loader = document.getElementById('iframe-loader');
  var refreshBtn = document.getElementById('modal-refresh');

  if (iframe && loader) {
    iframe.addEventListener('load', function() {
      loader.classList.add('hidden');
    });
    if (refreshBtn) {
      refreshBtn.addEventListener('click', function() {
        loader.classList.remove('hidden');
        iframe.src = iframe.src;
      });
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWebsiteModal);
} else {
  initWebsiteModal();
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeWebsiteModal();
});`
  },
  {
    id: 'image-gallery-lightbox',
    title: '🖼️ Galleria Foto & Lightbox',
    category: 'immagini',
    categoryLabel: 'Galleria Foto',
    description: 'Lightbox fotografico ad alta definizione con zoom, miniature, contatore e tasti freccia.',
    iconName: 'Image',
    html: `<!-- Lightbox Galleria Immagini -->
<div id="lightbox-modal" class="lightbox-overlay" role="dialog" aria-modal="true" aria-label="Galleria Foto">
  <button id="lightbox-close" class="lightbox-btn-close" onclick="closeLightboxModal()" aria-label="Chiudi Lightbox">&times;</button>
  
  <div class="lightbox-content">
    <div class="lightbox-main">
      <button id="lightbox-prev" class="lightbox-nav-btn prev" aria-label="Immagine precedente">&#10094;</button>
      
      <div class="lightbox-image-wrapper">
        <img id="lightbox-img" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80" alt="Paesaggio Naturale" />
      </div>
      
      <button id="lightbox-next" class="lightbox-nav-btn next" aria-label="Immagine successiva">&#10095;</button>
    </div>

    <!-- Barra Dettagli e Contatore -->
    <div class="lightbox-footer">
      <div class="lightbox-info">
        <h4 id="lightbox-caption">Paesaggio Naturale al Tramonto</h4>
        <span id="lightbox-counter">1 di 4</span>
      </div>
      <div class="lightbox-actions">
        <button id="lightbox-zoom" class="btn-lightbox-action">🔍 Zoom</button>
        <a id="lightbox-download" href="https://images.unsplash.com/photo-1506744038136-46273834b3fb" target="_blank" class="btn-lightbox-action">📥 Scarica</a>
      </div>
    </div>

    <!-- Miniature -->
    <div class="lightbox-thumbnails" id="lightbox-thumbnails-container">
      <button class="thumb-item active" data-index="0" data-src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80" data-caption="Paesaggio Naturale al Tramonto">
        <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=150&auto=format&fit=crop&q=80" alt="Thumb 1" />
      </button>
      <button class="thumb-item" data-index="1" data-src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1200&auto=format&fit=crop&q=80" data-caption="Foresta di pini e montagne innevate">
        <img src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=150&auto=format&fit=crop&q=80" alt="Thumb 2" />
      </button>
      <button class="thumb-item" data-index="2" data-src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80" data-caption="Nebbia mattutina tra le colline verdi">
        <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=150&auto=format&fit=crop&q=80" alt="Thumb 3" />
      </button>
      <button class="thumb-item" data-index="3" data-src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200&auto=format&fit=crop&q=80" data-caption="Canyon stellato di notte">
        <img src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=150&auto=format&fit=crop&q=80" alt="Thumb 4" />
      </button>
    </div>
  </div>
</div>`,
    css: `/* CSS Lightbox Galleria */
.lightbox-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(10, 10, 12, 0.92);
  backdrop-filter: blur(12px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.lightbox-overlay.active {
  opacity: 1;
  visibility: visible;
}

.lightbox-btn-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-size: 2rem;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.2s;
}

.lightbox-btn-close:hover {
  background: rgba(239, 68, 68, 0.8);
  border-color: #ef4444;
}

.lightbox-content {
  width: 90%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.lightbox-main {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 480px;
}

.lightbox-image-wrapper {
  max-width: 100%;
  max-height: 65vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
}

.lightbox-image-wrapper img {
  max-width: 100%;
  max-height: 65vh;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.lightbox-image-wrapper img.zoomed {
  transform: scale(1.6);
  cursor: zoom-out;
}

.lightbox-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: white;
  font-size: 1.5rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
}

.lightbox-nav-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.lightbox-nav-btn.prev { left: -1rem; }
.lightbox-nav-btn.next { right: -1rem; }

.lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: white;
  padding: 0 0.5rem;
}

.lightbox-info h4 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.lightbox-info span {
  font-size: 0.85rem;
  color: #a1a1aa;
}

.lightbox-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-lightbox-action {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s;
}

.btn-lightbox-action:hover {
  background: rgba(255, 255, 255, 0.25);
}

.lightbox-thumbnails {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 0.5rem;
}

.thumb-item {
  background: none;
  border: 2px solid transparent;
  padding: 0;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  opacity: 0.5;
  transition: all 0.2s;
}

.thumb-item.active, .thumb-item:hover {
  opacity: 1;
  border-color: #6366f1;
}

.thumb-item img {
  width: 64px;
  height: 48px;
  object-fit: cover;
  display: block;
}`,
    js: `// JavaScript Lightbox Galleria
var currentLightboxIndex = 0;

function openLightboxModal(index) {
  if (typeof index !== 'number') index = 0;
  currentLightboxIndex = index;
  var modal = document.getElementById('lightbox-modal');
  if (modal) {
    updateLightboxImage();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightboxModal() {
  var modal = document.getElementById('lightbox-modal');
  var imgEl = document.getElementById('lightbox-img');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (imgEl) {
    imgEl.classList.remove('zoomed');
  }
}

function updateLightboxImage() {
  var thumbs = document.querySelectorAll('.thumb-item');
  var imgEl = document.getElementById('lightbox-img');
  var captionEl = document.getElementById('lightbox-caption');
  var counterEl = document.getElementById('lightbox-counter');
  var downloadEl = document.getElementById('lightbox-download');

  if (!thumbs.length || !imgEl) return;
  if (currentLightboxIndex < 0) currentLightboxIndex = thumbs.length - 1;
  if (currentLightboxIndex >= thumbs.length) currentLightboxIndex = 0;

  var activeThumb = thumbs[currentLightboxIndex];
  var src = activeThumb.getAttribute('data-src') || '';
  var caption = activeThumb.getAttribute('data-caption') || '';

  imgEl.src = src;
  if (captionEl) captionEl.textContent = caption;
  if (counterEl) counterEl.textContent = (currentLightboxIndex + 1) + ' di ' + thumbs.length;
  if (downloadEl) downloadEl.href = src;

  thumbs.forEach(function(t, i) {
    t.classList.toggle('active', i === currentLightboxIndex);
  });
  imgEl.classList.remove('zoomed');
}

window.openLightboxModal = openLightboxModal;
window.closeLightboxModal = closeLightboxModal;
window.triggerModalOpen = openLightboxModal;

function initLightboxModal() {
  var modal = document.getElementById('lightbox-modal');
  if (!modal) return;

  var prevBtn = document.getElementById('lightbox-prev');
  var nextBtn = document.getElementById('lightbox-next');
  var zoomBtn = document.getElementById('lightbox-zoom');
  var imgEl = document.getElementById('lightbox-img');
  var thumbs = document.querySelectorAll('.thumb-item');

  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      currentLightboxIndex--;
      updateLightboxImage();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      currentLightboxIndex++;
      updateLightboxImage();
    });
  }

  if (zoomBtn && imgEl) {
    zoomBtn.addEventListener('click', function() {
      imgEl.classList.toggle('zoomed');
    });
  }

  thumbs.forEach(function(thumb) {
    thumb.addEventListener('click', function() {
      currentLightboxIndex = parseInt(thumb.getAttribute('data-index') || '0', 10);
      updateLightboxImage();
    });
  });

  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeLightboxModal();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLightboxModal);
} else {
  initLightboxModal();
}

document.addEventListener('keydown', function(e) {
  var modal = document.getElementById('lightbox-modal');
  if (!modal || !modal.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightboxModal();
  if (e.key === 'ArrowLeft') {
    currentLightboxIndex--;
    updateLightboxImage();
  }
  if (e.key === 'ArrowRight') {
    currentLightboxIndex++;
    updateLightboxImage();
  }
});`
  },
  {
    id: 'video-lightbox-player',
    title: '🎥 Video Player Lightbox',
    category: 'video',
    categoryLabel: 'Video Player',
    description: 'Lightbox cinematografico a tutto schermo per video YouTube con pausa automatica alla chiusura.',
    iconName: 'Video',
    html: `<!-- Lightbox Video Player -->
<div id="video-modal" class="video-overlay" role="dialog" aria-modal="true" aria-label="Riproduttore Video">
  <div class="video-container">
    <button class="video-close" onclick="closeVideoModal()" aria-label="Chiudi Video">&times;</button>
    
    <div class="video-wrapper">
      <iframe 
        id="video-frame" 
        src="https://www.youtube-nocookie.com/embed/5qap5aO4i9A?autoplay=0&rel=0" 
        title="Video Player Lightbox" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
      </iframe>
    </div>
  </div>
</div>`,
    css: `/* CSS Video Lightbox */
.video-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.92);
  backdrop-filter: blur(12px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.video-overlay.active {
  opacity: 1;
  visibility: visible;
}

.video-container {
  width: 90%;
  max-width: 960px;
  position: relative;
}

.video-close {
  position: absolute;
  top: -44px;
  right: 0;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 2.5rem;
  line-height: 1;
  cursor: pointer;
  transition: color 0.2s;
}

.video-close:hover {
  color: #ef4444;
}

.video-wrapper {
  position: relative;
  padding-bottom: 56.25%; /* Rapporto 16:9 */
  height: 0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
  background: #000000;
}

.video-wrapper iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}`,
    js: `// JavaScript Video Lightbox
function openVideoModal() {
  var modal = document.getElementById('video-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoModal() {
  var modal = document.getElementById('video-modal');
  var iframe = document.getElementById('video-frame');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (iframe) {
    var src = iframe.src;
    iframe.src = src;
  }
}

window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
window.triggerModalOpen = openVideoModal;

function initVideoModal() {
  var modal = document.getElementById('video-modal');
  if (!modal) return;

  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeVideoModal();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initVideoModal);
} else {
  initVideoModal();
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeVideoModal();
});`
  },
  {
    id: 'custom-html-modal',
    title: '📄 Modal HTML Personalizzabile (Contenitore Generico)',
    category: 'custom_html',
    categoryLabel: 'HTML Completo',
    description: 'Contenitore modal universale in cui inserire qualsiasi codice HTML (testi, form, tabelle, immagini o elementi grafici).',
    iconName: 'Code',
    html: `<!-- Modal con HTML Completo Personalizzabile -->
<div id="custom-html-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="custom-modal-title">
  <div class="modal-container modal-custom-box">
    
    <!-- Modal Header -->
    <div class="modal-header">
      <div class="modal-title-group">
        <span class="modal-tag">HTML5 Puro</span>
        <h2 id="custom-modal-title" class="modal-title">Incolla qui il tuo HTML</h2>
      </div>
      <button class="btn-close" onclick="closeCustomHtmlModal()" aria-label="Chiudi Modal">&times;</button>
    </div>

    <!-- Modal Body (Punto di inserimento HTML personalizzato) -->
    <div class="modal-body custom-modal-body">
      
      <!-- Sezione Testo Informativo -->
      <div class="content-section">
        <h3>Contenuto HTML Totalmente Personalizzabile</h3>
        <p>
          Questo contenitore modal accetta qualsiasi struttura HTML valida. Puoi modificare questo codice dall'editor
          per inserire testi, form di contatto, immagini, liste o componenti interattivi.
        </p>
      </div>

      <!-- Esempio Form HTML -->
      <form class="demo-form" onsubmit="event.preventDefault(); alert('Modulo inviato!'); closeCustomHtmlModal();">
        <div class="form-field">
          <label for="input-nome">Nome e Cognome</label>
          <input type="text" id="input-nome" class="form-input" placeholder="Es. Mario Rossi" required />
        </div>

        <div class="form-field">
          <label for="input-email">Indirizzo Email</label>
          <input type="email" id="input-email" class="form-input" placeholder="mario@esempio.it" required />
        </div>

        <div class="form-field">
          <label for="input-messaggio">Messaggio o Note</label>
          <textarea id="input-messaggio" class="form-input" rows="3" placeholder="Scrivi qui..."></textarea>
        </div>

        <div class="form-callout">
          💡 Puoi sostituire completamente questo modulo con il tuo codice HTML personale.
        </div>

        <button type="submit" class="btn-submit">Invia Modulo</button>
      </form>

    </div>

    <!-- Modal Footer -->
    <div class="modal-footer">
      <span class="footer-status">✓ Markup HTML Modificabile</span>
      <div class="footer-btns">
        <button class="btn btn-secondary" onclick="closeCustomHtmlModal()">Annulla</button>
        <button class="btn btn-primary" onclick="closeCustomHtmlModal()">Conferma</button>
      </div>
    </div>

  </div>
</div>`,
    css: `/* CSS del Modal HTML Personalizzabile */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 9999;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.modal-custom-box {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  transform: scale(0.95) translateY(10px);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-overlay.active .modal-custom-box {
  transform: scale(1) translateY(0);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.modal-title-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.modal-tag {
  background: #10b981;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.modal-title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: #0f172a;
}

.btn-close {
  background: transparent;
  border: none;
  font-size: 1.75rem;
  line-height: 1;
  color: #64748b;
  cursor: pointer;
  padding: 0 0.5rem;
  transition: color 0.2s;
}

.btn-close:hover {
  color: #ef4444;
}

.custom-modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-height: 65vh;
}

.content-section h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
}

.content-section p {
  margin: 0;
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.5;
}

.demo-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #f8fafc;
  padding: 1.25rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-field label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #334155;
}

.form-input {
  width: 100%;
  padding: 0.6rem 0.8rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.875rem;
  color: #0f172a;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #ffffff;
}

.form-input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}

.form-callout {
  font-size: 0.8rem;
  color: #2563eb;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
}

.btn-submit {
  background: #0f172a;
  color: #ffffff;
  font-weight: 600;
  padding: 0.65rem;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-submit:hover {
  background: #1e293b;
}

.modal-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
}

.footer-status {
  font-size: 0.8rem;
  color: #10b981;
  font-weight: 600;
}

.footer-btns {
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary {
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #cbd5e1;
}

.btn-secondary:hover {
  background: #e2e8f0;
}

.btn-primary {
  background: #0f172a;
  color: #ffffff;
  border: none;
}

.btn-primary:hover {
  background: #1e293b;
}`,
    js: `// Codice JavaScript per Modal HTML Personalizzabile
function openCustomHtmlModal() {
  var modal = document.getElementById('custom-html-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCustomHtmlModal() {
  var modal = document.getElementById('custom-html-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

window.openCustomHtmlModal = openCustomHtmlModal;
window.closeCustomHtmlModal = closeCustomHtmlModal;
window.triggerModalOpen = openCustomHtmlModal;

function initCustomHtmlModal() {
  var modal = document.getElementById('custom-html-modal');
  if (!modal) return;

  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeCustomHtmlModal();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCustomHtmlModal);
} else {
  initCustomHtmlModal();
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeCustomHtmlModal();
});`
  }
];
