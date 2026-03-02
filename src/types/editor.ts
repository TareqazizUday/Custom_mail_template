export type BlockType = 'title' | 'text' | 'logo' | 'image' | 'video' | 'button' | 'social' | 'divider' | 'code';

export type RowLayout = '1-col' | '2-col-equal' | '2-col-1-2' | '2-col-2-1' | '3-col' | '4-col';

export interface EmailBlock {
  id: string;
  type: BlockType;
  content: Record<string, any>;
}

export interface EmailRow {
  id: string;
  layout: RowLayout;
  columns: EmailBlock[][];
  settings: {
    backgroundColor?: string;
    backgroundImage?: string;
    padding?: number;
    columnGap?: number;
  };
}

export interface GlobalSettings {
  backgroundColor: string;
  backgroundImage: string;
  linkColor: string;
  linkUnderline: boolean;
  contentWidth: number;
  contentPosition: 'left' | 'center' | 'right';
  headerBgColor: string;
  headerBgImage: string;
  bodyBgColor: string;
  bodyBgImage: string;
  defaultFont: string;
  defaultFontColor: string;
  defaultFontSize: number;
  fontBold: boolean;
  fontItalic: boolean;
  footerBgColor: string;
  footerBgImage: string;
}

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  backgroundColor: '#E8E9EB',
  backgroundImage: '',
  linkColor: '#70C2C3',
  linkUnderline: true,
  contentWidth: 700,
  contentPosition: 'center',
  headerBgColor: '#FFFFFF',
  headerBgImage: '',
  bodyBgColor: '#FFFFFF',
  bodyBgImage: '',
  defaultFont: 'Arial',
  defaultFontColor: '#000000',
  defaultFontSize: 16,
  fontBold: false,
  fontItalic: false,
  footerBgColor: '#FFFFFF',
  footerBgImage: '',
};

export const LAYOUT_COLUMNS: Record<RowLayout, number[]> = {
  '1-col': [100],
  '2-col-equal': [50, 50],
  '2-col-1-2': [33, 67],
  '2-col-2-1': [67, 33],
  '3-col': [33, 33, 33],
  '4-col': [25, 25, 25, 25],
};

export function getDefaultContent(type: BlockType): Record<string, any> {
  switch (type) {
    case 'title': return { text: 'Your Title Here', level: 'h1', align: 'left' };
    case 'text': return { html: '<p>Enter your text here...</p>', align: 'left' };
    case 'logo': return { src: '', alt: 'Logo', width: 150, align: 'center' };
    case 'image': return { src: '', alt: 'Image', width: '100%', align: 'center' };
    case 'video': return { url: '', thumbnailSrc: '', alt: 'Video' };
    case 'button': return { text: 'Click Here', url: '#', bgColor: '#5B2C8E', textColor: '#FFFFFF', borderRadius: 4, align: 'center', width: 'auto', padding: '12px 24px' };
    case 'social': return { platforms: ['facebook', 'twitter', 'linkedin', 'instagram'], align: 'center' };
    case 'divider': return { color: '#E0E0E0', thickness: 1, width: '100%', style: 'solid' };
    case 'code': return { html: '<!-- Custom HTML -->' };
    default: return {};
  }
}

let _idCounter = 0;
export const generateId = () => `block-${Date.now()}-${++_idCounter}`;
