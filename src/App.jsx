import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProjectPage = lazy(() => import('./pages/ProjectPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#0A0C10] flex items-center justify-center" aria-label="Loading">
      <div className="flex items-center gap-3 text-[#A6AFB8]">
        <span className="inline-block h-2 w-2 rounded-full bg-[#B9F06A] animate-pulse" />
        <span className="font-display tracking-[0.2em] text-sm uppercase">Loading</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
