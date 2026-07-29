import React, { useMemo } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { CodeTab } from '../types';
import { FileCode, Sparkles, WrapText, CheckCircle2 } from 'lucide-react';

interface CodeEditorProps {
  activeTab: CodeTab;
  html: string;
  css: string;
  js: string;
  onHtmlChange: (val: string) => void;
  onCssChange: (val: string) => void;
  onJsChange: (val: string) => void;
  onCombinedChange: (val: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  activeTab,
  html,
  css,
  js,
  onHtmlChange,
  onCssChange,
  onJsChange,
  onCombinedChange
}) => {
  const [wordWrap, setWordWrap] = React.useState<'on' | 'off'>('on');

  // Compute combined HTML string
  const combinedCode = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Modal Code Preview</title>
  <style>
${css}
  </style>
</head>
<body>

${html}

  <script>
${js}
  </script>
</body>
</html>`;
  }, [html, css, js]);

  // Handle editor mount for shortcuts
  const handleEditorDidMount: OnMount = (editor, monaco) => {
    // Enable auto indent and formatting if needed
    editor.updateOptions({
      tabSize: 2,
      insertSpaces: true,
      fontFamily: 'Fira Code, JetBrains Mono, Menlo, Monaco, Consolas, monospace',
      fontSize: 13,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      padding: { top: 12, bottom: 12 }
    });
  };

  // Determine language and content based on activeTab
  const { language, content, handleChange, title, badgeColor } = useMemo(() => {
    if (activeTab === 'combined') {
      return {
        language: 'html',
        content: combinedCode,
        handleChange: (val: string | undefined) => onCombinedChange(val || ''),
        title: 'Tutto in Uno (.html)',
        badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
      };
    } else if (activeTab === 'html') {
      return {
        language: 'html',
        content: html,
        handleChange: (val: string | undefined) => onHtmlChange(val || ''),
        title: 'Struttura HTML Modal',
        badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30'
      };
    } else if (activeTab === 'css') {
      return {
        language: 'css',
        content: css,
        handleChange: (val: string | undefined) => onCssChange(val || ''),
        title: 'Stili CSS Modal',
        badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      };
    } else {
      return {
        language: 'javascript',
        content: js,
        handleChange: (val: string | undefined) => onJsChange(val || ''),
        title: 'Script JavaScript Modal',
        badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
      };
    }
  }, [activeTab, combinedCode, html, css, js, onHtmlChange, onCssChange, onJsChange, onCombinedChange]);

  const lineCount = useMemo(() => content.split('\n').length, [content]);
  const charCount = useMemo(() => content.length, [content]);

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] border-r border-gray-200 overflow-hidden font-mono">
      {/* Editor Header Bar */}
      <div className="bg-[#2d2d2d] border-b border-[#3d3d3d] px-4 py-2 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-emerald-400" />
          <span className="font-bold tracking-tight text-white uppercase text-[11px]">{title}</span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${badgeColor}`}>
            {language.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setWordWrap(wordWrap === 'on' ? 'off' : 'on')}
            className={`p-1.5 rounded transition ${
              wordWrap === 'on' ? 'bg-black text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Attiva/Disattiva a capo automatico"
          >
            <WrapText className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Helper Tip Bar for HTML / Combined tabs */}
      {(activeTab === 'html' || activeTab === 'combined') && (
        <div className="bg-[#182232] border-b border-[#25354a] px-4 py-2 text-[11px] font-sans text-sky-200 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
            <span>
              <strong>Guida Integrazione:</strong> Incolla qui la struttura del Modal. Per collegare il pulsante d'apertura alla tua pagina, usa: <code className="bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800 text-sky-300 font-mono text-[10px]">&lt;button onclick="triggerModalOpen()" class="btn-open-modal"&gt;Apri Modal&lt;/button&gt;</code>
            </span>
          </div>
        </div>
      )}

      {/* Monaco Code Editor */}
      <div className="flex-1 relative">
        <Editor
          height="100%"
          language={language}
          value={content}
          onChange={handleChange}
          theme="vs-dark"
          onMount={handleEditorDidMount}
          options={{
            wordWrap: wordWrap,
            automaticLayout: true,
            formatOnType: true,
            formatOnPaste: true,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            renderWhitespace: 'selection'
          }}
          loading={
            <div className="flex items-center justify-center h-full text-slate-400 gap-2 font-mono text-xs bg-[#1e1e1e]">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Inizializzazione Editor Codice...
            </div>
          }
        />
      </div>

      {/* Editor Footer Status Bar */}
      <div className="bg-[#2d2d2d] border-t border-[#3d3d3d] px-4 py-1.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-3">
          <span>Linee: <strong className="text-slate-200">{lineCount}</strong></span>
          <span>Caratteri: <strong className="text-slate-200">{charCount}</strong></span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Senza IA - Codice Puro Modificabile</span>
        </div>
      </div>
    </div>
  );
};
