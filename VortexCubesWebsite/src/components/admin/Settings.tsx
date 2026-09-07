import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const Settings: React.FC = () => {
  const { user, saveProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [notifications, setNotifications] = useState(user?.notifications !== false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [contactEmail, setContactEmail] = useState('info@vortexcubes.com');
  const [contactPhone, setContactPhone] = useState('+91 7049820057');
  const [address, setAddress] = useState('206, Shagun Arcade, Vijay nagar, Indore - (M.P.) 452010');
  const [facebookUrl, setFacebookUrl] = useState('https://www.facebook.com/');
  const [twitterUrl, setTwitterUrl] = useState('https://twitter.com/');
  const [instagramUrl, setInstagramUrl] = useState('https://instagram.com/');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/');
  const [companyLogoUrl, setCompanyLogoUrl] = useState('/Neonspark_files/company-logo.png');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    setEmail(user.email);
    setNotifications(user.notifications !== false);

    const savedGlobalSettings = localStorage.getItem('vortexGlobalSettings');
    if (savedGlobalSettings) {
      try {
        const parsed = JSON.parse(savedGlobalSettings);
        if (parsed.contactEmail) setContactEmail(parsed.contactEmail);
        if (parsed.contactPhone) setContactPhone(parsed.contactPhone);
        if (parsed.address) setAddress(parsed.address);
        if (parsed.facebookUrl) setFacebookUrl(parsed.facebookUrl);
        if (parsed.twitterUrl) setTwitterUrl(parsed.twitterUrl);
        if (parsed.instagramUrl) setInstagramUrl(parsed.instagramUrl);
        if (parsed.linkedinUrl) setLinkedinUrl(parsed.linkedinUrl);
        if (parsed.companyLogoUrl) setCompanyLogoUrl(parsed.companyLogoUrl);
      } catch (e) {
        console.error('Failed to parse global settings', e);
      }
    }
  }, [user]);

  // Handle local file selection from computer drive
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError('Logo file size should be less than 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setCompanyLogoUrl(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setSaving(true);

    try {
      await saveProfile({
        name,
        email,
        notifications,
        ...(newPassword ? { currentPassword, newPassword } : {}),
      });

      const globalSettings = {
        contactEmail,
        contactPhone,
        address,
        facebookUrl,
        twitterUrl,
        instagramUrl,
        linkedinUrl,
        companyLogoUrl,
      };
      
      localStorage.setItem('vortexGlobalSettings', JSON.stringify(globalSettings));
      
      // Dispatch custom window event so Header and Footer update instantly
      window.dispatchEvent(new Event('vortexSettingsUpdated'));

      setCurrentPassword('');
      setNewPassword('');
      setMessage('Settings & branding saved successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="settings-page">
      {message && <div className="settings-message success">{message}</div>}
      {error && <div className="settings-message error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="settings-grid">
          {/* ACCOUNT Card */}
          <div className="settings-card">
            <div className="settings-card-title">
              <span>👤</span> ACCOUNT
            </div>
            
            <div className="settings-field">
              <label>Name</label>
              <input 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Administrator"
                className="settings-input"
              />
            </div>

            <div className="settings-field">
              <label>Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="admin@vortexcubes.com"
                className="settings-input"
              />
            </div>

            <div className="settings-field">
              <label>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Optional"
                className="settings-input"
              />
            </div>

            <div className="settings-field-last">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Leave blank to keep"
                className="settings-input"
              />
            </div>
          </div>

          {/* BRANDING Card */}
          <div className="settings-card">
            <div className="settings-card-title">
              <span>🏷️</span> BRANDING & LOGO
            </div>
            
            <div className="settings-field">
              <label>Upload Logo from Computer / Drive</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="settings-file-input"
              />
            </div>

            <div className="settings-field">
              <label>Or Logo URL (Google Drive / Direct Link)</label>
              <input
                type="text"
                value={companyLogoUrl}
                onChange={(e) => setCompanyLogoUrl(e.target.value)}
                placeholder="https://... or /Neonspark_files/company-logo.png"
                className="settings-input"
              />
            </div>

            <div className="settings-preview">
              <span>Preview:</span>
              <img 
                src={companyLogoUrl} 
                alt="Logo Preview" 
                className="settings-logo-preview"
                onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
              />
            </div>
          </div>

          {/* CONTACT Card */}
          <div className="settings-card">
            <div className="settings-card-title">
              <span>📞</span> CONTACT INFO
            </div>
            
            <div className="settings-field">
              <label>Email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="info@vortexcubes.com"
                className="settings-input"
              />
            </div>

            <div className="settings-field">
              <label>Phone</label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+91 7049820057"
                className="settings-input"
              />
            </div>

            <div className="settings-field-last">
              <label>Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Address..."
                className="settings-input"
              />
            </div>
          </div>

          {/* SOCIAL Card */}
          <div className="settings-card">
            <div className="settings-card-title">
              <span>🌐</span> SOCIAL LINKS
            </div>
            
            <div className="settings-field">
              <label>Facebook</label>
              <input
                type="url"
                value={facebookUrl}
                onChange={(e) => setFacebookUrl(e.target.value)}
                placeholder="https://facebook.com/..."
                className="settings-input"
              />
            </div>

            <div className="settings-field">
              <label>Twitter / X</label>
              <input
                type="url"
                value={twitterUrl}
                onChange={(e) => setTwitterUrl(e.target.value)}
                placeholder="https://twitter.com/..."
                className="settings-input"
              />
            </div>

            <div className="settings-field">
              <label>Instagram</label>
              <input
                type="url"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="https://instagram.com/..."
                className="settings-input"
              />
            </div>

            <div className="settings-field-last">
              <label>LinkedIn</label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/..."
                className="settings-input"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="settings-submit-btn"
        >
          {saving ? 'Saving Changes...' : '💾 Save Changes'}
        </button>
      </form>

      <style>{`
        .settings-page {
          width: 100%;
          min-width: 0;
          max-width: calc(100% - 255px);
          margin-left: 255px;
          margin-top: 82px;
          padding: 24px 30px 40px;
          color: #fff;
          min-height: calc(100vh - 82px);
          box-sizing: border-box;
        }

        .settings-message {
          padding: 14px 18px;
          border-radius: 10px;
          font-size: 14px;
          margin-bottom: 20px;
          font-weight: 500;
        }

        .settings-message.success {
          background: rgba(52, 211, 153, 0.1);
          border: 1px solid rgba(52, 211, 153, 0.2);
          color: #86efac;
        }

        .settings-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #fca5a5;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }

        .settings-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 24px 26px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.15);
          transition: all 0.2s ease;
        }

        .settings-card:hover {
          border-color: rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.065);
        }

        .settings-card-title {
          font-size: 13px;
          font-weight: 700;
          color: rgba(255,255,255,0.7);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin: 0 0 18px 0;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .settings-card-title span {
          font-size: 16px;
        }

        .settings-field {
          margin-bottom: 16px;
        }

        .settings-field-last {
          margin-bottom: 0;
        }

        .settings-field label,
        .settings-field-last label {
          display: block;
          font-size: 11px;
          font-weight: 600;
          color: rgba(255,255,255,0.45);
          margin-bottom: 6px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .settings-input {
          width: 100%;
          height: 42px;
          box-sizing: border-box;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          color: #ffffff;
          padding: 0 14px;
          outline: none;
          font-size: 14px;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .settings-input:focus {
          border-color: rgba(37, 99, 235, 0.5);
          background: rgba(255,255,255,0.07);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.08);
        }

        .settings-input::placeholder {
          color: rgba(255,255,255,0.25);
        }

        .settings-file-input {
          width: 100%;
          height: 42px;
          box-sizing: border-box;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.55);
          padding: 8px 14px;
          outline: none;
          font-size: 12px;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s ease;
          line-height: 24px;
        }

        .settings-file-input:focus {
          border-color: rgba(37, 99, 235, 0.5);
          background: rgba(255,255,255,0.07);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.08);
        }

        .settings-file-input::file-selector-button {
          padding: 4px 12px;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.06);
          color: #fff;
          font-size: 11px;
          cursor: pointer;
          margin-right: 10px;
          transition: all 0.2s ease;
        }

        .settings-file-input::file-selector-button:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.2);
        }

        .settings-preview {
          margin-top: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          background: rgba(255,255,255,0.03);
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .settings-preview span {
          font-size: 11px;
          color: rgba(255,255,255,0.4);
        }

        .settings-logo-preview {
          height: 28px;
          object-fit: contain;
          max-width: 120px;
        }

        .settings-submit-btn {
          height: 44px;
          padding: 0 32px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #2563eb, #6366f1);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
          letter-spacing: 0.3px;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .settings-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(37, 99, 235, 0.4);
        }

        .settings-submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        @media (max-width: 1100px) {
          .settings-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 900px) {
          .settings-page {
            max-width: 100%;
            margin-left: 0;
            margin-top: 82px;
            padding: 20px 22px 30px;
          }

          .settings-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .settings-card {
            padding: 20px;
          }
        }

        @media (max-width: 650px) {
          .settings-page {
            padding: 15px 12px 20px;
            margin-top: 72px;
          }

          .settings-grid {
            gap: 12px;
          }

          .settings-card {
            padding: 16px;
          }

          .settings-card-title {
            font-size: 11px;
            margin-bottom: 14px;
            padding-bottom: 10px;
          }

          .settings-input,
          .settings-file-input {
            height: 38px;
            font-size: 13px;
          }

          .settings-submit-btn {
            width: 100%;
            justify-content: center;
            display: flex;
            align-items: center;
          }

          .settings-preview {
            flex-wrap: wrap;
          }
        }

        @media (max-width: 420px) {
          .settings-page {
            padding: 12px 10px 16px;
          }

          .settings-card {
            padding: 14px;
          }

          .settings-card-title {
            font-size: 10px;
          }

          .settings-input,
          .settings-file-input {
            height: 36px;
            font-size: 12px;
            padding: 0 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default Settings;