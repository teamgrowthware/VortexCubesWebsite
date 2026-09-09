import React from 'react';

import type { AdminPage } from './AdminPanel';

import { useAuth } from '../../contexts/AuthContext';

interface AdminHeaderProps {
  activePage: AdminPage;
  setSidebarOpen: (open: boolean) => void;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({
  activePage,
  setSidebarOpen,
}) => {
  const { user, logout } = useAuth();

  // All AdminPage values must be included here
  const titles: Record<AdminPage, string> = {
    dashboard: 'Dashboard',
    projects: 'Projects',
    careers: 'Careers',
    messages: 'Messages',
    settings: 'Settings',
    'bench-resources': 'Bench Resources',
    services: 'Services',
  };

  const initials = (user?.name || 'AD')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <header className="admin-header">
        <div className="admin-header-inner">

          {/* Left Section */}
          <div className="admin-header-left">

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="admin-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <span />
              <span />
              <span />
            </button>

            {/* Page Title */}
            <div className="admin-title-wrapper">
              <h1 className="admin-page-title">
                {titles[activePage]}
              </h1>

              <p className="admin-page-subtitle">
                Manage your platform
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="admin-header-right">

            {/* Notification */}
            <button
              type="button"
              className="admin-header-icon-button"
              title="Notifications"
              aria-label="Notifications"
            >
              <span className="notification-icon">♢</span>
            </button>

            {/* Logout */}
            <button
              type="button"
              className="admin-logout-button"
              onClick={logout}
            >
              Log out
            </button>

            {/* Admin Avatar */}
            <div
              className="admin-avatar"
              title={user?.name || 'Admin'}
            >
              {initials}
            </div>
          </div>
        </div>
      </header>

      <style>{`
        /* ========================================
           ADMIN HEADER
           ======================================== */

        .admin-header {
          position: fixed;
          top: 0;
          right: 0;
          left: 255px; /* Sidebar width */
          z-index: 30;

          height: 82px;
          min-height: 82px;

          background: rgba(0, 0, 0, 0.72);

          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);

          border-bottom: 1px solid rgba(255, 255, 255, 0.08);

          box-sizing: border-box;

          transition: left 0.3s ease;
        }

        .admin-header-inner {
          width: 100%;
          height: 100%;

          margin: 0 auto;
          padding: 0 30px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          box-sizing: border-box;
        }

        /* ========================================
           LEFT SECTION
           ======================================== */

        .admin-header-left {
          display: flex;
          align-items: center;

          gap: 15px;

          min-width: 0;
        }

        .admin-title-wrapper {
          min-width: 0;
        }

        .admin-page-title {
          margin: 0;

          color: #ffffff;

          font-size: 20px;
          line-height: 1.2;
          font-weight: 600;

          letter-spacing: -0.02em;

          white-space: nowrap;
        }

        .admin-page-subtitle {
          margin: 4px 0 0;

          color: rgba(255, 255, 255, 0.40);

          font-size: 11px;
          line-height: 1.2;
          font-weight: 400;

          white-space: nowrap;
        }

        /* ========================================
           MOBILE MENU BUTTON
           ======================================== */

        .admin-menu-button {
          display: none;

          width: 38px;
          height: 38px;

          padding: 0;

          align-items: center;
          justify-content: center;
          flex-direction: column;

          gap: 5px;

          background: rgba(255, 255, 255, 0.04);

          border: 1px solid rgba(255, 255, 255, 0.10);
          border-radius: 10px;

          cursor: pointer;

          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            transform 0.25s ease;
        }

        .admin-menu-button span {
          display: block;

          width: 17px;
          height: 2px;

          background: #ffffff;

          border-radius: 2px;

          transition: transform 0.25s ease;
        }

        .admin-menu-button:hover {
          background: rgba(255, 255, 255, 0.09);

          border-color: rgba(255, 255, 255, 0.20);

          transform: translateY(-1px);
        }

        .admin-menu-button:active {
          transform: scale(0.95);
        }

        /* ========================================
           RIGHT SECTION
           ======================================== */

        .admin-header-right {
          display: flex;
          align-items: center;

          gap: 12px;
        }

        /* ========================================
           NOTIFICATION BUTTON
           ======================================== */

        .admin-header-icon-button {
          width: 38px;
          height: 38px;

          padding: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          background: rgba(255, 255, 255, 0.035);

          border: 1px solid rgba(255, 255, 255, 0.10);
          border-radius: 10px;

          color: #ffffff;

          cursor: pointer;

          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            transform 0.25s ease;
        }

        .admin-header-icon-button:hover {
          background: rgba(255, 255, 255, 0.08);

          border-color: rgba(255, 255, 255, 0.20);

          transform: translateY(-1px);
        }

        .notification-icon {
          display: flex;
          align-items: center;
          justify-content: center;

          color: rgba(255, 255, 255, 0.75);

          font-size: 17px;
          line-height: 1;
        }

        /* ========================================
           LOGOUT BUTTON
           ======================================== */

        .admin-logout-button {
          height: 38px;

          padding: 0 14px;

          background: rgba(255, 255, 255, 0.035);

          border: 1px solid rgba(255, 255, 255, 0.10);
          border-radius: 10px;

          color: rgba(255, 255, 255, 0.85);

          font-family: inherit;

          font-size: 12px;
          font-weight: 500;

          cursor: pointer;

          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease,
            transform 0.25s ease;
        }

        .admin-logout-button:hover {
          background: #ffffff;

          border-color: #ffffff;

          color: #000000;

          transform: translateY(-1px);
        }

        .admin-logout-button:active {
          transform: scale(0.97);
        }

        /* ========================================
           ADMIN AVATAR
           ======================================== */

        .admin-avatar {
          width: 38px;
          height: 38px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #ffffff;

          border: 1px solid rgba(255, 255, 255, 0.20);

          border-radius: 50%;

          color: #000000;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 0.02em;

          box-shadow:
            0 8px 25px rgba(255, 255, 255, 0.08);

          user-select: none;
        }

        /* ========================================
           FOCUS ACCESSIBILITY
           ======================================== */

        .admin-menu-button:focus-visible,
        .admin-header-icon-button:focus-visible,
        .admin-logout-button:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 3px;
        }

        /* ========================================
           TABLET
           ======================================== */

        @media (max-width: 900px) {

          .admin-header {
            left: 0;
          }

          .admin-header-inner {
            padding: 0 22px;
          }

          .admin-menu-button {
            display: flex;
          }
        }

        /* ========================================
           MOBILE
           ======================================== */

        @media (max-width: 600px) {

          .admin-header {
            height: 72px;
            min-height: 72px;
          }

          .admin-header-inner {
            padding: 0 16px;
          }

          .admin-header-left {
            gap: 11px;
          }

          .admin-page-title {
            font-size: 17px;
          }

          .admin-page-subtitle {
            display: none;
          }

          .admin-header-right {
            gap: 8px;
          }

          .admin-header-icon-button,
          .admin-avatar,
          .admin-menu-button {
            width: 36px;
            height: 36px;
          }

          .admin-logout-button {
            height: 36px;
            padding: 0 11px;
          }
        }

        /* ========================================
           SMALL MOBILE
           ======================================== */

        @media (max-width: 420px) {

          .admin-page-title {
            font-size: 16px;
          }

          .admin-header-inner {
            padding: 0 12px;
          }

          .admin-header-right {
            gap: 6px;
          }

          .admin-header-icon-button {
            display: none;
          }

          .admin-logout-button {
            padding: 0 10px;
            font-size: 11px;
          }
        }

        /* ========================================
           REDUCED MOTION
           ======================================== */

        @media (prefers-reduced-motion: reduce) {

          .admin-menu-button,
          .admin-header-icon-button,
          .admin-logout-button,
          .admin-menu-button span {
            transition: none;
          }
        }
      `}</style>
    </>
  );
};

export default AdminHeader;