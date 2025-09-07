import React, { useState } from 'react';
import { generateThumbnail } from '../services/geminiService';
import Spinner from './Spinner';
import { ImageIcon, WandSparklesIcon, PencilSquareIcon } from './icons/Icons';

interface ThumbnailCreatorProps {
  onEditImage: (imageUrl: string) => void;
}

const ThumbnailCreator: React.FC<ThumbnailCreatorProps> = ({ onEditImage }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<string>('16:9');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateThumbnail(prompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 h-full">
      <div className="md:w-1/3 flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-4">Create Thumbnail</h2>
        <p className="text-slate-400 mb-6 text-sm">Describe the thumbnail you want to create. Be as specific as you can for the best results.</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">Prompt</label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A robot exploring a lush jungle on Mars"
              className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              disabled={isLoading}
            />
          </div>
          <div>
            <label htmlFor="aspectRatio" className="block text-sm font-medium text-slate-300 mb-2">Aspect Ratio</label>
            <select
              id="aspectRatio"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              disabled={isLoading}
            >
              <option value="16:9">16:9 (Widescreen)</option>
              <option value="9:16">9:16 (Vertical)</option>
              <option value="1:1">1:1 (Square)</option>
              <option value="4:3">4:3 (Standard)</option>
              <option value="3:4">3:4 (Portrait)</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isLoading ? <><Spinner /> Generating...</> : <><WandSparklesIcon className="w-5 h-5"/> Generate</>}
          </button>
        </form>
        {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
      </div>

      <div className="md:w-2/3 flex flex-col items-center justify-center bg-slate-900/50 rounded-lg p-4 border border-slate-700 min-h-[300px] md:min-h-0">
        {isLoading && (
            <div className="flex flex-col items-center gap-4 text-slate-400">
              <Spinner size="lg" />
              <p>Generating your masterpiece...</p>
            </div>
        )}
        {!isLoading && !generatedImage && (
          <div className="text-center text-slate-500">
            <ImageIcon className="w-16 h-16 mx-auto mb-4" />
            <p>Your generated thumbnail will appear here.</p>
          </div>
        )}
        {generatedImage && (
          <div className="w-full">
            <img src={generatedImage} alt="Generated thumbnail" className="w-full h-auto object-contain rounded-md shadow-lg" />
             <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={generatedImage}
                  download="thumbnail.jpg"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-200"
                >
                  Download
                </a>
                <button
                  onClick={() => onEditImage(generatedImage)}
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  <PencilSquareIcon className="w-5 h-5" /> Edit with AI
                </button>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThumbnailCreator;
