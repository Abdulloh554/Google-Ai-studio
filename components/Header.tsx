import React from 'react';
import type { Language, TranslationSet } from '../types';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  translations: TranslationSet;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, translations }) => {
  return (
    <header className="bg-slate-800 border-b border-slate-700">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <svg className="h-8 w-8 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <h1 className="text-xl md:text-2xl font-bold text-slate-100">{translations.title}</h1>
        </div>
        <LanguageSwitcher
          currentLang={language}
          onLangChange={setLanguage}
        />
      </div>
    </header>
  );
};

export default Header;