import React from 'react';
import ImageSlider from './ImageSlider';
import ChatInterface from './ChatInterface';
import type { TranslationSet } from '../types';

interface ResultPageProps {
  originalImage: string;
  generatedImage: string;
  onStartOver: () => void;
  onChatSubmit: (prompt: string) => void;
  isChatLoading: boolean;
  translations: TranslationSet;
  error: string | null;
}

const ResultPage: React.FC<ResultPageProps> = ({ 
  originalImage, 
  generatedImage, 
  onStartOver, 
  onChatSubmit,
  isChatLoading,
  translations,
  error
}) => {
  return (
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{translations.resultTitle}</h2>
      <p className="text-lg text-slate-400 mb-8">{translations.resultSubtitle}</p>

      <ImageSlider
        beforeImage={originalImage}
        afterImage={generatedImage}
        translations={translations}
      />

      <div className="mt-10 max-w-2xl mx-auto">
        <ChatInterface 
          onSendMessage={onChatSubmit}
          isLoading={isChatLoading}
          translations={translations}
        />
        {error && <p className="text-red-400 mt-4">{error}</p>}
      </div>


      <button
        onClick={onStartOver}
        className="mt-8 inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-sky-600 hover:bg-sky-700 transform hover:scale-105 transition-transform"
      >
        {translations.startOverButton}
      </button>
    </div>
  );
};

export default ResultPage;