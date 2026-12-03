/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useState } from 'react';
import { FirebaseGuideModal } from './components/FirebaseGuideModal';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { WelcomeZhooModal } from './components/WelcomeZhooModal';
import { AppProvider, useApp } from './context/AppContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { BookingPage } from './pages/BookingPage';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { ServicesPage } from './pages/ServicesPage';

const WELCOME_STORAGE_KEY = 'eventpro_welcome_zhoo_seen_v1';

const AppShell: React.FC = () => {
  const { route, markIntroReady } = useApp();
  const [showWelcome, setShowWelcome] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    markIntroReady();
    try {
      const hasSeen = window.localStorage.getItem(WELCOME_STORAGE_KEY) === 'true';
      if (!hasSeen) {
        setShowWelcome(true);
      }
    } catch {
      setShowWelcome(true);
    }
  }, [markIntroReady]);

  const handleCloseWelcome = useCallback(() => {
    setShowWelcome(false);
    try {
      window.localStorage.setItem(WELCOME_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'packages':
        return <PackagesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'booking':
        return <BookingPage />;
      case 'client':
        return <ClientPortalPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3] text-[#101010]">
      <LoadingScreen durationMs={8000} onComplete={handleLoaderComplete} />
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      {route !== 'admin' && <Footer />}
      <WelcomeZhooModal isOpen={showWelcome} onClose={handleCloseWelcome} />
      <FirebaseGuideModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
