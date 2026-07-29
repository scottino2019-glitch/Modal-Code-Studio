import React, { useState } from 'react';
import { X, Copy, Check, Terminal, FileCode, ExternalLink } from 'lucide-react';

interface SnippetModalProps {
  isOpen: boolean;
  onClose: () => void;
  html: string;
  css: string;
  js: string;
  templateTitle: string;
}

export const SnippetModal: React.FC<SnippetModalProps> = ({
  isOpen,
  onClose,
  html,
  css,
  js,
  templateTitle
}) => {
  const [copiedStep, setCopiedStep] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'single' | 'multi'>('single');

  if (!isOpen) return null;

  const handleCopy = (text: string, stepId: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedStep(stepId);
      setTimeout(() => setCopiedStep(null), 2000);
    });
  };

  const triggerButtonSnippet = `<button onclick="triggerModalOpen()" class="btn-open-modal">
  Apri Modal
</button>`;

  const fullStandaloneSnippet = `<!-- 1. DIPENDENZE OPZIONALI (Includi se il tuo HTML usa classi Tailwind) -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- 2. STILI CSS MODAL -->
<style>
/* Stile Pulsante di Attivazione */
.btn-open-modal {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background-color: #0f172a;
  color: #ffffff;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.btn-open-modal:hover {
  background-color: #1e293b;
}

${css}
</style>

<!-- 3. STRUTTURA HTML MODAL -->
${html}

<!-- 4. PULSANTE DI ATTIVAZIONE -->
<button onclick="triggerModalOpen()" class="btn-open-modal">
  Apri Modal
</button>

<!-- 5. SCRIPT JAVASCRIPT MODAL -->
<script>
  function triggerModalOpen() {
    if (typeof window.openWebsiteModal === 'function') window.openWebsiteModal();
    else if (typeof window.openLightboxModal === 'function') window.openLightboxModal(0);
    else if (typeof window.openVideoModal === 'function') window.openVideoModal();
    else if (typeof window.openCustomHtmlModal === 'function') window.openCustomHtmlModal();
    else {
      const modal = document.querySelector('.modal-overlay, .lightbox-overlay, .video-overlay');
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  }

${js}
</script>`;

  const multiModalGuideSnippet = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Esempio Pagina con Più Modal</title>
  
  <style>
    /* STILI COMUNI E PULSANTI */
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background-color: #f8fafc;
      padding: 3rem 1rem;
      text-align: center;
      color: #0f172a;
    }
    
    .btn-group {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
      margin-top: 2rem;
    }

    .btn-open {
      padding: 12px 24px;
      background-color: #0f172a;
      color: #ffffff;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      transition: background-color 0.2s;
    }
    .btn-open:hover { background-color: #1e293b; }
    .btn-open.secondary { background-color: #2563eb; }
    .btn-open.secondary:hover { background-color: #1d4ed8; }

    /* CSS BASE MODAL OVERLAY (Condiviso) */
    .modal-overlay {
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center;
      padding: 1rem; z-index: 9999;
      opacity: 0; visibility: hidden;
      transition: opacity 0.3s ease, visibility 0.3s ease;
    }
    .modal-overlay.active {
      opacity: 1; visibility: visible;
    }

    .modal-box {
      background: #ffffff;
      border-radius: 16px;
      width: 100%; max-width: 600px;
      padding: 1.5rem;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
      text-align: left;
    }
  </style>
</head>
<body>

  <h1>PAGINA CON PIÙ MODAL INTEGRATI</h1>
  <p>Clicca sui pulsanti in basso per aprire modal differenti della stessa pagina:</p>

  <!-- PULSANTI DI ATTIVAZIONE -->
  <div class="btn-group">
    <button onclick="openModal('modal-1')" class="btn-open">🌐 Apri Modal Primo (Sito Web)</button>
    <button onclick="openModal('modal-2')" class="btn-open secondary">📄 Apri Modal Secondo (Scheda Informazioni)</button>
  </div>

  <!-- PRIMO MODAL (ID: modal-1) -->
  <div id="modal-1" class="modal-overlay">
    <div class="modal-box">
      <h3 style="margin-top:0">🌐 Primo Modal: Sito / iFrame</h3>
      <p>Questo è il contenuto del primo modal.</p>
      <iframe src="https://www.openstreetmap.org/export/embed.html" style="width:100%; height:200px; border:none; border-radius:8px"></iframe>
      <div style="margin-top:1.5rem; text-align:right;">
        <button onclick="closeModal('modal-1')" class="btn-open" style="background:#64748b">Chiudi Primo Modal</button>
      </div>
    </div>
  </div>

  <!-- SECONDO MODAL (ID: modal-2) -->
  <div id="modal-2" class="modal-overlay">
    <div class="modal-box">
      <h3 style="margin-top:0">📄 Secondo Modal: Scheda Personalizzata</h3>
      <p>Questo è il contenuto del secondo modal completamente indipendente dal primo.</p>
      <div style="margin-top:1.5rem; text-align:right;">
        <button onclick="closeModal('modal-2')" class="btn-open" style="background:#64748b">Chiudi Secondo Modal</button>
      </div>
    </div>
  </div>

  <!-- JAVASCRIPT GESTIONE UNIFORMATA MODAL -->
  <script>
    // Apri un modal qualsiasi specificando il suo ID univoco
    function openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }

    // Chiudi un modal specificando il suo ID
    function closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    }

    // Chiudi al click sullo sfondo trasparente
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', function(e) {
        if (e.target === this) {
          this.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    // Chiudi con il tasto ESC
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
          modal.classList.remove('active');
        });
        document.body.style.overflow = '';
      }
    });
  </script>

