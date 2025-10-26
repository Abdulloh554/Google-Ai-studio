import React, { useState } from 'react';
import type { TranslationSet } from '../types';

interface ChatInterfaceProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  translations: TranslationSet;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSendMessage, isLoading, translations }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-xl font-semibold text-slate-300 mb-4">{translations.chatTitle}</h3>
      <form onSubmit={handleSubmit} className="flex items-center gap-3 bg-slate-800 rounded-full p-2 border border-slate-700 shadow-inner">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={translations.chatPlaceholder}
          className="flex-grow bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none px-4"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="flex-shrink-0 w-12 h-12 bg-sky-600 rounded-full flex items-center justify-center text-white hover:bg-sky-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500"
          aria-label={translations.chatSendButton}
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
