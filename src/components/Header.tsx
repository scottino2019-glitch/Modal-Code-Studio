import React, { useState } from 'react';
import {
  Code,
  Globe,
  Image as ImageIcon,
  Smartphone,
  Mail,
  ShoppingBag,
  Lock,
  ShieldAlert,
  Video,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Check,
  Terminal,
  FileCode
} from 'lucide-react';
import { ModalTemplate, CodeTab, ModalCategory } from '../types';

interface HeaderProps {
  templates: ModalTemplate[];
  selectedTemplate: ModalTemplate;
  onSelectTemplate: (template: ModalTemplate) => void;
  activeTab: CodeTab;
  onChangeTab: (tab: CodeTab) => void;
  onCopyCode: () => void;
  onDownloadHtml: () => void;
  onResetCode: () => void;
  onOpenSnippetModal: () => void;
  copied: boolean;
}

const CATEGORY_ICONS: Record<ModalCategory, React.ReactNode> = {
  siti: <Globe className="w-4 h-4 text-indigo-500" />,
  immagini: <ImageIcon className="w-4 h-4 text-emerald-500" />,
  video: <Video className="w-4 h-4 text-red-500" />,
  custom_html: <Code className="w-4 h-4 text-amber-500" />
};

export const Header: React.FC<HeaderProps> = ({
  templates,
  selectedTemplate,
  onSelectTemplate,
  activeTab,
  onChangeTab,
  onCopyCode,
  onDownloadHtml,
  onResetCode,
  onOpenSnippetModal,
  copied
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="h-16 border-b border-gray-200 bg-white px-4 md:px-6 flex items-center justify-between z-30 shrink-0">
      {/* Brand & Title */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-lg font-extrabold tracking-tighter text-black font-mono">MODAL.CRAFT</span>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded-full hidden sm:inline-block">
            Puro Codice
          </span>
        </div>

        {/* Live Sync Badge */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-gray-100 rounded-full text-[10px] font-mono text-gray-500 uppercase tracking-widest border border-gray-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Live Sync Attivo
        </div>
      </div>

      {/* Template Selector Dropdown & Quick Nav */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2.5 bg-gray-50 hover:bg-gray-100 text-black text-xs font-semibold px-4 py-2 rounded-full border border-gray-200 transition-all shadow-2xs"
        >
          {CATEGORY_ICONS[selectedTemplate.category]}
          <span className="font-bold">{selectedTemplate.title}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setDropdownOpen(false)}
            />
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-88 bg-white border border-gray-200 rounded-2xl shadow-2xl p-2 z-50 max-h-[80vh] overflow-y-auto divide-y divide-gray-100">
              <div className="p-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Seleziona Modello Modal
              </div>
              <div className="py-1 space-y-1">
                {templates.map((template) => {
                  const isSelected = template.id === selectedTemplate.id;
                  return (
                    <button
                      key={template.id}
                      onClick={() => {
                        onSelectTemplate(template);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-3 transition-all ${
                        isSelected
                          ? 'bg-black text-white font-medium'
                          : 'hover:bg-gray-100 text-gray-800'
                      }`}
                    >
                      <div className={`mt-0.5 p-1.5 rounded-lg ${isSelected ? 'bg-gray-800 text-white' : 'bg-gray-100'}`}>
                        {CATEGORY_ICONS[template.category]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold truncate">
                            {template.title}
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-white shrink-0 ml-2" />}
                        </div>
                        <p className={`text-[11px] line-clamp-1 mt-0.5 ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                          {template.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Code Editor Tab Switcher */}
      <div className="hidden md:flex items-center bg-gray-100 p-1 rounded-full border border-gray-200">
        <button
          onClick={() => onChangeTab('combined')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full transition-all ${
            activeTab === 'combined'
              ? 'bg-black text-white shadow-sm'
              : 'text-gray-500 hover:text-black'
          }`}
        >
          <FileCode className="w-3.5 h-3.5" />
          <span>Tutto in Uno</span>
        </button>
        <button
          onClick={() => onChangeTab('html')}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
            activeTab === 'html'
              ? 'bg-black text-white shadow-sm'
              : 'text-gray-500 hover:text-black'
          }`}
        >
          HTML
        </button>
        <button
          onClick={() => onChangeTab('css')}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
            activeTab === 'css'
              ? 'bg-black text-white shadow-sm'
              : 'text-gray-500 hover:text-black'
          }`}
        >
          CSS
        </button>
        <button
          onClick={() => onChangeTab('js')}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
            activeTab === 'js'
              ? 'bg-black text-white shadow-sm'
              : 'text-gray-500 hover:text-black'
          }`}
        >
          JavaScript
        </button>
      </div>

      {/* Quick Action Toolbar */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenSnippetModal}
          className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-black text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 transition"
          title="Ottieni lo snippet di integrazione"
        >
          <Terminal className="w-3.5 h-3.5 text-black" />
          <span className="hidden xl:inline">Snippet Attivazione</span>
        </button>

        <button
          onClick={onResetCode}
          className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition"
          title="Ripristina codice al template originale"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onCopyCode}
          className={`flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-lg transition shadow-sm ${
            copied
              ? 'bg-emerald-600 text-white'
              : 'bg-black hover:bg-gray-800 text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copiato!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copia Codice</span>
            </>
          )}
        </button>

        <button
          onClick={onDownloadHtml}
          className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-black text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 transition"
          title="Scarica file HTML completo"
        >
          <Download className="w-3.5 h-3.5 text-gray-700" />
          <span className="hidden sm:inline">.html</span>
        </button>
      </div>
    </header>
  );
};
