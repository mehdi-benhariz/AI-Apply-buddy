'use client';
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { GenerateEmail } from "@/components/GenerateEmail";
import { GenerateCoverLetter } from "@/components/GenerateCoverLetter";
import { TrackCompanies } from "@/components/TrackCompanies";
import { Settings } from "@/components/Settings";

export type ActiveTab = 'email' | 'coverletter' | 'track' | 'settings';

const Index = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('email');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'email':
        return <GenerateEmail />;
      case 'coverletter':
        return <GenerateCoverLetter />;
      case 'track':
        return <TrackCompanies />;
      case 'settings':
        return <Settings />;
      default:
        return <GenerateEmail />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Index;