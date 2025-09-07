import React, { useState } from 'react';
import Spinner from './Spinner';
import { LinkIcon, PencilSquareIcon, DownloadIcon } from './icons/Icons';

interface ThumbnailExtractorProps {
  onEditImage: (imageUrl: string) => void;
}

const ThumbnailExtractor: React.FC<ThumbnailExtractorProps> = ({ onEditImage }) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoKey, setVideoKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const extractVideoID = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setVideoKey(null);
    if (!youtubeUrl.trim()) {
      setError('Please enter a YouTube URL.');
      return;
    }
    setIsLoading(true);
    const id = extractVideoID(youtubeUrl);
    if (id) {
      setVideoKey(id);
    } else {
      setError('Could not find a valid YouTube video ID in the URL.');
    }
    setIsLoading(false);
  };

  const resolutions = [
    { name: 'Max Resolution', key: 'maxresdefault' },
    { name: 'Standard Definition', key: 'sddefault' },
    { name: 'High Quality', key: 'hqdefault' },
    { name: 'Medium Quality', key: 'mqdefault' },
    { name: 'Default', key: 'default' },
  ];

  const ThumbnailDisplay = ({ videoId }: { videoId: string }) => (
    <div className="mt-6">
        <h3 className="text-lg font-semibold text-white mb-4">Available Thumbnails</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resolutions.map(res => {
            const url = `https://img.youtube.com/vi/${videoId}/${res.key}.jpg`;
            const [isImageVisible, setIsImageVisible] = useState(true);

            if (!isImageVisible) return null;

            return (
            <div key={res.key} className="bg-slate-900/50 p-3 rounded-lg border border-slate-700 flex flex-col">
                <img 
                src={url} 
                alt={`${res.name} thumbnail`} 
                className="w-full rounded-md object-cover flex-grow" 
                onError={() => setIsImageVisible(false)}
                />
                <p className="text-sm text-slate-300 mt-3 font-semibold">{res.name}</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                <a href={url} target="_blank" rel="noopener noreferrer" download={`${videoId}_${res.key}.jpg`} className="flex items-center justify-center gap-1 bg-green-600 text-white font-semibold py-2 px-2 rounded-md hover:bg-green-700 transition-colors duration-200 text-xs">
                    <DownloadIcon className="w-4 h-4" /> Download
                </a>
                <button onClick={() => onEditImage(url)} className="flex items-center justify-center gap-1 bg-blue-600 text-white font-semibold py-2 px-2 rounded-md hover:bg-blue-700 transition-colors duration-200 text-xs">
                    <PencilSquareIcon className="w-4 h-4" /> Edit
                </button>
                </div>
            </div>
            );
        })}
        </div>
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-4">Extract Thumbnail from YouTube</h2>
      <p className="text-slate-400 mb-6 text-sm">Paste a YouTube video URL below to see all available thumbnail images.</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          className="flex-grow p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? <Spinner /> : <LinkIcon className="w-5 h-5"/>}
          <span>Extract</span>
        </button>
      </form>
      {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
      
      {videoKey && <ThumbnailDisplay videoId={videoKey} />}
    </div>
  );
};

export default ThumbnailExtractor;
