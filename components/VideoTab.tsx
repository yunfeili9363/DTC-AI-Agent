import React, { useState, useEffect } from 'react';
import { generateProductVideo, checkVeoKey, openVeoKeySelector } from '../services/geminiService';
import { Video, Film, AlertCircle, Lock, CheckCircle2 } from 'lucide-react';

const VideoTab: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean>(false);
  const [keyCheckLoading, setKeyCheckLoading] = useState(true);

  useEffect(() => {
    verifyKey();
  }, []);

  const verifyKey = async () => {
    try {
      const valid = await checkVeoKey();
      setHasKey(valid);
    } catch (e) {
      console.error(e);
    } finally {
      setKeyCheckLoading(false);
    }
  };

  const handleSelectKey = async () => {
    try {
      await openVeoKeySelector();
      // Assume success or check again after a slight delay for race condition
      setTimeout(verifyKey, 1000);
    } catch (e) {
      console.error("Key selection failed", e);
    }
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setVideoUrl(null);
    try {
      const url = await generateProductVideo(prompt);
      setVideoUrl(url);
    } catch (err) {
      console.error(err);
      alert("Video generation failed. Make sure you selected a billing-enabled project.");
    } finally {
      setLoading(false);
    }
  };

  if (keyCheckLoading) {
      return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>;
  }

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-6 text-center">
        <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700 max-w-lg shadow-2xl">
          <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
             <Lock className="w-8 h-8 text-yellow-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Veo Access Required</h2>
          <p className="text-gray-400 mb-6">
            Video generation uses the premium Veo model. You must select a Google Cloud project with billing enabled to proceed.
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-xl transition-colors"
          >
            Select API Key & Project
          </button>
          <div className="mt-4 text-xs text-gray-500">
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-gray-300">
              Read about billing documentation
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
         <header>
            <h2 className="text-3xl font-bold text-white mb-2">Veo Video Studio</h2>
            <p className="text-gray-400">Generate 1080p vertical videos for TikTok & Reels using the Veo model.</p>
            <div className="flex items-center text-green-500 text-sm mt-2 bg-green-500/10 w-fit px-3 py-1 rounded-full">
                <CheckCircle2 className="w-4 h-4 mr-1.5" /> Veo Access Granted
            </div>
        </header>

        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Video Concept</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none mb-4"
              placeholder="Describe the scene: 'Slow motion pour of coffee into a glass cup, sunrise lighting, 4k cinematic'"
            />
            
            <div className="bg-gray-900/50 rounded-lg p-4 mb-6 border border-gray-800">
                <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-400">
                        <p className="font-medium text-gray-300 mb-1">Generation Process</p>
                        <p>Veo video generation typically takes 1-2 minutes. Please keep this tab open while we render your masterpiece.</p>
                    </div>
                </div>
            </div>

            <button
                onClick={handleGenerate}
                disabled={loading || !prompt}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-900/30 transition-all flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? (
                    <span className="flex items-center animate-pulse">
                        <Video className="w-5 h-5 mr-2 animate-bounce" /> Rendering Video...
                    </span>
                ) : (
                    <span className="flex items-center">
                        <Film className="w-5 h-5 mr-2" /> Generate Video
                    </span>
                )}
            </button>
        </div>
      </div>

      <div className="flex items-center justify-center bg-black rounded-3xl border border-gray-800 overflow-hidden min-h-[500px] relative">
        {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/80 backdrop-blur-sm">
                <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <Video className="absolute inset-0 m-auto text-purple-400 w-8 h-8" />
                </div>
                <p className="text-purple-300 font-medium text-lg animate-pulse">Creating Video...</p>
                <p className="text-gray-500 text-sm mt-2">This may take a moment</p>
            </div>
        )}

        {videoUrl ? (
            <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-contain max-h-[600px]" 
            />
        ) : (
            <div className="text-center text-gray-700 p-8">
                <div className="w-20 h-20 border-2 border-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8" />
                </div>
                <p className="text-lg font-medium">No Video Generated Yet</p>
                <p className="text-sm opacity-60 max-w-xs mx-auto mt-2">Enter a prompt and hit generate to see Veo in action.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default VideoTab;
