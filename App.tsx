import React, { useState, useEffect } from 'react';
import { Page } from './types';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Sommelier } from './components/Sommelier';
import { EventPopup } from './components/EventPopup';
import { Home } from './pages/Home';
import { MenuPage } from './pages/MenuPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { MenuProvider } from './context/MenuContext';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home setPage={setCurrentPage} />;
      case Page.MENU:
        return <MenuPage />;
      case Page.RESERVATIONS:
        return <ReservationsPage />;
      case Page.CONTACT:
        return <ContactPage />;
      case Page.ADMIN:
        return <AdminPage />;
      default:
        return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <MenuProvider>
      <div className="min-h-screen flex flex-col font-sans text-gray-900">
        <EventPopup />
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
        
        <main className="flex-grow">
          {renderPage()}
        </main>

        <Sommelier />
        <Footer onNavigate={setCurrentPage} />
      </div>
    </MenuProvider>
  );
};

export default App;