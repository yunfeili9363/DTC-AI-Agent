import React, { useState } from 'react';
import { generateProductImage } from '../services/geminiService';
import { Image as ImageIcon, Download, RefreshCw, Wand2 } from 'lucide-react';

const ImageGenTab: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;
    setLoading(true);
    try {
      const imgData = await generateProductImage(prompt);
      setGeneratedImage(imgData);
    } catch (err) {
      console.error(err);
      alert("Image generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">AI Studio Photography</h2>
        <p className="text-gray-400">Create professional product lifestyle shots with Imagen 4.0.</p>
      </header>

      <div className="bg-gray-800 border border-gray-700 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-1">
            <div className="aspect-square w-full bg-gray-900 relative group flex items-center justify-center overflow-hidden rounded-2xl">
            {loading ? (
                <div className="flex flex-col items-center justify-center text-blue-400">
                <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                <p className="animate-pulse font-medium">Rendering high-res image...</p>
                </div>
            ) : generatedImage ? (
                <>
                <img src={generatedImage} alt="Generated Product" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4 backdrop-blur-sm">
                    <a 
                    href={generatedImage} 
                    download={`product-gen-${Date.now()}.jpg`}
                    className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold flex items-center hover:bg-gray-100 transition-colors"
                    >
                    <Download className="w-4 h-4 mr-2" /> Download
                    </a>
                </div>
                </>
            ) : (
                <div className="text-center text-gray-600">
                <ImageIcon className="w-20 h-20 mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">Ready to Create</p>
                <p className="text-sm opacity-60">Enter a prompt below</p>
                </div>
            )}
            </div>
        </div>

        <div className="p-6 bg-gray-800">
            <form onSubmit={handleGenerate} className="relative">
            <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your product shot (e.g., A sleek silver coffee thermos on a rustic wooden table in a cozy forest cabin)"
                className="w-full bg-gray-900 border border-gray-600 text-white rounded-xl pl-4 pr-32 py-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button
                type="submit"
                disabled={loading || !prompt}
                className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 rounded-lg font-medium transition-colors flex items-center disabled:opacity-50"
            >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <><Wand2 className="w-4 h-4 mr-2" /> Generate</>}
            </button>
            </form>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {['Minimalist perfume bottle on marble', 'Cyberpunk sneakers neon lights', 'Organic tea packaging on leaves'].map(s => (
                    <button key={s} onClick={() => setPrompt(s)} className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors">
                        {s}
                    </button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGenTab;
