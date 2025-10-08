import { useState } from "react";
import Header from "./layout/Header";
import ComponentCatalog from "./catalog/ComponentCatalog";
import ComponentDetail from "./catalog/ComponentDetail";
import BuildPlanner from "./build/BuildPlanner";
import CommunityFeed from "./community/CommunityFeed";
import UserProfile from "./profile/UserProfile";
import AuthModal from "./auth/AuthModal";
import { AuthProvider, useAuth } from "./auth/AuthProvider";
import { Component, PCBuild } from "../types/component";

type ViewType = 'catalog' | 'detail' | 'build' | 'community' | 'profile';

function HomeContent() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>('catalog');
  const [selectedComponent, setSelectedComponent] = useState<Component | null>(null);
  const [selectedBuild, setSelectedBuild] = useState<PCBuild | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleComponentSelect = (component: Component) => {
    setSelectedComponent(component);
    setCurrentView('detail');
  };

  const handleBackToCatalog = () => {
    setCurrentView('catalog');
    setSelectedComponent(null);
    setSelectedBuild(null);
  };

  const handleStartBuild = () => {
    setCurrentView('build');
  };

  const handleViewCommunity = () => {
    setCurrentView('community');
  };

  const handleViewProfile = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setCurrentView('profile');
  };

  const handleViewBuild = (build: PCBuild) => {
    setSelectedBuild(build);
    setCurrentView('build');
  };

  const handleAuthRequired = () => {
    if (!user) {
      setShowAuthModal(true);
      return false;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onStartBuild={handleStartBuild}
        onBackToCatalog={handleBackToCatalog}
        onViewCommunity={handleViewCommunity}
        onViewProfile={handleViewProfile}
        onAuthRequired={handleAuthRequired}
        currentView={currentView}
        user={user}
      />
      
      <main className="container mx-auto px-4 py-6">
        {currentView === 'catalog' && (
          <ComponentCatalog onComponentSelect={handleComponentSelect} />
        )}
        
        {currentView === 'detail' && selectedComponent && (
          <ComponentDetail 
            component={selectedComponent}
            onBack={handleBackToCatalog}
          />
        )}
        
        {currentView === 'build' && (
          <BuildPlanner 
            onBack={handleBackToCatalog}
            initialBuild={selectedBuild}
          />
        )}

        {currentView === 'community' && (
          <CommunityFeed onViewBuild={handleViewBuild} />
        )}

        {currentView === 'profile' && (
          <UserProfile onClose={handleBackToCatalog} />
        )}
      </main>

      <AuthModal 
        open={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
}

function Home() {
  return (
    <AuthProvider>
      <HomeContent />
    </AuthProvider>
  );
}

export default Home;