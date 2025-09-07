import React, { useState, useEffect } from 'react';
import { editImage } from '../services/geminiService';
import Spinner from './Spinner';
import { WandSparklesIcon } from './icons/Icons';

interface ThumbnailEditorProps {
  imageToEdit: string | null;
}

const ThumbnailEditor: React.FC<ThumbnailEditorProps> = ({ imageToEdit }) => {
  const [prompt, setPrompt] = useState('');
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reset state when a new image is selected for editing
    setPrompt('');
    setEditedImage(null);
    setError(null);
  }, [imageToEdit]);

  const getMimeTypeFromDataUrl = (dataUrl: string): string => {
    return dataUrl.substring(dataUrl.indexOf(':') + 1, dataUrl.indexOf(';'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter an editing instruction.');
      return;
    }
    if (!imageToEdit) {
      setError('No image to edit.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const mimeType = getMimeTypeFromDataUrl(imageToEdit);
      const result = await editImage(imageToEdit, mimeType, prompt);
      if(result.image) {
        setEditedImage(result.image);
      } else {
        throw new Error("Image editing failed to return a new image.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!imageToEdit) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <h2 className="text-2xl font-bold text-white mb-4">Image Editor</h2>
        <p>Go to the "Create" or "Extract" tab to select an image to edit.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full">
      <div className="lg:w-1/3 flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-4">Edit Image with AI</h2>
        <p className="text-slate-400 mb-6 text-sm">Describe the changes you want to make to the image.</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="edit-prompt" className="block text-sm font-medium text-slate-300 mb-2">Editing Instruction</label>
            <textarea
              id="edit-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Add sunglasses and a party hat"
              className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !imageToEdit}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isLoading ? <><Spinner /> Applying Edit...</> : <><WandSparklesIcon className="w-5 h-5"/> Generate Edit</>}
          </button>
        </form>
        {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
      </div>

      <div className="lg:w-2/3 flex flex-col items-center justify-center bg-slate-900/50 rounded-lg p-4 border border-slate-700 min-h-[400px]">
        {isLoading && (
            <div className="flex flex-col items-center gap-4 text-slate-400">
              <Spinner size="lg" />
              <p>The AI is working its magic...</p>
            </div>
        )}
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full">
            <div className="text-center flex flex-col">
              <h3 className="text-lg font-semibold mb-2 text-slate-300">Original</h3>
              <img src={imageToEdit} alt="Original" className="w-full h-auto object-contain rounded-md" />
            </div>
            <div className="text-center flex flex-col">
              <h3 className="text-lg font-semibold mb-2 text-slate-300">Edited</h3>
              {editedImage ? (
                <div className="flex flex-col flex-grow">
                  <img src={editedImage} alt="Edited thumbnail" className="w-full h-auto object-contain rounded-md shadow-lg" />
                  <a
                    href={editedImage}
                    download="edited_thumbnail.png"
                    className="mt-4 w-full block text-center bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-200"
                  >
                    Download
                  </a>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full bg-slate-800 rounded-md text-slate-500 p-4">
                  <p>Your edited image will appear here.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThumbnailEditor;
