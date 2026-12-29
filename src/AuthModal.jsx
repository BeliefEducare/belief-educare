
import React, { useState } from 'react';
import { supabase } from './supabase.js';

export default function AuthModal({ lang = 'bn', onClose, onLogin }) {
  const bn = lang === 'bn';

  const [role, setRole] = useState('student');
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      if (mode === 'signup') {
        if (role !== 'student') {
          throw new Error(
            bn ? 'Admin Registration অনুমোদিত নয়।' : 'Admin registration is not allowed.'
          );
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: window.location.origin
          }
        });

        if (error) throw error;

        setMessage(
          data.session
            ? (bn ? 'রেজিস্ট্রেশন সফল হয়েছে!' : 'Registration successful!')
            : (bn
                ? 'রেজিস্ট্রেশন সফল! ইমেইলে পাঠানো লিংকে অ্যাকাউন্ট নিশ্চিত করুন।'
                : 'Registration successful! Check your email for confirmation.')
        );
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role, full_name')
          .eq('id', data.user.id)
          .single();

        if (profileError) {
          await supabase.auth.signOut();
          throw profileError;
        }

        if (profile.role !== role) {
          await supabase.auth.signOut();
          throw new Error(
            bn
              ? 'এই অ্যাকাউন্টটি নির্বাচিত Login বিভাগের নয়। সঠিক বিভাগ নির্বাচন করুন।'
              : 'This account does not belong to the selected login category.'
          );
        }

        if (onLogin) onLogin(profile);
      }
    } catch (err) {
      setError(err.message || (bn ? 'কিছু সমস্যা হয়েছে।' : 'Something went wrong.'));
    } finally {
      setLoading(false);
    }
  }

  const fieldStyle = {
    width: '100%',
    padding: '13px 14px',
    border: '1px solid #d8e0ea',
    borderRadius: '10px',
    fontSize: '15px',
    boxSizing: 'border-box',
    marginTop: '7px',
    outlineColor: '#173b68'
  };

  const switchRole = (newRole) => {
    setRole(newRole);
    setMode('login');
    setError('');
    setMessage('');
  };

  return (
    <div className="modalback" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>

        <span className="modalmark">B</span>

        <h2>BELIEF EDUCARE</h2>

        <p>
          {bn ? 'Dream. Learn. Achieve.' : 'Dream. Learn. Achieve.'}
        </p>

        <h3 style={{ marginTop: 22 }}>
          {bn ? 'আপনি কে?' : 'Choose your login'}
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          margin: '18px 0'
        }}>
          <button
            type="button"
            onClick={() => switchRole('student')}
            style={{
              padding: '16px 8px',
              borderRadius: 12,
              border: role === 'student' ? '2px solid #173b68' : '1px solid #d8e0ea',
              background: role === 'student' ? '#edf4fc' : '#fff',
              color: '#173b68',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontSize: 27 }}>🎓</div>
            <strong>{bn ? 'শিক্ষার্থী' : 'Student'}</strong>
            <div style={{ fontSize: 12 }}>
              {bn ? 'Student Login' : 'Student Login'}
            </div>
          </button>

          <button
            type="button"
            onClick={() => switchRole('admin')}
            style={{
              padding: '16px 8px',
              borderRadius: 12,
              border: role === 'admin' ? '2px solid #173b68' : '1px solid #d8e0ea',
              background: role === 'admin' ? '#edf4fc' : '#fff',
              color: '#173b68',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontSize: 27 }}>🛡️</div>
            <strong>{bn ? 'অ্যাডমিন' : 'Admin'}</strong>
            <div style={{ fontSize: 12 }}>
              {bn ? 'Admin Login' : 'Admin Login'}
            </div>
          </button>
        </div>

        <h3>
          {role === 'admin'
            ? (bn ? 'অ্যাডমিন লগইন' : 'Admin Login')
            : mode === 'login'
              ? (bn ? 'শিক্ষার্থী লগইন' : 'Student Login')
              : (bn ? 'শিক্ষার্থী রেজিস্ট্রেশন' : 'Student Registration')}
        </h3>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && role === 'student' && (
            <label style={{ display: 'block', textAlign: 'left', marginBottom: 13 }}>
              {bn ? 'পূর্ণ নাম' : 'Full name'}
              <input
                style={fieldStyle}
                value={name}
                onChange={e => setName(e.target.value)}
                required
                autoComplete="name"
                placeholder={bn ? 'তোমার নাম লিখো' : 'Enter your name'}
              />
            </label>
          )}

          <label style={{ display: 'block', textAlign: 'left', marginBottom: 13 }}>
            {bn ? 'ইমেইল ঠিকানা' : 'Email address'}
            <input
              style={fieldStyle}
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="example@email.com"
            />
          </label>

          <label style={{ display: 'block', textAlign: 'left', marginBottom: 15 }}>
            {bn ? 'পাসওয়ার্ড' : 'Password'}
            <input
              style={fieldStyle}
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder={bn ? 'কমপক্ষে ৬ অক্ষর' : 'At least 6 characters'}
            />
          </label>

          {error && (
            <p style={{ color: '#c62828' }}>{error}</p>
          )}

          {message && (
            <p style={{ color: '#167044' }}>{message}</p>
          )}

          <button
            className="primary full"
            type="submit"
            disabled={loading}
          >
            {loading
              ? (bn ? 'অপেক্ষা করুন...' : 'Please wait...')
              : mode === 'login'
                ? (bn ? 'লগইন করুন' : 'Login')
                : (bn ? 'রেজিস্ট্রেশন করুন' : 'Register')}
          </button>
        </form>

        {role === 'student' && (
          <p style={{ marginTop: 18 }}>
            {mode === 'login'
              ? (bn ? 'নতুন শিক্ষার্থী? ' : 'New student? ')
              : (bn ? 'আগে থেকেই অ্যাকাউন্ট আছে? ' : 'Already registered? ')}

            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
                setMessage('');
              }}
              style={{
                border: 0,
                background: 'none',
                color: '#173b68',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {mode === 'login'
                ? (bn ? 'রেজিস্ট্রেশন করুন' : 'Register')
                : (bn ? 'লগইন করুন' : 'Login')}
            </button>
          </p>
        )}

      </div>
    </div>
  );
}
