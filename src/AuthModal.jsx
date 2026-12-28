
import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function AuthModal({ lang = 'bn', onClose }) {
  const bn = lang === 'bn';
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
                ? 'রেজিস্ট্রেশন সফল! ইমেইলে পাঠানো লিংকে ক্লিক করে অ্যাকাউন্ট নিশ্চিত করো।'
                : 'Registration successful! Check your email and click the confirmation link.')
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

        if (profileError) throw profileError;

        setMessage(
          profile.role === 'admin'
            ? (bn ? 'Admin হিসেবে লগইন সফল হয়েছে।' : 'Admin login successful.')
            : (bn ? 'শিক্ষার্থী হিসেবে লগইন সফল হয়েছে।' : 'Student login successful.')
        );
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

  return (
    <div className="modalback" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose}>×</button>
        <span className="modalmark">B</span>

        <h2>{mode === 'login'
          ? (bn ? 'শিক্ষার্থী লগইন' : 'Student Login')
          : (bn ? 'শিক্ষার্থী রেজিস্ট্রেশন' : 'Student Registration')}</h2>

        <p>{bn
          ? 'Belief Educare-এ তোমার অ্যাকাউন্টে প্রবেশ করো।'
          : 'Access your Belief Educare account.'}</p>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label style={{ display: 'block', textAlign: 'left', marginBottom: 13 }}>
              {bn ? 'তোমার পূর্ণ নাম' : 'Full name'}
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

          {error && <p style={{ color: '#c62828' }}>{error}</p>}
          {message && <p style={{ color: '#167044' }}>{message}</p>}

          <button className="primary full" type="submit" disabled={loading}>
            {loading
              ? (bn ? 'অপেক্ষা করো...' : 'Please wait...')
              : mode === 'login'
                ? (bn ? 'লগইন' : 'Login')
                : (bn ? 'রেজিস্ট্রেশন করো' : 'Register')}
          </button>
        </form>

        <p style={{ marginTop: 18 }}>
          {mode === 'login'
            ? (bn ? 'নতুন শিক্ষার্থী? ' : 'New student? ')
            : (bn ? 'আগে থেকেই অ্যাকাউন্ট আছে? ' : 'Already have an account? ')}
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
              ? (bn ? 'রেজিস্ট্রেশন করো' : 'Register')
              : (bn ? 'লগইন করো' : 'Login')}
          </button>
        </p>
      </div>
    </div>
  );
}
