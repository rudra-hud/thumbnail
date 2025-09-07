
import React, { useState } from 'react';
import { generatePrompts } from '../services/geminiService';
import Spinner from './Spinner';
import { LightBulbIcon, WandSparklesIcon } from './icons/Icons';

const PromptGenerator: React.FC = () => {
  const [videoInfo, setVideoInfo] = useState<string>('');
  const [prompts, setPrompts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoInfo.trim()) {
      setError('Please enter a video title or description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setPrompts([]);

    try {
      const generatedPrompts = await generatePrompts(videoInfo);
      setPrompts(generatedPrompts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 h-full">
      <div className="md:w-1/3 flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-4">Generate Prompts</h2>
        <p className="text-slate-400 mb-6 text-sm">Enter your video title or a short description to get creative thumbnail ideas from AI.</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="videoInfo" className="block text-sm font-medium text-slate-300 mb-2">Video Title / Description</label>
            <textarea
              id="videoInfo"
              value={videoInfo}
              onChange={(e) => setVideoInfo(e.target.value)}
              placeholder="e.g., Unboxing the new SuperPhone 15 Pro Max"
              className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isLoading ? <><Spinner /> Generating...</> : <><WandSparklesIcon className="w-5 h-5"/> Generate Ideas</>}
          </button>
        </form>
        {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
      </div>

      <div className="md:w-2/3 flex flex-col bg-slate-900/50 rounded-lg p-6 border border-slate-700 min-h-[300px] md:min-h-0">
        <h3 className="text-lg font-semibold text-white mb-4">Generated Ideas</h3>
        <div className="flex-grow overflow-y-auto">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-4 text-slate-400">
                <Spinner size="lg" />
                <p>Brewing up creative ideas...</p>
              </div>
            </div>
          )}
          {!isLoading && prompts.length === 0 && (
            <div className="flex items-center justify-center h-full text-center text-slate-500">
              <div>
                <LightBulbIcon className="w-16 h-16 mx-auto mb-4" />
                <p>Your generated prompts will appear here.</p>
              </div>
            </div>
          )}
          {prompts.length > 0 && (
            <ul className="space-y-3">
              {prompts.map((prompt, index) => (
                <li key={index} className="bg-slate-800 p-3 rounded-md text-slate-300 border border-slate-700 text-sm">
                  {prompt}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromptGenerator;
