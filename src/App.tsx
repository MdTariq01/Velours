import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LetterProvider } from './context/LetterContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { TemplatesPage } from './pages/TemplatesPage';
import { CreatePage } from './pages/CreatePage';
import { PreviewPage } from './pages/PreviewPage';
import { RecipientPage } from './pages/RecipientPage';
import { BouquetCreatePage } from './pages/BouquetCreatePage';
import { BouquetRecipientPage } from './pages/BouquetRecipientPage';
import {
  AboutPage,
  ContactPage,
  NotFoundPage,
  PrivacyPage,
  TermsPage,
} from './pages/InfoPages';

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const isDistractionFree =
    pathname.startsWith('/open/') ||
    pathname === '/preview' ||
    (pathname.startsWith('/bouquet/') && pathname !== '/bouquet/create');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {!isDistractionFree && <Navbar />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="/open/:shareId" element={<RecipientPage />} />
          <Route path="/open/demo" element={<RecipientPage />} />
          <Route path="/bouquet/create" element={<BouquetCreatePage />} />
          <Route path="/bouquet/:shareId" element={<BouquetRecipientPage />} />
          <Route path="/bouquet/demo" element={<BouquetRecipientPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      {!isDistractionFree && <Footer />}
    </div>
  );
};

export function App() {
  return (
    <LetterProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LetterProvider>
  );
}

export default App;
