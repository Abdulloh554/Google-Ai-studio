export type Language = 'en' | 'uz' | 'ru';

export type View = 'upload' | 'result';

export type DesignStyle = 'modern' | 'minimalist' | 'scandinavian' | 'bohemian' | 'industrial' | 'coastal';

export interface TranslationSet {
  title: string;
  language: string;
  uploadTitle: string;
  uploadSubtitle: string;
  uploadButton: string;
  uploadPlaceholder: string;
  generating: string;
  resultTitle: string;
  resultSubtitle: string;
  startOverButton: string;
  errorNoFile: string;
  errorGeneric: string;
  errorNoImage: string;
  loading: string;
  before: string;
  after: string;
  selectStyle: string;
  styleNames: { [key in DesignStyle]: string };
  chatTitle: string;
  chatPlaceholder: string;
  chatSendButton: string;
}

export type Translations = {
  [key in Language]: TranslationSet;
};