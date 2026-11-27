import { useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/navigation/Header';
import { CookieConsentBanner } from './components/ui/CookieConsentBanner';
import { RouterProvider, useRouter } from './lib/navigation/RouterContext';
import { ContactPage } from './pages/ContactPage';
import { DesignPage } from './pages/DesignPage';
import { HomePage } from './pages/HomePage';
import { InnovationPage } from './pages/InnovationPage';
import { ModelDetailPage } from './pages/ModelDetailPage';
import { ModelsPage } from './pages/ModelsPage';
import { MotorsportPage } from './pages/MotorsportPage';
import { NewsPage } from './pages/NewsPage';

function RouteView() {
  const { pathname } = useRouter();
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (normalized === '/') {
    return <HomePage />;
  }
  if (normalized === '/models') {
    return <ModelsPage />;
  }
  if (normalized.startsWith('/models/')) {
    const slug = normalized.slice('/models/'.length);
    return <ModelDetailPage slug={slug} />;
  }
  if (normalized === '/design') {
    return <DesignPage />;
  }
  if (normalized === '/innovation') {
    return <InnovationPage />;
  }
  if (normalized === '/motorsport') {
    return <MotorsportPage />;
  }
  if (normalized === '/news') {
    return <NewsPage />;
  }
  if (normalized === '/contact') {
    return <ContactPage />;
  }

  return <HomePage />;
}

function AppShell() {
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  const handleSaveConsent = (mode: 'all' | 'essential') => {
    try {
      window.localStorage.setItem('valmora_cookie_consent', mode);
    } catch {
      // Ignore storage failures
    }
    setCookieBannerVisible(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070708] text-[#F4F4F5]">
      <Header />
      <main className="flex-1">
        <RouteView />
      </main>
      <Footer onOpenCookieSettings={() => setCookieBannerVisible(true)} />
      <CookieConsentBanner
        visible={cookieBannerVisible}
        onSaveConsent={handleSaveConsent}
        onDismiss={() => setCookieBannerVisible(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
