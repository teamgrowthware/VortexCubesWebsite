import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError('');
    setSubmitting(true);

    try {
      const user = await login(
        formData.email,
        formData.password,
        formData.remember
      );

      window.location.href = user.role === 'admin' ? '/admin' : '/';
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Login failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-10"
      style={{
        minHeight: '100vh',
        background: '#000000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background glow */}
      <div
        style={{
          position: 'fixed',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)',
          top: '-250px',
          left: '-250px',
          pointerEvents: 'none',
          filter: 'blur(20px)',
        }}
      />

      <div
        style={{
          position: 'fixed',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)',
          bottom: '-250px',
          right: '-250px',
          pointerEvents: 'none',
          filter: 'blur(20px)',
        }}
      />

      {/* Login Card */}
      <div
        style={{
          width: '100%',
          maxWidth: '430px',
          background: '#0a0a0a',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: '20px',
          padding: '42px',
          boxShadow:
            '0 30px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.02)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '28px',
          }}
        >
          <div
            style={{
              width: '62px',
              height: '62px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#ffffff',
              color: '#000000',
              fontSize: '24px',
              fontWeight: 800,
              boxShadow: '0 12px 35px rgba(255,255,255,0.12)',
            }}
          >
            A
          </div>
        </div>

        {/* Heading */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '30px',
          }}
        >
          <h1
            style={{
              color: '#ffffff',
              fontSize: '30px',
              fontWeight: 600,
              letterSpacing: '-0.5px',
              margin: '0 0 10px',
            }}
          >
            Welcome Back
          </h1>

          <p
            style={{
              color: 'rgba(255,255,255,0.50)',
              fontSize: '14px',
              margin: 0,
            }}
          >
            Login to continue to your account
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              marginBottom: '18px',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.20)',
              background: 'rgba(255,255,255,0.06)',
              color: '#ffffff',
              fontSize: '13px',
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '9px',
                paddingRight: '250px',
              }}
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              required
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                borderRadius: '11px',
                border: '1px solid rgba(255,255,255,0.14)',
                background: '#111111',
                color: '#ffffff',
                outline: 'none',
                fontSize: '14px',
                boxSizing: 'border-box',
                transition: 'all 0.2s ease',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor =
                  'rgba(255,255,255,0.65)';
                e.currentTarget.style.background = '#151515';
                e.currentTarget.style.boxShadow =
                  '0 0 0 3px rgba(255,255,255,0.06)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor =
                  'rgba(255,255,255,0.14)';
                e.currentTarget.style.background = '#111111';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '9px',
                paddingRight: '280px',
              }}
            >
              Password
            </label>

            <div style={{ position: 'relative' }}>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                style={{
                  width: '100%',
                  height: '52px',
                  padding: '0 70px 0 16px',
                  borderRadius: '11px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: '#111111',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor =
                    'rgba(255,255,255,0.65)';
                  e.currentTarget.style.background = '#151515';
                  e.currentTarget.style.boxShadow =
                    '0 0 0 3px rgba(255,255,255,0.06)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor =
                    'rgba(255,255,255,0.14)';
                  e.currentTarget.style.background = '#111111';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'rgba(255,255,255,0.55)',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 500,
                  padding: '5px',
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '25px',
              fontSize: '13px',
            }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(255,255,255,0.55)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                style={{
                  width: '15px',
                  height: '15px',
                  accentColor: '#ffffff',
                  cursor: 'pointer',
                }}
              />

              Remember me
            </label>

            <button
              type="button"
              onClick={() => {
                alert('Forgot password feature coming soon');
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '13px',
                padding: 0,
              }}
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              height: '52px',
              borderRadius: '11px',
              border: 'none',
              background: submitting ? '#888888' : '#ffffff',
              color: '#000000',
              fontSize: '15px',
              fontWeight: 600,
              cursor: submitting ? 'not-allowed' : 'pointer',
              boxShadow: '0 10px 30px rgba(255,255,255,0.10)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!submitting) {
                e.currentTarget.style.background = '#e5e5e5';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow =
                  '0 14px 35px rgba(255,255,255,0.15)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = submitting
                ? '#888888'
                : '#ffffff';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow =
                '0 10px 30px rgba(255,255,255,0.10)';
            }}
          >
            {submitting ? 'Signing in...' : 'Login'}
          </button>
        </form>

        {/* Signup */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '28px',
            color: 'rgba(255,255,255,0.50)',
            fontSize: '14px',
          }}
        >
          Don't have an account?{' '}

          <button
            type="button"
            onClick={() => {
              window.location.href = '/signup';
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              color: '#ffffff',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Back */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '18px',
          }}
        >
          <button
            type="button"
            onClick={() => {
              window.location.href = '/';
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.35)',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            ← Back to Website
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;