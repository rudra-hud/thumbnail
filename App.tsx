import React, { useState } from 'react';
import { Tab } from './types';
import ThumbnailCreator from './components/ThumbnailCreator';
import ThumbnailExtractor from './components/ThumbnailExtractor';
import PromptGenerator from './components/PromptGenerator';
import ThumbnailEditor from './components/ThumbnailEditor';
import { FilmIcon, SparklesIcon, ScissorsIcon, PencilSquareIcon } from './components/icons/Icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Creator);
  const [imageToEdit, setImageToEdit] = useState<string | null>(null);

  const handleEditImage = async (imageUrl: string) => {
    // Convert remote URLs to base64 data URLs for the editor
    if (imageUrl.startsWith('http')) {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64data = reader.result as string;
          setImageToEdit(base64data);
          setActiveTab(Tab.Editor);
        };
        reader.readAsDataURL(blob);
      } catch (error) {
        console.error("Failed to fetch and convert image to base64:", error);
        alert("Could not load the image for editing. The resource might be protected by CORS policy.");
      }
    } else {
      // It's already a data URL
      setImageToEdit(imageUrl);
      setActiveTab(Tab.Editor);
    }
  };


  const renderTabContent = () => {
    switch (activeTab) {
      case Tab.Creator:
        return <ThumbnailCreator onEditImage={handleEditImage} />;
      case Tab.Extractor:
        return <ThumbnailExtractor onEditImage={handleEditImage} />;
      case Tab.Editor:
        return <ThumbnailEditor imageToEdit={imageToEdit} />;
      case Tab.PromptGenerator:
        return <PromptGenerator />;
      default:
        return null;
    }
  };

  const TabButton = ({ tab, label, icon, disabled = false }: { tab: Tab; label: string; icon: JSX.Element; disabled?: boolean }) => (
    <button
      onClick={() => !disabled && setActiveTab(tab)}
      disabled={disabled}
      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-indigo-500 ${
        activeTab === tab
          ? 'bg-indigo-600 text-white shadow-md'
          : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <FilmIcon className="w-10 h-10 text-indigo-400" />
            <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Thumbnail Genius
            </h1>
          </div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Your all-in-one AI toolkit for creating, extracting, and ideating stunning video thumbnails.
          </p>
        </header>

        <main className="w-full">
          <div className="mb-6 bg-slate-800/50 p-2 rounded-lg flex gap-2 border border-slate-700">
            <TabButton tab={Tab.Creator} label="Create" icon={<SparklesIcon className="w-5 h-5" />} />
            <TabButton tab={Tab.Extractor} label="Extract" icon={<ScissorsIcon className="w-5 h-5" />} />
            <TabButton tab={Tab.Editor} label="Edit" icon={<PencilSquareIcon className="w-5 h-5" />} disabled={!imageToEdit} />
            <TabButton tab={Tab.PromptGenerator} label="Prompts" icon={<SparklesIcon className="w-5 h-5" />} />
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 sm:p-8 shadow-2xl min-h-[500px]">
            {renderTabContent()}
          </div>
        </main>
        
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Powered by Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
