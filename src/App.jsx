import { useState, useEffect, Suspense, lazy, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
gsap.registerPlugin(ScrollTrigger, TextPlugin, useGSAP);

// Layout
import Footer from "./components/layout/Footer/Footer"
import Header from "./components/layout/Header/Header"

// Ui
import Loader from "./components/ui/Loader/Loader";
import SmoothScroll from "./components/ui/SmoothScroll/SmoothScroll";
import { scrollToElement } from "./components/ui/SmoothScroll/scrollLock";
import GlobalNoise from "./components/ui/GlobalNoise/GlobalNoise";
import CustomCursor from "./components/ui/CustomCursor/CustomCursor";

// Lazy Load Pages
const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const NewsArticlePage = lazy(() => import('./pages/NewsArticlePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const ArmoryPage = lazy(() => import('./pages/ArmoryPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

import { CartProvider } from './context/CartContext';
import CartDrawer from './features/cart/CartDrawer';
import CartToast from './features/cart/CartToast';
import CheckoutOverlay from './features/checkout/CheckoutOverlay';

// Helper
const ScrollToTop = () => {
  // `key` changes on every click, so repeating the same link scrolls again
  const { pathname, hash, key, state } = useLocation();
  const lastPathname = useRef(null);

  useEffect(() => {
    const isSamePage = lastPathname.current === pathname;
    lastPathname.current = pathname;
    // Filters update the address too, but shouldn't move the page
    if (isSamePage && state?.keepScroll) return;

    if (hash) {
      const id = hash.replace('#', '');
      let attempts = 0;
      // Coming from another page, the section may still be loading
      const timer = setInterval(() => {
        const el = document.getElementById(id);
        attempts += 1;
        if (el) {
          // Refresh first: it would cancel a scroll already under way
          ScrollTrigger.refresh();
          // On a direct visit the loading screen hides the jump, so there is nothing to animate
          scrollToElement(el, { instant: key === 'default' });
        }
        if (el || attempts >= 30) clearInterval(timer);
      }, 120);
      return () => clearInterval(timer);
    }

    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, hash, key, state]);

  return null;
};

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <SmoothScroll>
      <GlobalNoise />
      <CustomCursor />

      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      <Header />
      <Suspense fallback={<div style={{ height: '100vh', background: '#0a0a0f' }}></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsArticlePage />} />
          <Route path="/armory" element={<ArmoryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      <Footer />
    </SmoothScroll>
  );
}

function App() {
  return (
    <Router>
      <CartProvider>
        <ScrollToTop />
        <CartDrawer />
        <CartToast />
        <CheckoutOverlay />
        <AppContent />
      </CartProvider>
    </Router>
  )
}

export default App
