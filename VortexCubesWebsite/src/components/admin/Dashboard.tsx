import React, { useEffect, useState } from 'react';

import { adminApi, type AdminDashboard } from '../../lib/api';

const Dashboard: React.FC = () => {
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi
      .dashboard()
      .then(setData)
      .catch((err) =>
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load dashboard'
        )
      );
  }, []);

  const formatTime = (value?: string) => {
    if (!value) return '';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleString();
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (!data && !error) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-loading">
          <div className="dashboard-spinner" />
          <span>Loading dashboard...</span>
        </div>

        <style>{dashboardStyles}</style>
      </div>
    );
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-error">
          <div className="dashboard-error-icon">!</div>

          <h3>Unable to load dashboard</h3>

          <p>{error}</p>
        </div>

        <style>{dashboardStyles}</style>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="dashboard-page">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <header className="dashboard-header">
        <div>
          <h1>VortexCubes Overview</h1>

          <p>
            Live projects, inquiries, users, and admin activity.
          </p>
        </div>

        <div className="dashboard-status">
          <span className="status-dot" />
          <span>Live</span>
        </div>
      </header>


      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="dashboard-stats">

        {/* PROJECTS */}

        <div className="dashboard-stat-card">
          <div className="stat-top">
            <span className="stat-title">
              PROJECTS
            </span>

            <div className="stat-icon">
              ▣
            </div>
          </div>

          <div className="stat-value">
            {data.stats.projects}
          </div>

          <div className="stat-description">
            Portfolio items
          </div>
        </div>


        {/* CAREERS */}

        <div className="dashboard-stat-card">
          <div className="stat-top">
            <span className="stat-title">
              CAREERS
            </span>

            <div className="stat-icon">
              💼
            </div>
          </div>

          <div className="stat-value">
            {data.stats.careers}
          </div>

          <div className="stat-description">
            Job openings
          </div>
        </div>


        {/* MESSAGES */}

        <div className="dashboard-stat-card">
          <div className="stat-top">
            <span className="stat-title">
              MESSAGES
            </span>

            <div className="stat-icon">
              ✉
            </div>
          </div>

          <div className="stat-value">
            {data.stats.messages}
          </div>

          <div className="stat-description">
            {data.stats.unreadMessages} unread
          </div>
        </div>

      </div>


      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <div className="dashboard-content">

        {/* ===================================================
            LEFT COLUMN
        =================================================== */}

        <div className="dashboard-left">


          {/* =================================================
              PROJECTS
          ================================================= */}

          <section className="dashboard-card">

            <div className="card-header">

              <div>
                <h2>
                  Uploaded Projects
                </h2>

                <p>
                  Latest portfolio projects
                </p>
              </div>

              <div className="card-count">
                {data.recentProjects.length}
              </div>

            </div>


            {data.recentProjects.length === 0 ? (

              <div className="empty-state">
                <div className="empty-icon">
                  ▣
                </div>

                <p>
                  No projects yet
                </p>
              </div>

            ) : (

              <div className="project-list">

                {data.recentProjects.map((project) => (

                  <div
                    key={project.id}
                    className="project-row"
                  >

                    <div className="project-symbol">
                      ▣
                    </div>

                    <div className="project-info">

                      <div className="project-name">
                        {project.name}
                      </div>

                      <div className="project-meta">
                        {project.client}
                      </div>

                    </div>

                    <div className="project-status">
                      <span />
                      {project.status}
                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>


          {/* =================================================
              CONTACT MESSAGES
          ================================================= */}

          <section className="dashboard-card">

            <div className="card-header">

              <div>
                <h2>
                  Contact Messages
                </h2>

                <p>
                  Recent inquiries from users
                </p>
              </div>

              {data.stats.unreadMessages > 0 && (
                <div className="unread-count">
                  {data.stats.unreadMessages} unread
                </div>
              )}

            </div>


            {data.recentMessages.length === 0 ? (

              <div className="empty-state">
                <div className="empty-icon">
                  ✉
                </div>

                <p>
                  No messages yet
                </p>
              </div>

            ) : (

              <div className="message-list">

                {data.recentMessages.map((msg) => (

                  <div
                    key={msg.id}
                    className="message-row"
                  >

                    <div className="message-avatar">
                      {msg.name
                        ?.charAt(0)
                        ?.toUpperCase() || 'U'}
                    </div>

                    <div className="message-content">

                      <div className="message-top">

                        <span className="message-name">
                          {msg.name}
                        </span>

                        <span className="message-time">
                          {formatTime(
                            msg.createdAt || msg.time
                          )}
                        </span>

                      </div>

                      <div className="message-email">
                        {msg.email}
                      </div>

                      <div className="message-subject">
                        {msg.subject}
                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

        </div>


        {/* ===================================================
            RECENT ACTIVITY
        =================================================== */}

        <section className="dashboard-card activity-card">

          <div className="card-header">

            <div>
              <h2>
                Recent Activity
              </h2>

              <p>
                Latest admin and user activity
              </p>
            </div>

            <div className="activity-icon">
              ◷
            </div>

          </div>


          {data.activities.length === 0 ? (

            <div className="empty-state">
              <div className="empty-icon">
                ◷
              </div>

              <p>
                No activity yet
              </p>
            </div>

          ) : (

            <div className="activity-list">

              {data.activities.map((activity, index) => (

                <div
                  key={`${activity.user}-${index}`}
                  className="activity-item"
                >

                  <div className="activity-line" />

                  <div className="activity-avatar">
                    {activity.avatar}
                  </div>

                  <div className="activity-content">

                    <div className="activity-text">
                      <strong>
                        {activity.user}
                      </strong>

                      <span>
                        {activity.action}
                      </span>
                    </div>

                    <div className="activity-time">
                      {formatTime(activity.time)}
                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>


      <style>{dashboardStyles}</style>

    </div>
  );
};


/* =============================================================
   DASHBOARD CSS
============================================================= */

const dashboardStyles = `
  /* =========================================================
     PAGE CONTAINER
  ========================================================= */

  .dashboard-page {
    width: 100%;
    min-width: 0;
    max-width: calc(100% - 255px); /* Subtract sidebar width */
    margin-left: 255px; /* Match sidebar width */
    margin-top: 82px; /* Match header height */
    padding: 30px 30px 40px;
    color: #ffffff;
    box-sizing: border-box;
    min-height: calc(100vh - 82px);
  }

  .dashboard-page *,
  .dashboard-page *::before,
  .dashboard-page *::after {
    box-sizing: border-box;
  }

  /* =========================================================
     HEADER
  ========================================================= */

  .dashboard-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 26px;
  }

  .dashboard-header h1 {
    margin: 0 !important;
    padding: 0 !important;
    color: #ffffff !important;
    font-size: 26px !important;
    line-height: 1.2 !important;
    font-weight: 700 !important;
    letter-spacing: -0.6px;
  }

  .dashboard-header p {
    margin: 7px 0 0 !important;
    padding: 0 !important;
    color: rgba(255,255,255,0.40) !important;
    font-size: 12px !important;
    line-height: 1.5 !important;
  }

  .dashboard-status {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 11px;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 999px;
    background: rgba(255,255,255,0.025);
    color: rgba(255,255,255,0.48);
    font-size: 10px;
    white-space: nowrap;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 0 10px rgba(255,255,255,0.7);
  }


  /* =========================================================
     STATISTICS
  ========================================================= */

  .dashboard-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin-bottom: 20px;
  }

  .dashboard-stat-card {
    position: relative;
    min-width: 0;
    padding: 18px;
    overflow: hidden;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 15px;

    background:
      linear-gradient(
        145deg,
        rgba(255,255,255,0.065),
        rgba(255,255,255,0.018)
      );

    box-shadow:
      0 12px 35px rgba(0,0,0,0.22),
      inset 0 1px 0 rgba(255,255,255,0.025);

    transition:
      transform 0.2s ease,
      border-color 0.2s ease,
      background 0.2s ease;
  }

  .dashboard-stat-card:hover {
    transform: translateY(-2px);
    border-color: rgba(255,255,255,0.15);
    background:
      linear-gradient(
        145deg,
        rgba(255,255,255,0.085),
        rgba(255,255,255,0.025)
      );
  }

  .stat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .stat-title {
    color: rgba(255,255,255,0.40);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .stat-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 34px;
    height: 34px;

    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px;

    background: rgba(255,255,255,0.055);

    color: rgba(255,255,255,0.78);
    font-size: 14px;
  }

  .stat-value {
    margin-top: 14px;
    color: #ffffff;
    font-size: 28px;
    line-height: 1;
    font-weight: 700;
    letter-spacing: -0.8px;
  }

  .stat-description {
    margin-top: 9px;
    color: rgba(255,255,255,0.38);
    font-size: 10px;
    line-height: 1.4;
  }


  /* =========================================================
     MAIN GRID
  ========================================================= */

  .dashboard-content {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(300px, 0.9fr);
    gap: 20px;
    align-items: start;
  }

  .dashboard-left {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 20px;
  }


  /* =========================================================
     GENERAL CARD
  ========================================================= */

  .dashboard-card {
    min-width: 0;
    padding: 20px;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;

    background:
      linear-gradient(
        145deg,
        rgba(255,255,255,0.055),
        rgba(255,255,255,0.015)
      );

    box-shadow:
      0 15px 45px rgba(0,0,0,0.20),
      inset 0 1px 0 rgba(255,255,255,0.02);
  }

  .card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 18px;
  }

  .card-header h2 {
    margin: 0 !important;
    padding: 0 !important;

    color: #ffffff !important;

    font-size: 15px !important;
    line-height: 1.3 !important;
    font-weight: 600 !important;
    letter-spacing: -0.1px;
  }

  .card-header p {
    margin: 5px 0 0 !important;
    padding: 0 !important;

    color: rgba(255,255,255,0.30) !important;

    font-size: 10px !important;
    line-height: 1.4 !important;
  }

  .card-count {
    display: flex;
    align-items: center;
    justify-content: center;

    min-width: 26px;
    height: 24px;
    padding: 0 8px;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 7px;

    background: rgba(255,255,255,0.04);

    color: rgba(255,255,255,0.55);
    font-size: 9px;
    font-weight: 600;
  }

  .unread-count {
    padding: 5px 8px;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 999px;

    background: rgba(255,255,255,0.04);

    color: rgba(255,255,255,0.58);
    font-size: 9px;
    font-weight: 600;
    white-space: nowrap;
  }


  /* =========================================================
     PROJECTS
  ========================================================= */

  .project-list {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .project-row {
    display: flex;
    align-items: center;
    min-width: 0;
    gap: 11px;

    padding: 11px 12px;

    border: 1px solid transparent;
    border-radius: 10px;

    background: rgba(255,255,255,0.025);

    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }

  .project-row:hover {
    border-color: rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.055);
  }

  .project-symbol {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 30px;
    height: 30px;
    flex-shrink: 0;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;

    background: rgba(255,255,255,0.04);

    color: rgba(255,255,255,0.60);
    font-size: 12px;
  }

  .project-info {
    min-width: 0;
    flex: 1;
  }

  .project-name {
    overflow: hidden;

    color: rgba(255,255,255,0.90);

    font-size: 12px;
    line-height: 1.4;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .project-meta {
    margin-top: 3px;

    overflow: hidden;

    color: rgba(255,255,255,0.32);

    font-size: 10px;
    line-height: 1.4;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .project-status {
    display: flex;
    align-items: center;
    gap: 6px;

    flex-shrink: 0;

    color: rgba(255,255,255,0.42);

    font-size: 9px;
    white-space: nowrap;
  }

  .project-status span {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: rgba(255,255,255,0.65);
  }


  /* =========================================================
     MESSAGES
  ========================================================= */

  .message-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .message-row {
    display: flex;
    min-width: 0;
    gap: 11px;

    padding: 11px;

    border: 1px solid transparent;
    border-radius: 10px;

    background: rgba(255,255,255,0.025);

    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }

  .message-row:hover {
    border-color: rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.05);
  }

  .message-avatar {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 31px;
    height: 31px;
    flex-shrink: 0;

    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 50%;

    background: #ffffff;

    color: #000000;

    font-size: 9px;
    font-weight: 700;
  }

  .message-content {
    min-width: 0;
    flex: 1;
  }

  .message-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .message-name {
    overflow: hidden;

    color: rgba(255,255,255,0.88);

    font-size: 11px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .message-time {
    flex-shrink: 0;

    color: rgba(255,255,255,0.25);

    font-size: 8px;
    white-space: nowrap;
  }

  .message-email {
    margin-top: 3px;

    overflow: hidden;

    color: rgba(255,255,255,0.35);

    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .message-subject {
    margin-top: 5px;

    overflow: hidden;

    color: rgba(255,255,255,0.55);

    font-size: 10px;
    line-height: 1.4;

    text-overflow: ellipsis;
    white-space: nowrap;
  }


  /* =========================================================
     ACTIVITY
  ========================================================= */

  .activity-card {
    min-height: 100%;
  }

  .activity-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 28px;
    height: 28px;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;

    background: rgba(255,255,255,0.04);

    color: rgba(255,255,255,0.55);
    font-size: 12px;
  }

  .activity-list {
    position: relative;

    display: flex;
    flex-direction: column;
  }

  .activity-item {
    position: relative;

    display: flex;
    gap: 11px;

    min-height: 61px;
  }

  .activity-line {
    position: absolute;

    top: 31px;
    bottom: 0;
    left: 15px;

    width: 1px;

    background: rgba(255,255,255,0.08);
  }

  .activity-item:last-child .activity-line {
    display: none;
  }

  .activity-avatar {
    position: relative;
    z-index: 2;

    display: flex;
    align-items: center;
    justify-content: center;

    width: 31px;
    height: 31px;
    flex-shrink: 0;

    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 50%;

    background: #080808;

    color: rgba(255,255,255,0.75);

    font-size: 9px;
    font-weight: 600;
  }

  .activity-content {
    min-width: 0;
    padding-top: 2px;
  }

  .activity-text {
    font-size: 10px;
    line-height: 1.5;
  }

  .activity-text strong {
    color: rgba(255,255,255,0.90);
    font-weight: 600;
  }

  .activity-text span {
    margin-left: 4px;
    color: rgba(255,255,255,0.43);
  }

  .activity-time {
    margin-top: 3px;

    color: rgba(255,255,255,0.25);

    font-size: 8px;
  }


  /* =========================================================
     EMPTY STATE
  ========================================================= */

  .empty-state {
    display: flex;
    min-height: 110px;

    flex-direction: column;
    align-items: center;
    justify-content: center;

    border: 1px dashed rgba(255,255,255,0.08);
    border-radius: 11px;

    background: rgba(255,255,255,0.015);
  }

  .empty-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 30px;
    height: 30px;
    margin-bottom: 7px;

    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 9px;

    color: rgba(255,255,255,0.35);
    font-size: 12px;
  }

  .empty-state p {
    margin: 0 !important;
    color: rgba(255,255,255,0.28) !important;
    font-size: 10px !important;
  }


  /* =========================================================
     LOADING
  ========================================================= */

  .dashboard-loading {
    display: flex;
    min-height: 300px;

    align-items: center;
    justify-content: center;
    gap: 10px;

    color: rgba(255,255,255,0.40);

    font-size: 11px;
  }

  .dashboard-spinner {
    width: 16px;
    height: 16px;

    border: 2px solid rgba(255,255,255,0.15);
    border-top-color: #ffffff;

    border-radius: 50%;

    animation: dashboard-spin 0.8s linear infinite;
  }

  @keyframes dashboard-spin {
    to {
      transform: rotate(360deg);
    }
  }


  /* =========================================================
     ERROR
  ========================================================= */

  .dashboard-error {
    display: flex;
    min-height: 300px;

    flex-direction: column;
    align-items: center;
    justify-content: center;

    text-align: center;
  }

  .dashboard-error-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 42px;
    height: 42px;
    margin-bottom: 12px;

    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 50%;

    background: rgba(255,255,255,0.04);

    color: #ffffff;

    font-size: 15px;
    font-weight: 700;
  }

  .dashboard-error h3 {
    margin: 0 !important;

    color: #ffffff !important;

    font-size: 14px !important;
    font-weight: 600 !important;
  }

  .dashboard-error p {
    max-width: 400px;

    margin: 6px 0 0 !important;

    color: rgba(255,255,255,0.38) !important;

    font-size: 10px !important;
    line-height: 1.5 !important;
  }


  /* =========================================================
     TABLET
  ========================================================= */

  @media (max-width: 1100px) {

    .dashboard-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .dashboard-content {
      grid-template-columns: 1fr;
    }

    .activity-card {
      min-height: auto;
    }

  }


  /* =========================================================
     MOBILE & TABLET
  ========================================================= */

  @media (max-width: 900px) {
    .dashboard-page {
      max-width: 100%;
      margin-left: 0;
      margin-top: 82px;
      padding: 20px 22px 30px;
    }
  }


  /* =========================================================
     MOBILE
  ========================================================= */

  @media (max-width: 640px) {

    .dashboard-header {
      align-items: flex-start;
      flex-direction: column;
      margin-bottom: 20px;
    }

    .dashboard-header h1 {
      font-size: 22px !important;
    }

    .dashboard-header p {
      font-size: 11px !important;
    }

    .dashboard-status {
      align-self: flex-start;
    }

    .dashboard-stats {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .dashboard-stat-card {
      padding: 15px;
    }

    .stat-value {
      font-size: 25px;
    }

    .dashboard-content {
      gap: 14px;
    }

    .dashboard-left {
      gap: 14px;
    }

    .dashboard-card {
      padding: 15px;
      border-radius: 13px;
    }

    .project-row {
      padding: 10px;
    }

    .project-status {
      display: none;
    }

    .message-top {
      flex-direction: column;
      gap: 3px;
    }

    .message-time {
      font-size: 8px;
    }

  }

  /* =========================================================
     SMALL MOBILE
  ========================================================= */

  @media (max-width: 420px) {
    .dashboard-page {
      padding: 15px 12px 20px;
      margin-top: 72px;
    }
  }
`;

export default Dashboard;