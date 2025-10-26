import React, { useState, useCallback, useRef } from 'react';
import type { TranslationSet, DesignStyle } from '../types';

interface UploadPageProps {
  onGenerate: (file: File) => void;
  translations: TranslationSet;
  error: string | null;
  selectedStyle: DesignStyle;
  onStyleChange: (style: DesignStyle) => void;
}

const designStyles: DesignStyle[] = ['modern', 'minimalist', 'scandinavian', 'bohemian', 'industrial', 'coastal'];

const UploadPage: React.FC<UploadPageProps> = ({ onGenerate, translations, error, selectedStyle, onStyleChange }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('border-sky-500');
    const file = event.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.add('border-sky-500');
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('border-sky-500');
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onGenerate(selectedFile);
    }
  };

  return (
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{translations.uploadTitle}</h2>
      <p className="text-lg text-slate-400 mb-8">{translations.uploadSubtitle}</p>
      
      <div
        className="bg-slate-800 p-6 md:p-8 rounded-xl border-2 border-dashed border-slate-600 transition-all duration-300 cursor-pointer"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="hidden"
          ref={fileInputRef}
        />
        {preview ? (
          <img src={preview} alt="Room preview" className="max-h-80 mx-auto rounded-lg object-contain" />
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4 text-slate-500">
             <svg className="w-16 h-16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <p className="font-semibold">{translations.uploadPlaceholder}</p>
          </div>
        )}
      </div>

      <div className="my-8">
        <h3 className="text-xl font-semibold text-slate-300 mb-4">{translations.selectStyle}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {designStyles.map((style) => (
            <button
              key={style}
              onClick={() => onStyleChange(style)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
                selectedStyle === style
                  ? 'bg-sky-600 text-white shadow-lg'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {translations.styleNames[style]}
            </button>
          ))}
        </div>
      </div>
      
      {error && <p className="text-red-400 mt-4">{error}</p>}
      
      <button
        onClick={handleSubmit}
        disabled={!selectedFile}
        className="mt-2 w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-sky-600 hover:bg-sky-700 disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105 transition-transform"
      >
        {translations.uploadButton}
      </button>
    </div>
  );
};

export default UploadPage;
