import React from 'react';

import type { AdminPage } from './AdminPanel';

import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  activePage: AdminPage;
  setActivePage: (page: AdminPage) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  setActivePage,
  sidebarOpen,
  setSidebarOpen,
}) => {
  const { user, logout } = useAuth();

  const initials = (user?.name || 'AD')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const menuItems: {
    id: AdminPage;
    label: string;
  }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
    },
    {
      id: 'projects',
      label: 'Projects',
    },
    {
      id: 'careers',
      label: 'Careers',
    },
    {
      id: 'bench-resources',
      label: 'Bench Resources',
    },
    {
      id: 'services',
      label: 'Services',
    },
    {
      id: 'messages',
      label: 'Messages & Subscribers',
    },
    {
      id: 'settings',
      label: 'Settings',
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={
          sidebarOpen
            ? 'admin-sidebar admin-sidebar-open'
            : 'admin-sidebar'
        }
      >
        {/* ========================================
            LOGO
        ======================================== */}

        <div className="admin-sidebar-logo">
          <div className="admin-logo-mark">
            A
          </div>

          <div className="admin-logo-content">
            <div className="admin-logo-title">
              Admin Panel
            </div>

            <div className="admin-logo-subtitle">
              MANAGEMENT SYSTEM
            </div>
          </div>

          {/* Mobile Close */}
          <button
            type="button"
            className="admin-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>

        {/* ========================================
            NAVIGATION
        ======================================== */}

        <nav className="admin-sidebar-nav">
          {menuItems.map((item) => {
            const active = activePage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${
                  active ? 'admin-nav-item-active' : ''
                }`}
                onClick={() => {
                  setActivePage(item.id);
                  setSidebarOpen(false);
                }}
              >
                <span className="admin-nav-text">
                  {item.label}
                </span>

                {active && (
                  <span className="admin-active-indicator" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ========================================
            BOTTOM PROFILE
        ======================================== */}

        <div className="admin-sidebar-bottom">
          <div className="admin-profile-card">
            <div className="admin-profile-avatar">
              {initials}
            </div>

            <div className="admin-profile-info">
              <div className="admin-profile-name">
                {user?.name || 'Administrator'}
              </div>

              <div className="admin-profile-email">
                {user?.email || 'Super Admin'}
              </div>
            </div>

            <span className="admin-online-dot" />
          </div>

          <button
            type="button"
            className="admin-sidebar-logout"
            onClick={logout}
          >
            <span>
              Log out
            </span>
          </button>
        </div>
      </aside>

      <style>{`
        /* ========================================
           SIDEBAR
        ======================================== */

        .admin-sidebar {
          width: 255px;
          min-width: 255px;
          height: 100vh;

          position: fixed;
          top: 0;
          left: 0;

          display: flex;
          flex-direction: column;

          background:
            linear-gradient(
              180deg,
              #090909 0%,
              #050505 100%
            );

          border-right: 1px solid rgba(255, 255, 255, 0.08);

          color: #ffffff;

          box-sizing: border-box;

          z-index: 50;

          overflow: hidden;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* ========================================
           SIDEBAR OVERLAY
        ======================================== */

        .admin-sidebar-overlay {
          position: fixed;
          inset: 0;

          background: rgba(0, 0, 0, 0.70);

          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);

          z-index: 40;

          animation: adminOverlayFade 0.25s ease;
        }

        @keyframes adminOverlayFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        /* ========================================
           LOGO SECTION
        ======================================== */

        .admin-sidebar-logo {
          height: 82px;
          min-height: 82px;

          padding: 0 20px;

          display: flex;
          align-items: center;

          border-bottom: 1px solid rgba(255, 255, 255, 0.07);

          box-sizing: border-box;

          flex-shrink: 0;
        }

        .admin-logo-mark {
          width: 40px;
          height: 40px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #ffffff;

          border: 1px solid rgba(255, 255, 255, 0.25);

          border-radius: 11px;

          color: #000000;

          font-size: 17px;
          font-weight: 800;

          box-shadow:
            0 8px 25px rgba(255, 255, 255, 0.08);
        }

        .admin-logo-content {
          margin-left: 12px;

          min-width: 0;
        }

        .admin-logo-title {
          color: #ffffff;

          font-size: 15px;
          font-weight: 700;

          line-height: 1.2;

          white-space: nowrap;
        }

        .admin-logo-subtitle {
          margin-top: 4px;

          color: rgba(255, 255, 255, 0.35);

          font-size: 8px;
          font-weight: 500;

          letter-spacing: 0.12em;

          white-space: nowrap;
        }

        /* ========================================
           MOBILE CLOSE
        ======================================== */

        .admin-mobile-close {
          display: none;

          margin-left: auto;

          width: 34px;
          height: 34px;

          align-items: center;
          justify-content: center;

          padding: 0;

          background: transparent;

          border: 1px solid transparent;
          border-radius: 8px;

          color: rgba(255, 255, 255, 0.65);

          font-size: 24px;
          font-weight: 300;

          cursor: pointer;

          transition:
            background 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease;
        }

        .admin-mobile-close:hover {
          background: rgba(255, 255, 255, 0.08);

          border-color: rgba(255, 255, 255, 0.12);

          color: #ffffff;
        }

        /* ========================================
           NAVIGATION
        ======================================== */

        .admin-sidebar-nav {
          flex: 1;

          padding: 25px 13px;

          overflow-y: auto;

          scrollbar-width: thin;

          scrollbar-color:
            rgba(255, 255, 255, 0.15)
            transparent;

          /* Hide scrollbar by default but keep functionality */
          &::-webkit-scrollbar {
            width: 4px;
          }

          &::-webkit-scrollbar-track {
            background: transparent;
          }

          &::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.15);
            border-radius: 10px;
          }

          &::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.25);
          }
        }

        /* Firefox scrollbar styling */
        .admin-sidebar-nav {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.15) transparent;
        }

        /* ========================================
           NAV ITEM
        ======================================== */

        .admin-nav-item {
          position: relative;

          width: 100%;
          height: 46px;

          display: flex;
          align-items: center;

          gap: 13px;

          padding: 0 13px;
          margin-bottom: 5px;

          background: transparent;

          border: 1px solid transparent;
          border-radius: 10px;

          color: rgba(255, 255, 255, 0.48);

          font-family: inherit;

          font-size: 13px;
          font-weight: 400;

          text-align: left;

          cursor: pointer;

          box-sizing: border-box;

          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
        }

        .admin-nav-item:hover {
          background: rgba(255, 255, 255, 0.055);

          border-color: rgba(255, 255, 255, 0.07);

          color: rgba(255, 255, 255, 0.90);

          transform: translateX(2px);
        }

        /* ========================================
           ACTIVE NAV ITEM
        ======================================== */

        .admin-nav-item-active {
          background: rgba(255, 255, 255, 0.09);

          border-color: rgba(255, 255, 255, 0.12);

          color: #ffffff;

          box-shadow:
            inset 0 0 20px rgba(255, 255, 255, 0.025);
        }

        .admin-nav-item-active:hover {
          background: rgba(255, 255, 255, 0.11);

          transform: none;
        }

        /* ========================================
           NAV TEXT
        ======================================== */

        .admin-nav-text {
          flex: 1;

          overflow: hidden;

          white-space: nowrap;

          text-overflow: ellipsis;
        }

        /* ========================================
           ACTIVE INDICATOR
        ======================================== */

        .admin-active-indicator {
          position: absolute;

          right: 0;

          width: 3px;
          height: 22px;

          background: #ffffff;

          border-radius: 3px 0 0 3px;

          box-shadow:
            0 0 12px rgba(255, 255, 255, 0.35);
        }

        /* ========================================
           MESSAGE BADGE
        ======================================== */

        .admin-message-badge {
          min-width: 20px;
          height: 20px;

          padding: 0 5px;

          display: flex;
          align-items: center;
          justify-content: center;

          background: rgba(255, 255, 255, 0.10);

          border: 1px solid rgba(255, 255, 255, 0.10);

          border-radius: 999px;

          color: rgba(255, 255, 255, 0.75);

          font-size: 9px;
          font-weight: 600;

          box-sizing: border-box;
        }

        .admin-nav-item-active .admin-message-badge {
          background: #ffffff;

          color: #000000;

          border-color: #ffffff;
        }

        /* ========================================
           BOTTOM SECTION
        ======================================== */

        .admin-sidebar-bottom {
          padding: 17px;

          border-top: 1px solid rgba(255, 255, 255, 0.07);

          background: rgba(0, 0, 0, 0.20);

          flex-shrink: 0;
        }

        /* ========================================
           PROFILE CARD
        ======================================== */

        .admin-profile-card {
          position: relative;

          min-width: 0;

          padding: 11px;

          display: flex;
          align-items: center;

          gap: 10px;

          background: rgba(255, 255, 255, 0.035);

          border: 1px solid rgba(255, 255, 255, 0.07);

          border-radius: 11px;

          box-sizing: border-box;
        }

        .admin-profile-avatar {
          width: 34px;
          height: 34px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #ffffff;

          border-radius: 50%;

          color: #000000;

          font-size: 10px;
          font-weight: 700;

          box-shadow:
            0 5px 15px rgba(255, 255, 255, 0.08);
        }

        .admin-profile-info {
          min-width: 0;

          flex: 1;
        }

        .admin-profile-name {
          overflow: hidden;

          color: rgba(255, 255, 255, 0.90);

          font-size: 11px;
          font-weight: 600;

          white-space: nowrap;

          text-overflow: ellipsis;
        }

        .admin-profile-email {
          margin-top: 3px;

          overflow: hidden;

          color: rgba(255, 255, 255, 0.35);

          font-size: 9px;
          font-weight: 400;

          white-space: nowrap;

          text-overflow: ellipsis;
        }

        /* ========================================
           ONLINE DOT
        ======================================== */

        .admin-online-dot {
          width: 7px;
          height: 7px;

          flex-shrink: 0;

          background: #ffffff;

          border: 2px solid #090909;

          border-radius: 50%;

          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.25);
        }

        /* ========================================
           SIDEBAR LOGOUT
        ======================================== */

        .admin-sidebar-logout {
          width: 100%;
          height: 38px;

          margin-top: 9px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 8px;

          background: rgba(255, 255, 255, 0.035);

          border: 1px solid rgba(255, 255, 255, 0.07);

          border-radius: 9px;

          color: rgba(255, 255, 255, 0.55);

          font-family: inherit;

          font-size: 11px;
          font-weight: 500;

          cursor: pointer;

          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
        }

        .admin-sidebar-logout:hover {
          background: #ffffff;

          border-color: #ffffff;

          color: #000000;

          transform: translateY(-1px);
        }

        .admin-sidebar-logout:active {
          transform: scale(0.98);
        }

        /* ========================================
           FOCUS
        ======================================== */

        .admin-nav-item:focus-visible,
        .admin-sidebar-logout:focus-visible,
        .admin-mobile-close:focus-visible {
          outline: 2px solid #ffffff;

          outline-offset: 2px;
        }

        /* ========================================
           DESKTOP - Add padding to main content
        ======================================== */

        /* ========================================
           TABLET / MOBILE SIDEBAR
        ======================================== */

        @media (max-width: 900px) {
          .admin-sidebar {
            position: fixed;

            top: 0;
            left: 0;
            bottom: 0;

            height: 100vh;

            transform: translateX(-100%);

            box-shadow: none;
          }

          .admin-sidebar-open {
            transform: translateX(0);

            box-shadow:
              15px 0 50px rgba(0, 0, 0, 0.50);
          }

          .admin-mobile-close {
            display: flex;
          }
        }

        /* ========================================
           MOBILE
        ======================================== */

        @media (max-width: 600px) {
          .admin-sidebar {
            width: min(85vw, 290px);

            min-width: 0;
          }

          .admin-sidebar-logo {
            height: 72px;
            min-height: 72px;

            padding: 0 16px;
          }

          .admin-sidebar-nav {
            padding: 20px 11px;
          }

          .admin-sidebar-bottom {
            padding: 14px;
          }

          .admin-nav-item {
            height: 45px;
          }
        }

        /* ========================================
           SMALL MOBILE
        ======================================== */

        @media (max-width: 420px) {
          .admin-sidebar {
            width: 88vw;
          }

          .admin-logo-title {
            font-size: 14px;
          }

          .admin-logo-subtitle {
            font-size: 7px;
          }
        }

        /* ========================================
           REDUCED MOTION
        ======================================== */

        @media (prefers-reduced-motion: reduce) {
          .admin-sidebar,
          .admin-nav-item,
          .admin-nav-icon,
          .admin-sidebar-logout,
          .admin-mobile-close {
            transition: none;
          }

          .admin-sidebar-overlay {
            animation: none;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;