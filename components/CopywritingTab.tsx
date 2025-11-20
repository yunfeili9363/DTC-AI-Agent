import React, { useState } from 'react';
import { generateProductCopy } from '../services/geminiService';
import { PenTool, Copy, Check, Hash, FileText, Target } from 'lucide-react';

const CopywritingTab: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [features, setFeatures] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!productName || !features) return;
    setLoading(true);
    try {
      const data = await generateProductCopy(productName, features);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Input Section */}
      <div className="space-y-6">
        <header>
          <h2 className="text-3xl font-bold text-white mb-2">Smart Copywriter</h2>
          <p className="text-gray-400">Generate high-converting product descriptions and ad hooks instantly.</p>
        </header>

        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Product Name</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="e.g., UltraLight Hiking Backpack"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Key Features / Keywords</label>
            <textarea
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              rows={5}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
              placeholder="e.g., Waterproof, 30L capacity, ergonomic design, lightweight..."
            />
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !productName}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-blue-900/30 transition-all flex justify-center items-center disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div> Generating...</span>
            ) : (
              <span className="flex items-center"><PenTool className="w-5 h-5 mr-2" /> Generate Magic Copy</span>
            )}
          </button>
        </div>
      </div>

      {/* Output Section */}
      <div className="space-y-6">
        {!result && !loading && (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-800 rounded-2xl p-12">
            <PenTool className="w-16 h-16 mb-4 opacity-20" />
            <p>Your AI-generated copy will appear here.</p>
          </div>
        )}

        {result && (
          <div className="space-y-4 animate-fade-in pb-8">
            {/* Title Card */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 relative group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center text-blue-400 space-x-2">
                   <FileText className="w-4 h-4" />
                   <span className="text-xs font-bold uppercase tracking-wider">Product Title</span>
                </div>
                <button onClick={() => copyToClipboard(result.title, 'title')} className="text-gray-500 hover:text-white transition-colors">
                  {copiedField === 'title' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xl font-semibold text-white">{result.title}</p>
            </div>

            {/* Description Card */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 relative group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center text-purple-400 space-x-2">
                   <Target className="w-4 h-4" />
                   <span className="text-xs font-bold uppercase tracking-wider">SEO Description</span>
                </div>
                <button onClick={() => copyToClipboard(result.seoDescription, 'desc')} className="text-gray-500 hover:text-white transition-colors">
                  {copiedField === 'desc' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-gray-300 leading-relaxed">{result.seoDescription}</p>
            </div>

            {/* Features List */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-green-400 mb-3">Key Highlights</h3>
              <ul className="space-y-2">
                {result.features?.map((feat: string, i: number) => (
                  <li key={i} className="flex items-start text-gray-300">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Ad Hooks */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-3 flex items-center"><Hash className="w-3 h-3 mr-1" /> Social Hooks</h3>
              <div className="space-y-3">
                {result.adHooks?.map((hook: string, i: number) => (
                   <div key={i} className="bg-gray-950/50 p-3 rounded-lg border border-gray-800 text-gray-200 text-sm font-medium italic">
                     "{hook}"
                   </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CopywritingTab;
