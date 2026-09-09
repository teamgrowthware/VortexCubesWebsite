import './complete-styles.css';
import './animations.css';
import './responsive-fixes.css';
import './admin.css';

import Header from './components/Header';
import Footer from './components/Footer';
import { PageRouter } from './sitePages';

import { ProjectModalProvider } from './contexts/ProjectModalContext';
import ProjectModal from './components/ProjectModal';

import Login from './components/Login';
import Signup from './components/Signup';
import AdminPanel from './components/admin/AdminPanel';
import { AuthProvider } from './contexts/AuthContext';

// Import Privacy Policy and Terms & Conditions components
import PrivacyPage from './components/privacyPolicy';
import TermsPage from './components/terms&Condition';

function AppShell() {
  const pathname = window.location.pathname;

  const isAdminRoute = pathname.startsWith('/admin');

  // Login Page
  if (pathname === '/login') {
    return <Login />;
  }

  // Signup Page
  if (pathname === '/signup') {
    return <Signup />;
  }

  // Admin Panel
  if (isAdminRoute) {
    return <AdminPanel />;
  }

  // Privacy Policy Page
  if (pathname === '/privacy-policy') {
    return (
      <div className="App w-full">
        <Header />
        <main className="w-full page-content">
          <PrivacyPage />
        </main>
        <Footer />
      </div>
    );
  }

  // Terms & Conditions Page
  if (pathname === '/terms-and-condition') {
    return (
      <div className="App w-full">
        <Header />
        <main className="w-full page-content">
          <TermsPage />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <ProjectModalProvider>
      <div className="App w-full">
        {/* Header */}
        {!isAdminRoute && <Header />}

        {/* Main Content */}
        <main
          className={`w-full page-content ${
            isAdminRoute ? 'admin-page-content' : ''
          }`}
        >
          <PageRouter pathname={pathname} />
        </main>

        {/* Footer */}
        {!isAdminRoute && <Footer />}

        {/* Project Modal */}
        {!isAdminRoute && <ProjectModal />}
      </div>
    </ProjectModalProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;