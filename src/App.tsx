import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ProductsPage from './components/ProductsPage';
import AboutPage from './components/AboutPage';
import SolutionsPage from './components/SolutionsPage';
import SupportPage from './components/SupportPage';
import ContactPage from './components/ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'about':
        return <AboutPage />;
      case 'solutions':
        return <SolutionsPage />;
      case 'support':
        return <SupportPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-zc-bg-900 font-body">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="relative">
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;