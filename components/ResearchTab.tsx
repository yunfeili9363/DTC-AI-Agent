import React, { useState } from 'react';
import { searchMarketTrends } from '../services/geminiService';
import { Search, Loader2, ExternalLink, TrendingUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ResearchTab: React.FC = () => {
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ analysis: string; sources: { title: string; uri: string }[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche.trim()) return;
    setLoading(true);
    try {
      const data = await searchMarketTrends(niche);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-white mb-2">Market Intelligence</h2>
        <p className="text-gray-400">Use Gemini Search Grounding to analyze real-time market trends and find winning products.</p>
      </header>

      <form onSubmit={handleSearch} className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          placeholder="Enter a niche (e.g., 'Outdoor Camping Gear', 'Pet Accessories', 'Smart Home')"
          className="block w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-lg"
        />
        <button
          type="submit"
          disabled={loading || !niche}
          className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Analyze Trend'}
        </button>
      </form>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4 text-blue-400">
                <TrendingUp className="w-5 h-5" />
                <h3 className="font-semibold uppercase tracking-wider text-sm">Strategic Analysis</h3>
              </div>
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{result.analysis}</ReactMarkdown>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 sticky top-6">
              <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-4">Sources</h3>
              {result.sources.length > 0 ? (
                <ul className="space-y-3">
                  {result.sources.map((source, idx) => (
                    <li key={idx}>
                      <a 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block p-3 bg-gray-900/50 rounded-lg hover:bg-gray-700 transition-colors border border-gray-800 hover:border-gray-600 group"
                      >
                        <p className="text-sm font-medium text-gray-300 group-hover:text-blue-400 line-clamp-2">{source.title}</p>
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                           <ExternalLink className="w-3 h-3 mr-1" />
                           <span className="truncate">{new URL(source.uri).hostname}</span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic text-sm">No specific sources cited.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResearchTab;
