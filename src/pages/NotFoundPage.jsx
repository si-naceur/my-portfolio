import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';

export default function NotFoundPage({ message = "The page you're looking for doesn't exist." }) {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 120, paddingBottom: 80 }}>
        <div className="container-shell">
          <p className="section-kicker"><span>404</span></p>
          <h1 className="section-title" style={{ marginBottom: 16 }}>Page not found</h1>
          <p className="section-desc" style={{ marginBottom: 28 }}>{message}</p>
          <Link to="/" className="btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
