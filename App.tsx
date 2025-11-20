import React, { useState } from 'react';
import Layout from './components/Layout';
import ResearchTab from './components/ResearchTab';
import CopywritingTab from './components/CopywritingTab';
import ImageGenTab from './components/ImageGenTab';
import VideoTab from './components/VideoTab';
import { AppTab } from './types';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<AppTab>(AppTab.RESEARCH);

  const renderContent = () => {
    switch (currentTab) {
      case AppTab.RESEARCH:
        return <ResearchTab />;
      case AppTab.COPYWRITING:
        return <CopywritingTab />;
      case AppTab.IMAGES:
        return <ImageGenTab />;
      case AppTab.VIDEO:
        return <VideoTab />;
      default:
        return <ResearchTab />;
    }
  };

  return (
    <Layout currentTab={currentTab} onTabChange={setCurrentTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
