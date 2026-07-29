import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ViewportMode, MockTheme } from '../types';
import {
  Monitor,
  Tablet,
  Smartphone,
  Play,
  RotateCw,
  ExternalLink,
  Eye,
  Layers,
  Sparkles
} from 'lucide-react';

interface PreviewProps {
  html: string;
  css: string;
  js: string;
  templateId: string;
}

export const Preview: React.FC<PreviewProps> = ({ html, css, js, templateId }) => {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [mockTheme, setMockTheme] = useState<MockTheme>('light');
  const [key, setKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Generate full HTML string to pass into iframe srcdoc
  const fullPreviewHtml = useMemo(() => {
    // Determine target JS function to trigger modal open
    const triggerJsCode = `
      function triggerModalOpen() {
        if (typeof window.openWebsiteModal === 'function') window.openWebsiteModal();
        else if (typeof window.openLightboxModal === 'function') window.openLightboxModal(0);
        else if (typeof window.openVideoModal === 'function') window.openVideoModal();
        else if (typeof window.openCustomHtmlModal === 'function') window.openCustomHtmlModal();
        else {
          // Fallback: search for any modal element
          const modalSelectors = '.modal-overlay, .lightbox-overlay, .video-overlay, [role="dialog"], .modal, [class*="modal"], [id*="modal"]';
          const overlays = document.querySelectorAll(modalSelectors);
          if (overlays.length > 0) {
            overlays.forEach(o => {
              o.classList.add('active');
              o.classList.add('show');
              o.style.opacity = '1';
              o.style.visibility = 'visible';
              o.style.display = 'flex';
            });
            document.body.style.overflow = 'hidden';
          }
        }
      }
    `;

    // Background mock website styling
    let bgStyle = 'background: #f8fafc; color: #0f172a;';
    let mockContentHtml = '';

    if (mockTheme === 'dark') {
      bgStyle = 'background: #090d16; color: #f8fafc;';
      mockContentHtml = `
        <div class="hero-section">
          <span class="badge">PROGETTO TECH</span>
          <h1>Infrastruttura Cloud Next-Gen</h1>
          <p>La piattaforma ultra-veloce per sviluppatori web moderni.</p>
          <button class="trigger-btn" onclick="triggerModalOpen()">🚀 Apri Modal ora</button>
        </div>
      `;
    } else if (mockTheme === 'ecommerce') {
      bgStyle = 'background: #ffffff; color: #18181b;';
      mockContentHtml = `
        <div class="hero-section">
          <span class="badge">NUOVA COLLEZIONE</span>
          <h1>Fashion Store Online</h1>
          <p>Scopri gli ultimi arrivi della stagione autunno/inverno con spedizione gratuita.</p>
          <button class="trigger-btn" onclick="triggerModalOpen()">🛍️ Apri Modal ora</button>
        </div>
      `;
    } else if (mockTheme === 'saas') {
      bgStyle = 'background: #f1f5f9; color: #334155;';
      mockContentHtml = `
        <div class="hero-section">
          <span class="badge font-mono">SAAS DASHBOARD</span>
          <h1>Gestisci il tuo Business in un Click</h1>
          <p>Analytics avanzati, automazioni e gestione clienti integrata.</p>
          <button class="trigger-btn" onclick="triggerModalOpen()">⚡ Apri Modal ora</button>
        </div>
      `;
    } else {
      bgStyle = 'background: #f8fafc; color: #0f172a;';
      mockContentHtml = `
        <div class="hero-section">
          <span class="badge">SITO DIMOSTRATIVO</span>
          <h1>Il tuo Sito Web Ospite</h1>
          <p>Questo è un sito dimostrativo per testare l'apertura e il comportamento del modal in tempo reale.</p>
          <button class="trigger-btn" onclick="triggerModalOpen()">✨ Apri Modal ora</button>
        </div>
      `;
    }

    return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Anteprima Modal</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      min-height: 100vh;
      ${bgStyle}
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;
    }
    .hero-section {
      max-width: 600px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.25rem;
      animation: fadeIn 0.5s ease-out;
    }
    .badge {
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 0.35rem 0.85rem;
      border-radius: 9999px;
      background: #6366f1;
      color: white;
    }
    h1 {
      margin: 0;
      font-size: 2.25rem;
      font-weight: 800;
      line-height: 1.2;
    }
    p {
      margin: 0;
      font-size: 1.1rem;
      opacity: 0.8;
      line-height: 1.6;
    }
    .trigger-btn {
      background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);
      color: white;
      border: none;
      padding: 0.9rem 2rem;
      font-size: 1.05rem;
      font-weight: 700;
      border-radius: 12px;
      cursor: pointer;
      box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.4);
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      margin-top: 0.5rem;
    }
    .trigger-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 15px 30px -5px rgba(79, 70, 229, 0.5);
    }
    .trigger-btn:active {
      transform: translateY(0);
    }
    .floating-trigger-btn {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9990;
      background: #0f172a;
      color: #ffffff;
      border: 2px solid #6366f1;
      padding: 10px 18px;
      border-radius: 9999px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: system-ui, sans-serif;
      transition: all 0.2s ease;
    }
    .floating-trigger-btn:hover {
      transform: scale(1.05);
      background: #1e293b;
      border-color: #818cf8;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* CSS Custom del Modal dall'Editor */
${css}
  </style>
</head>
<body>

  <!-- Sito Ospite di Sfondo -->
  ${mockContentHtml}

  <!-- Pulsante di Test Flottante per Pagine Personalizzate -->
  <button class="floating-trigger-btn" onclick="triggerModalOpen()" title="Premi per aprire il Modal">
    <span>✨ Test Apri Modal</span>
  </button>

  <!-- HTML Custom del Modal dall'Editor -->
${html}

  <script>
    ${triggerJsCode}

    // JavaScript Custom del Modal dall'Editor
${js}

    // Auto trigger on load for convenience
    setTimeout(() => {
      triggerModalOpen();
    }, 400);
  </script>
</body>
</html>`;
  }, [html, css, js, mockTheme]);

  // Handle trigger button click from React toolbar
  const triggerOpenInIframe = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage('trigger-open', '*');
        const win = iframeRef.current.contentWindow as any;
        if (typeof win.triggerModalOpen === 'function') {
          win.triggerModalOpen();
        }
      } catch (err) {
        console.warn('Could not postMessage to preview iframe:', err);
      }
    }
  };

  // Open full preview in new window
  const openNewWindow = () => {
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(fullPreviewHtml);
      win.document.close();
    }
  };

  // Viewport container width calculation
  const getViewportWidth = () => {
    if (viewport === 'mobile') return 'max-w-[380px]';
    if (viewport === 'tablet') return 'max-w-[768px]';
    return 'w-full';
  };

  return (
    <div className="h-full flex flex-col bg-[#eeeff1] overflow-hidden">
      {/* Preview Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
        {/* Left: Section title & Trigger Test */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-gray-900">
            <Eye className="w-4 h-4 text-black" />
            <span>Anteprima Live</span>
          </div>

          <button
            onClick={triggerOpenInIframe}
            className="flex items-center gap-1.5 bg-black hover:bg-gray-800 text-white font-bold px-3 py-1.5 rounded-full shadow-sm transition"
            title="Simula l'apertura del modal"
          >
            <Play className="w-3.5 h-3.5 fill-current text-white" />
            <span>Apri Modal</span>
          </button>
        </div>

        {/* Center: Device Viewport Switches */}
        <div className="flex items-center bg-gray-100 p-1 rounded-full border border-gray-200">
          <button
            onClick={() => setViewport('desktop')}
            className={`p-1.5 rounded-full transition ${
              viewport === 'desktop'
                ? 'bg-black text-white font-bold shadow-sm'
                : 'text-gray-500 hover:text-black'
            }`}
            title="Vista Desktop (100%)"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('tablet')}
            className={`p-1.5 rounded-full transition ${
              viewport === 'tablet'
                ? 'bg-black text-white font-bold shadow-sm'
                : 'text-gray-500 hover:text-black'
            }`}
            title="Vista Tablet (768px)"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('mobile')}
            className={`p-1.5 rounded-full transition ${
              viewport === 'mobile'
                ? 'bg-black text-white font-bold shadow-sm'
                : 'text-gray-500 hover:text-black'
            }`}
            title="Vista Mobile (375px)"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Background Theme & Tools */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-gray-100 px-2.5 py-1 rounded-full border border-gray-200 text-gray-600">
            <Layers className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[11px] font-medium">Sfondo:</span>
            <select
              value={mockTheme}
              onChange={(e) => setMockTheme(e.target.value as MockTheme)}
              className="bg-transparent text-gray-900 text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="light" className="bg-white text-black">Chiaro</option>
              <option value="dark" className="bg-white text-black">Scuro Tech</option>
              <option value="ecommerce" className="bg-white text-black">E-Commerce</option>
              <option value="saas" className="bg-white text-black">SaaS Landing</option>
            </select>
          </div>

          <button
            onClick={() => setKey(prev => prev + 1)}
            className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition"
            title="Ricarica Anteprima"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <button
            onClick={openNewWindow}
            className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition"
            title="Apri in una nuova scheda"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Sandbox IFrame Viewport with Dot Grid */}
      <div className="flex-1 bg-dot-grid p-4 sm:p-6 flex items-center justify-center overflow-auto relative">
        <div
          className={`h-full transition-all duration-300 ${getViewportWidth()} bg-white rounded-2xl overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] border border-gray-300 flex flex-col relative`}
        >
          {/* Virtual Browser Top Bar */}
          <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
            </div>
            <div className="bg-white px-3 py-0.5 rounded-full text-[11px] font-mono text-gray-500 border border-gray-200 max-w-[280px] truncate shadow-2xs">
              https://mio-sito.it/demo-modal
            </div>
            <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">
              {viewport}
            </div>
          </div>

          {/* IFrame Container */}
          <iframe
            key={key}
            ref={iframeRef}
            srcDoc={fullPreviewHtml}
            title="Anteprima Modal Sandbox"
            className="w-full flex-1 border-none bg-white"
            sandbox="allow-scripts allow-modals allow-same-origin allow-forms"
          />
        </div>
      </div>
    </div>
  );
};
