import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CodeEditor } from './components/CodeEditor';
import { Preview } from './components/Preview';
import { SnippetModal } from './components/SnippetModal';
import { TEMPLATES } from './templates';
import { ModalTemplate, CodeTab } from './types';

export default function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<ModalTemplate>(TEMPLATES[0]);
  const [activeTab, setActiveTab] = useState<CodeTab>('combined');
  
  // Pure code strings
  const [html, setHtml] = useState<string>(TEMPLATES[0].html);
  const [css, setCss] = useState<string>(TEMPLATES[0].css);
  const [js, setJs] = useState<string>(TEMPLATES[0].js);

  const [copied, setCopied] = useState<boolean>(false);
  const [snippetModalOpen, setSnippetModalOpen] = useState<boolean>(false);

  // Switch template handler
  const handleSelectTemplate = (template: ModalTemplate) => {
    setSelectedTemplate(template);
    setHtml(template.html);
    setCss(template.css);
    setJs(template.js);
  };

  // Reset code to original template code
  const handleResetCode = () => {
    setHtml(selectedTemplate.html);
    setCss(selectedTemplate.css);
    setJs(selectedTemplate.js);
  };

  // Copy code handler
  const handleCopyCode = () => {
    let textToCopy = '';
    if (activeTab === 'html') {
      textToCopy = html;
    } else if (activeTab === 'css') {
      textToCopy = css;
    } else if (activeTab === 'js') {
      textToCopy = js;
    } else {
      textToCopy = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${selectedTemplate.title}</title>
  <!-- Supporto Classi Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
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
</head>
<body>

  <!-- Pulsante di Attivazione Modal -->
  <div style="text-align: center; padding: 3rem 1rem;">
    <button onclick="triggerModalOpen()" class="btn-open-modal">
      Apri Modal
    </button>
  </div>

  <!-- Struttura Modal -->
${html}

  <!-- Script di Gestione Modal -->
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
  </script>
</body>
</html>`;
    }

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Download standalone HTML file
  const handleDownloadHtml = () => {
    const fullHtml = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${selectedTemplate.title}</title>
  <!-- Supporto Classi Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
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
</head>
<body>

  <!-- Pulsante di Attivazione Modal -->
  <div style="text-align: center; padding: 4rem 1rem; font-family: system-ui, sans-serif;">
    <h2 style="margin-bottom: 1.5rem; color: #0f172a;">${selectedTemplate.title}</h2>
    <button onclick="triggerModalOpen()" class="btn-open-modal">
      Apri Modal
    </button>
  </div>

  <!-- Struttura Modal -->
${html}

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
  </script>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${selectedTemplate.id}-modal.html`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle changes when user edits in combined mode
  const handleCombinedChange = (val: string) => {
    // 1. Extract CSS inside <style>...</style>
    const styleMatch = val.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    if (styleMatch && styleMatch[1]) {
      setCss(styleMatch[1].trim());
    }

    // 2. Extract JS inside <script>...</script>
    const scriptMatch = val.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
    if (scriptMatch && scriptMatch[1]) {
      setJs(scriptMatch[1].trim());
    }

    // 3. Extract HTML body content (between <body> and <script> or </body>)
    let bodyContent = '';
    const bodyMatch = val.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch && bodyMatch[1]) {
      bodyContent = bodyMatch[1].replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').trim();
    } else {
      bodyContent = val
        .replace(/<!DOCTYPE[^>]*>/gi, '')
        .replace(/<html[^>]*>/gi, '').replace(/<\/html>/gi, '')
        .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<\/?body[^>]*>/gi, '')
        .trim();
    }

    if (bodyContent) {
      setHtml(bodyContent);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#f8f9fa] font-sans text-gray-900 overflow-hidden">
      {/* Top Menu Bar */}
      <Header
        templates={TEMPLATES}
        selectedTemplate={selectedTemplate}
        onSelectTemplate={handleSelectTemplate}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onCopyCode={handleCopyCode}
        onDownloadHtml={handleDownloadHtml}
        onResetCode={handleResetCode}
        onOpenSnippetModal={() => setSnippetModalOpen(true)}
        copied={copied}
      />

      {/* Main Workspace: Left Code Editor | Right Live Preview */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        {/* Editor Panel */}
        <CodeEditor
          activeTab={activeTab}
          html={html}
          css={css}
          js={js}
          onHtmlChange={setHtml}
          onCssChange={setCss}
          onJsChange={setJs}
          onCombinedChange={handleCombinedChange}
        />

        {/* Live Sandbox Preview Panel */}
        <Preview
          html={html}
          css={css}
          js={js}
          templateId={selectedTemplate.id}
        />
      </main>

      {/* Integration Code Snippet Modal */}
      <SnippetModal
        isOpen={snippetModalOpen}
        onClose={() => setSnippetModalOpen(false)}
        html={html}
        css={css}
        js={js}
        templateTitle={selectedTemplate.title}
      />
    </div>
  );
}
