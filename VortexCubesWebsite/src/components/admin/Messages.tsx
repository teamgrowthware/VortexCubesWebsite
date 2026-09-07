import React, { useEffect, useState } from 'react';
import { adminApi, type AdminMessage } from '../../lib/api';

interface Subscriber {
  id: string;
  email: string;
  createdAt?: string;
}

const Messages: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'messages' | 'subscribers'>('messages');
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [error, setError] = useState('');

  const loadData = () => {
    setError('');
    adminApi
      .messages()
      .then(setMessages)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load messages'));

    // Load subscribers from API or fallback to localStorage
    if (adminApi && typeof (adminApi as any).subscribers === 'function') {
      (adminApi as any)
        .subscribers()
        .then(setSubscribers)
        .catch(() => loadLocalSubscribers());
    } else {
      loadLocalSubscribers();
    }
  };

  const loadLocalSubscribers = () => {
    try {
      const local = JSON.parse(localStorage.getItem('admin_subscribers') || '[]');
      setSubscribers(local);
    } catch {
      setSubscribers([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatTime = (value?: string) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString();
  };

  const toggleRead = async (message: AdminMessage) => {
    try {
      const updated = await adminApi.updateMessage(message.id, { unread: !message.unread });
      setMessages((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to update message');
    }
  };

  const removeMessage = async (message: AdminMessage) => {
    if (!window.confirm(`Delete message from ${message.name}?`)) return;
    try {
      await adminApi.deleteMessage(message.id);
      setMessages((prev) => prev.filter((item) => item.id !== message.id));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete message');
    }
  };

  const removeSubscriber = (sub: Subscriber) => {
    if (!window.confirm(`Remove subscriber ${sub.email}?`)) return;
    const updated = subscribers.filter((item) => item.id !== sub.id);
    setSubscribers(updated);
    localStorage.setItem('admin_subscribers', JSON.stringify(updated));
  };

  return (
    <div className="messages-page">
      <div className="messages-header flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2>{activeTab === 'messages' ? 'Messages' : 'Subscribers'}</h2>
          <p>{activeTab === 'messages' ? 'Customer inquiries and messages' : 'Newsletter subscriptions'}</p>
        </div>

        {/* Toggle Switch Tabs */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'messages' ? 'bg-blue-600 text-white shadow-md' : 'text-white/60 hover:text-white'
            }`}
            onClick={() => setActiveTab('messages')}
          >
            Messages ({messages.length})
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'subscribers' ? 'bg-blue-600 text-white shadow-md' : 'text-white/60 hover:text-white'
            }`}
            onClick={() => setActiveTab('subscribers')}
          >
            Subscribers ({subscribers.length})
          </button>
        </div>
      </div>

      {error && <p className="messages-error">{error}</p>}

      {activeTab === 'messages' ? (
        messages.length === 0 && !error ? (
          <p className="messages-empty">No messages yet.</p>
        ) : (
          <div className="messages-list">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-item ${message.unread ? 'message-unread' : ''}`}
              >
                <div className="message-avatar">
                  {message.name
                    .split(' ')
                    .map((name) => name[0])
                    .join('')}
                </div>

                <div className="message-content">
                  <div className="message-top">
                    <div>
                      <h3 className="message-name">
                        {message.name}
                        {message.unread && <span className="unread-dot" />}
                      </h3>
                      <div className="message-email">{message.email}</div>
                    </div>
                    <span className="message-time">
                      {formatTime(message.createdAt || message.time)}
                    </span>
                  </div>

                  <div className="message-subject">{message.subject}</div>
                  <p className="message-body">{message.message}</p>

                  <div className="message-actions">
                    <button
                      type="button"
                      className="action-btn read-btn"
                      onClick={() => toggleRead(message)}
                    >
                      {message.unread ? 'Mark as read' : 'Mark as unread'}
                    </button>
                    <button
                      type="button"
                      className="action-btn delete-btn"
                      onClick={() => removeMessage(message)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        subscribers.length === 0 ? (
          <p className="messages-empty">No subscribers yet.</p>
        ) : (
          <div className="messages-list">
            {subscribers.map((sub) => (
              <div key={sub.id} className="message-item items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="message-avatar bg-gradient-to-tr from-amber-500 to-orange-600">
                    {sub.email[0].toUpperCase()}
                  </div>
                  <div className="message-content">
                    <h3 className="message-name text-sm">{sub.email}</h3>
                    <div className="message-email">Newsletter Subscriber</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="message-time">{formatTime(sub.createdAt)}</span>
                  <button
                    type="button"
                    className="action-btn delete-btn"
                    onClick={() => removeSubscriber(sub)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      <style>{`
        .messages-page {
          width: 100%;
          min-width: 0;
          max-width: calc(100% - 255px);
          margin-left: 255px;
          margin-top: 82px;
          padding: 30px 30px 40px;
          color: #fff;
          min-height: calc(100vh - 82px);
          box-sizing: border-box;
        }
        .messages-header { margin-bottom: 25px; }
        .messages-header h2 { margin: 0; font-size: 25px; font-weight: 600; }
        .messages-header p { margin-top: 6px; color: rgba(255,255,255,0.40); font-size: 12px; }
        .messages-error { color: #fca5a5; font-size: 13px; }
        .messages-empty { color: rgba(255,255,255,0.4); font-size: 13px; }
        .messages-list { display: flex; flex-direction: column; gap: 10px; }
        .message-item {
          padding: 20px;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.025);
          display: flex;
          gap: 15px;
          transition: all 0.2s ease;
        }
        .message-item:hover { border-color: rgba(255,255,255,0.15); background: rgba(255,255,255,0.04); }
        .message-unread { background: rgba(59,130,246,0.055); border-color: rgba(59,130,246,0.15); }
        .message-avatar {
          width: 42px; height: 42px; min-width: 42px; border-radius: 50%;
          background: linear-gradient(135deg, #2563eb, #6366f1);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 600; color: #fff; flex-shrink: 0;
        }
        .message-content { flex: 1; min-width: 0; }
        .message-top { display: flex; justify-content: space-between; gap: 10px; }
        .message-name { margin: 0; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 7px; }
        .unread-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #3b82f6; flex-shrink: 0; }
        .message-email { margin-top: 4px; font-size: 10px; color: rgba(255,255,255,0.32); }
        .message-time { color: rgba(255,255,255,0.28); font-size: 9px; white-space: nowrap; flex-shrink: 0; }
        .message-subject { margin-top: 13px; font-size: 12px; font-weight: 600; }
        .message-body { margin: 5px 0 0; color: rgba(255,255,255,0.40); font-size: 11px; line-height: 1.5; word-wrap: break-word; }
        .message-actions { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
        .action-btn { height: 32px; padding: 0 12px; border-radius: 8px; font-size: 11px; cursor: pointer; transition: all 0.2s ease; font-family: inherit; white-space: nowrap; }
        .read-btn { border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.04); color: #fff; }
        .delete-btn { border: 1px solid rgba(239,68,68,0.2); background: rgba(239,68,68,0.08); color: #f87171; }
      `}</style>
    </div>
  );
};

export default Messages;