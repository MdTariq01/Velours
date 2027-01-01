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
import { JournalPage } from './pages/JournalPage';
import { JournalArticlePage } from './pages/JournalArticlePage';
import { SeoHead } from './components/seo/SeoHead';
import {
  AboutPage,
  ContactPage,
  NotFoundPage,
  PrivacyPage,
  TermsPage,
} from './pages/InfoPages';

const ROUTE_SEO: Record<string, { title: string; description: string; noIndex?: boolean }> = {
  '/': {
    title: 'Velours — Digital Letter Atelier & Illustrated Bouquets',
    description:
      'Create personal digital letters with 3D wax-sealed envelopes, animated typography, multimedia memories, and illustrated botanical bouquets.',
  },
  '/templates': {
    title: 'Letter Templates — Velours',
    description:
      'Explore 12 curated stationery templates including Classic Vintage, Love Notes, Minimal Elegance, Dark Academia, and Floral Garden.',
  },
  '/create': {
    title: 'Write a Letter — Velours Letter Studio',
    description:
      'Compose a personal digital letter with rich text formatting, animated typography, photos, videos, music, and voice notes.',
  },
  '/bouquet/create': {
    title: 'Digital Bouquet Atelier — Velours',
    description:
      'Arrange an illustrated botanical bouquet with roses, peonies, anemones, wrapping paper, and a ribbon bow, paired with a personal letter.',
  },
  '/journal': {
    title: 'The Velours Journal — Letter Writing & Creative Expression',
    description:
      'Essays, guides, and inspiration on letter writing, relationships, occasions, and digital correspondence.',
  },
  '/about': {
    title: 'About — Velours',
    description:
      'Learn about Velours, a digital letter atelier built for unhurried, meaningful correspondence and illustrated floral gifts.',
  },
  '/privacy': {
    title: 'Privacy Policy — Velours',
    description:
      'How Velours handles local browser drafts, shared letters, and attached media.',
  },
  '/terms': {
    title: 'Terms of Use — Velours',
    description:
      'Guidelines for creating and sharing digital letters and bouquets on Velours.',
  },
  '/contact': {
    title: 'Contact — Velours',
    description:
      'Get in touch with the Velours team for questions, feedback, or collaborations.',
  },
  '/preview': {
    title: 'Letter Preview — Velours',
    description: 'Private stationery preview.',
    noIndex: true,
  },
};

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const isDistractionFree =
    pathname.startsWith('/open/') ||
    pathname === '/preview' ||
    (pathname.startsWith('/bouquet/') && pathname !== '/bouquet/create');

  const isPrivateRoute =
    pathname.startsWith('/open/') ||
    pathname === '/preview' ||
    (pathname.startsWith('/bouquet/') && pathname !== '/bouquet/create');

  const seo = ROUTE_SEO[pathname] ?? {
    title: isPrivateRoute ? 'A Gift for You — Velours' : 'Page Not Found — Velours',
    description: 'Velours Digital Letter Atelier.',
    noIndex: true,
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title={seo.title}
        description={seo.description}
        path={pathname}
        noIndex={seo.noIndex}
      />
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
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<JournalArticlePage />} />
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
