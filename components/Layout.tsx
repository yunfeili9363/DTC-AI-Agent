import React from 'react';
import { AppTab } from '../types';
import { ShoppingBag, PenTool, Image as ImageIcon, Video, TrendingUp } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentTab, onTabChange }) => {
  const navItems = [
    { id: AppTab.RESEARCH, label: 'Market Research', icon: TrendingUp, desc: '趋势选品' },
    { id: AppTab.COPYWRITING, label: 'Copywriting', icon: PenTool, desc: '智能文案' },
    { id: AppTab.IMAGES, label: 'Visual Assets', icon: ImageIcon, desc: '图片生成' },
    { id: AppTab.VIDEO, label: 'Video Studio', icon: Video, desc: 'Veo 视频' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-950 border-r border-gray-800 flex-shrink-0 fixed h-full z-20">
        <div className="p-6 flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">DTC AI <span className="text-blue-500">Agent</span></span>
        </div>
        
        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                currentTab === item.id 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
              }`}
            >
              <item.icon className={`w-5 h-5 ${currentTab === item.id ? 'text-blue-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
              <div className="flex flex-col items-start">
                <span className="font-medium">{item.label}</span>
                <span className="text-xs opacity-60">{item.desc}</span>
              </div>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-0 w-full px-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-4 border border-white/10">
            <p className="text-xs text-blue-200 mb-1">Powered by</p>
            <p className="font-semibold text-sm text-white">Gemini 2.5 & Veo</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto min-h-screen">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
