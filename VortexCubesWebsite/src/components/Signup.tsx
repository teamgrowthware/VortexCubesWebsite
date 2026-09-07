import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Signup: React.FC = () => {
  const { signup } = useAuth();

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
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

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!formData.agree) {
      setError('Please accept the terms and conditions');
      return;
    }

    setSubmitting(true);

    try {
      const user = await signup(
        formData.name,
        formData.email,
        formData.password
      );

      window.location.href = user.role === 'admin' ? '/admin' : '/';
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Signup failed. Please try again.'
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
      {/* Background Glow 1 */}
      <div
        style={{
          position: 'fixed',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)',
          top: '-250px',
          right: '-250px',
          pointerEvents: 'none',
          filter: 'blur(20px)',
        }}
      />

      {/* Background Glow 2 */}
      <div
        style={{
          position: 'fixed',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)',
          bottom: '-250px',
          left: '-250px',
          pointerEvents: 'none',
          filter: 'blur(20px)',
        }}
      />

      {/* Signup Card */}
      <div
        style={{
          width: '100%',
          maxWidth: '430px',
          background: '#0a0a0a',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: '20px',
          padding: '38px 42px',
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
            marginBottom: '25px',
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
            marginBottom: '25px',
          }}
        >
          <h1
            style={{
              color: '#ffffff',
              fontSize: '30px',
              fontWeight: 600,
              letterSpacing: '-0.5px',
              margin: '0 0 9px',
            }}
          >
            Create Account
          </h1>

          <p
            style={{
              color: 'rgba(255,255,255,0.50)',
              fontSize: '14px',
              margin: 0,
            }}
          >
            Create your account and get started
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              marginBottom: '16px',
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
          {/* Full Name */}
          <div style={{ marginBottom: '17px' }}>
            <label
              htmlFor="name"
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '8px',
                paddingRight: '280px',
              }}
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              required
              style={{
                width: '100%',
                height: '48px',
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

          {/* Email */}
          <div style={{ marginBottom: '17px' }}>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '8px',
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
                height: '48px',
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
          <div style={{ marginBottom: '17px' }}>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '8px',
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
                placeholder="Create a password"
                autoComplete="new-password"
                required
                minLength={6}
                style={{
                  width: '100%',
                  height: '48px',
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

          {/* Confirm Password */}
          <div style={{ marginBottom: '18px' }}>
            <label
              htmlFor="confirmPassword"
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '8px',
                paddingRight: '230px',
              }}
            >
              Confirm Password
            </label>

            <div style={{ position: 'relative' }}>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                autoComplete="new-password"
                required
                minLength={6}
                style={{
                  width: '100%',
                  height: '48px',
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
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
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
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Terms */}
          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '9px',
              color: 'rgba(255,255,255,0.55)',
              fontSize: '12px',
              cursor: 'pointer',
              lineHeight: '1.5',
              marginBottom: '22px',
            }}
          >
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              style={{
                marginTop: '3px',
                width: '15px',
                height: '15px',
                flexShrink: 0,
                accentColor: '#ffffff',
                cursor: 'pointer',
              }}
            />

            <span>
              I agree to the{' '}
              <span
                style={{
                  color: '#ffffff',
                }}
              >
                Terms & Conditions
              </span>{' '}
              and Privacy Policy.
            </span>
          </label>

          {/* Signup Button */}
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
            {submitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        {/* Login */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '25px',
            color: 'rgba(255,255,255,0.50)',
            fontSize: '14px',
          }}
        >
          Already have an account?{' '}

          <button
            type="button"
            onClick={() => {
              window.location.href = '/login';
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
            Login
          </button>
        </div>

        {/* Back */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '17px',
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

export default Signup;
