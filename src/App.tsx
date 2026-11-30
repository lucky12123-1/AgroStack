import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar, Footer, ScrollToTop } from './components/layout';
import { PlantLoader } from './components/loader';
import { AppRoutes } from './routes';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <HelmetProvider>
      <BrowserRouter>
        {isLoading ? (
          <PlantLoader onComplete={() => setIsLoading(false)} />
        ) : (
          <>
            <ScrollToTop />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white focus:outline-none"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content">
              <AppRoutes />
            </main>
            <Footer />
          </>
        )}
      </BrowserRouter>
    </HelmetProvider>
  );
}
