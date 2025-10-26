import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import type { Language, View, DesignStyle } from './types';
import { translations } from './constants/translations';
import { fileToBase64 } from './utils/imageUtils';
import Header from './components/Header';
import UploadPage from './components/UploadPage';
import ResultPage from './components/ResultPage';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [view, setView] = useState<View>('upload');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle>('modern');

  const t = translations[language];

  const getGeminiPrompt = (style: DesignStyle): string => {
    const basePrompt = "Generate a new interior design for this room. Keep the original room structure, windows and general layout but change the furniture, color scheme, lighting, and decor to create a fresh, aesthetically pleasing look based on the following style: ";
    const styleDescriptions: { [key in DesignStyle]: string } = {
        modern: "A modern and stylish design. Emphasize clean lines, simple color palettes, and the use of materials like metal, glass, and steel.",
        minimalist: "A minimalist design. Focus on simplicity, neutral color palettes, and functional furniture. Less is more.",
        scandinavian: "A Scandinavian design. Use a light color palette, natural materials like wood and wool, and prioritize coziness (hygge) and functionality.",
        bohemian: "A Bohemian (boho) design. Feature a mix of patterns, textures, and colors. Incorporate vintage furniture, plants, and items from travels to create a relaxed, eclectic vibe.",
        industrial: "An industrial design. Expose raw materials like brick, concrete, and metal. Use a neutral color scheme and incorporate elements like exposed pipes and large windows.",
        coastal: "A coastal or beach house design. Use light, airy colors like white, blue, and beige. Incorporate natural materials like wood and wicker, and add nautical-themed decor."
    };
    return basePrompt + styleDescriptions[style];
  }

  const handleGenerateDesign = useCallback(async (file: File) => {
    if (!file) {
      setError(t.errorNoFile);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setOriginalImage(null);
    setGeneratedImage(null);

    try {
      const base64Image = await fileToBase64(file);
      const mimeType = file.type;
      
      setOriginalImage(base64Image);
      
      const prompt = getGeminiPrompt(selectedStyle);

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
              parts: [
                  {
                      inlineData: {
                          data: base64Image.split(',')[1],
                          mimeType: mimeType,
                      },
                  },
                  {
                      text: prompt,
                  },
              ],
          },
          config: {
              responseModalities: [Modality.IMAGE],
          },
      });

      let generatedImgData: string | null = null;
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
          if (part.inlineData) {
              generatedImgData = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
              break;
          }
      }

      if (generatedImgData) {
        setGeneratedImage(generatedImgData);
        setView('result');
      } else {
        setError(t.errorNoImage);
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : t.errorGeneric);
    } finally {
      setIsLoading(false);
    }
  }, [language, t, selectedStyle]);

  const handleChatSubmit = useCallback(async (prompt: string) => {
    if (!prompt || !generatedImage) return;

    setIsChatLoading(true);
    setError(null);

    try {
      const [header, data] = generatedImage.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
        
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
              parts: [
                  {
                      inlineData: {
                          data: data,
                          mimeType: mimeType,
                      },
                  },
                  { text: prompt },
              ],
          },
          config: {
              responseModalities: [Modality.IMAGE],
          },
      });

      let newGeneratedImgData: string | null = null;
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
          if (part.inlineData) {
            newGeneratedImgData = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
      }

      if (newGeneratedImgData) {
          setGeneratedImage(newGeneratedImgData);
      } else {
          setError(t.errorNoImage);
      }
    } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : t.errorGeneric);
    } finally {
        setIsChatLoading(false);
    }
  }, [generatedImage, t.errorGeneric, t.errorNoImage]);


  const handleStartOver = () => {
    setView('upload');
    setOriginalImage(null);
    setGeneratedImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200 antialiased">
      <Header
        language={language}
        setLanguage={setLanguage}
        translations={t}
      />
      <main className="container mx-auto p-4 md:p-8">
        {isLoading && (
          <div className="fixed inset-0 bg-slate-900 bg-opacity-75 flex flex-col items-center justify-center z-50">
            <Spinner />
            <p className="text-sky-300 text-lg mt-4 animate-pulse">{t.loading}</p>
          </div>
        )}
        {view === 'upload' && (
          <UploadPage
            onGenerate={handleGenerateDesign}
            translations={t}
            error={error}
            selectedStyle={selectedStyle}
            onStyleChange={setSelectedStyle}
           />
        )}
        {view === 'result' && originalImage && generatedImage && (
          <ResultPage
            originalImage={originalImage}
            generatedImage={generatedImage}
            onStartOver={handleStartOver}
            onChatSubmit={handleChatSubmit}
            isChatLoading={isChatLoading}
            translations={t}
            error={error}
          />
        )}
      </main>
    </div>
  );
};

export default App;