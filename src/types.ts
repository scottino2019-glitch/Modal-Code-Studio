export type ModalCategory =
  | 'siti'
  | 'immagini'
  | 'video'
  | 'custom_html';

export interface ModalTemplate {
  id: string;
  title: string;
  category: ModalCategory;
  categoryLabel: string;
  description: string;
  iconName: string;
  html: string;
  css: string;
  js: string;
}

export type CodeTab = 'combined' | 'html' | 'css' | 'js';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type MockTheme = 'light' | 'dark' | 'ecommerce' | 'saas';