</body>
</html>`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-gray-900">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 text-black rounded-xl border border-gray-200">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-black tracking-tight">Codice di Integrazione Sito Web</h3>
              <p className="text-xs text-gray-500">
                Incolla questo codice puro in qualsiasi pagina web per attivare il modal
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-6 pt-3 gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('single')}
            className={`pb-3 px-3 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'single'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Modal Singolo (Codice Corrente)</span>
          </button>
          <button
            onClick={() => setActiveTab('multi')}
            className={`pb-3 px-3 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'multi'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-indigo-600'
            }`}
          >
            <ExternalLink className="w-4 h-4" />
            <span>Guida Più Modal Nella Stessa Pagina</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {activeTab === 'single' ? (
            <>
              {/* Complete Snippet */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-black text-xs uppercase tracking-wider">
                    <FileCode className="w-4 h-4 text-black" />
                    <span>Codice Completo Standalone (Incolla Tutto)</span>
                  </div>
                  <button
                    onClick={() => handleCopy(fullStandaloneSnippet, 'full')}
                    className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                      copiedStep === 'full'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-black hover:bg-gray-800 text-white'
                    }`}
                  >
                    {copiedStep === 'full' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedStep === 'full' ? 'Copiato!' : 'Copia Tutto'}</span>
                  </button>
                </div>
                <pre className="bg-[#1e1e1e] p-3 rounded-lg text-xs font-mono text-emerald-400 max-h-56 overflow-y-auto border border-gray-800 whitespace-pre-wrap">
                  {fullStandaloneSnippet}
                </pre>
              </div>

              {/* Step 1: Trigger Button */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs uppercase tracking-wider text-gray-700">
                    Pulsante HTML di Attivazione
                  </span>
                  <button
                    onClick={() => handleCopy(triggerButtonSnippet, 'trigger')}
                    className="text-xs font-bold text-black hover:underline flex items-center gap-1"
                  >
                    {copiedStep === 'trigger' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedStep === 'trigger' ? 'Copiato!' : 'Copia Pulsante'}</span>
                  </button>
                </div>
                <pre className="bg-[#1e1e1e] p-3 rounded-lg text-xs font-mono text-emerald-400 border border-gray-800">
                  {triggerButtonSnippet}
                </pre>
              </div>
            </>
          ) : (
            <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="font-bold text-indigo-900 text-xs uppercase tracking-wider">
                  💡 Come Avere Più Modal Contemporaneamente
                </div>
                <button
                  onClick={() => handleCopy(multiModalGuideSnippet, 'multi')}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                    copiedStep === 'multi'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {copiedStep === 'multi' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedStep === 'multi' ? 'Copiato!' : 'Copia Esempio Multi-Modal'}</span>
                </button>
              </div>
              <p className="text-xs text-indigo-950 leading-relaxed">
                Ogni tipologia di modal usa un **ID univoco** ed una **funzione JavaScript specifica**.
                Puoi inserire più modal nella stessa pagina senza che interferiscano tra loro!
              </p>
              <pre className="bg-[#1e1e1e] p-3 rounded-lg text-xs font-mono text-sky-300 max-h-72 overflow-y-auto border border-gray-800 whitespace-pre-wrap">
                {multiModalGuideSnippet}
              </pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-black hover:bg-gray-800 text-white font-bold text-xs rounded-lg transition"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
};
