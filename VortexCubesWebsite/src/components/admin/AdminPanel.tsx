import React from 'react';
import Sidebar from './Sidebar';
import AdminHeader from './AdminHeader';
import Dashboard from './Dashboard';
import Projects from './Projects';
import Messages from './Messages';
import Settings from './Settings';
import Careers from './Careers';
import BenchResourceAdmin from './Benchresource';
import Services from './Services';
import { useAuth } from '../../contexts/AuthContext';

export type AdminPage =
  | 'dashboard'
  | 'projects'
  | 'careers'
  | 'messages'
  | 'settings'
  | 'bench-resources'
  | 'services';

const AdminPanel: React.FC = () => {
  const { loading, isAdmin, user } = useAuth();
  const [activePage, setActivePage] = React.useState<AdminPage>('dashboard');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    if (loading) return;
    if (!user) {
      window.location.href = '/login';
      return;
    }
    if (!isAdmin) {
      window.location.href = '/';
    }
  }, [loading, isAdmin, user]);

  const renderPage = () => {
    switch (activePage) {
      case 'projects':
        return <Projects />;

      case 'careers':
        return <Careers />;

      case 'bench-resources':
        return <BenchResourceAdmin />;

      case 'messages':
        return <Messages />;

      case 'settings':
        return <Settings />;

      case 'dashboard':
        return <Dashboard />;

      default:
        return <Services />;
    }
  };

  if (loading || !isAdmin) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#07070a',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
        }}
      >
        {loading ? 'Loading admin panel...' : 'Redirecting...'}
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#07070a',
        color: '#ffffff',
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AdminHeader
          activePage={activePage}
          setSidebarOpen={setSidebarOpen}
        />

        <main
          style={{
            flex: 1,
            padding: '30px',
            overflowY: 'auto',
          }}
        >
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;