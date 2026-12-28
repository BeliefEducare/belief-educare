import React from 'react';
import { supabase } from './supabase.js';

export default function AdminDashboard({ profile, onLogout, lang = 'bn' }) {
  const bn = lang === 'bn';

  const items = [
    ['👨‍🎓', 'শিক্ষার্থী পরিচালনা', 'Student Management'],
    ['📚', 'কোর্স পরিচালনা', 'Course Management'],
    ['👨‍🏫', 'শিক্ষক পরিচালনা', 'Teacher Management'],
    ['🏆', 'ফলাফল পরিচালনা', 'Result Management']
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f2f5fa',
      padding: '25px',
      fontFamily: 'sans-serif'
    }}>
      <header style={{
        maxWidth: '1100px',
        margin: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#173b68' }}>BELIEF EDUCARE</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main style={{
        maxWidth: '1100px',
        margin: '40px auto'
      }}>
        <h1>{bn ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Dashboard'}</h1>

        <p>
          {bn ? 'স্বাগতম, ' : 'Welcome, '}
          {profile?.full_name || 'Admin'}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: '18px',
          marginTop: '30px'
        }}>
          {items.map((item, index) => (
            <div key={index} style={{
              background: '#fff',
              padding: '28px',
              borderRadius: '14px',
              boxShadow: '0 4px 15px #173b6810'
            }}>
              <div style={{ fontSize: '32px' }}>{item[0]}</div>
              <h3>{bn ? item[1] : item[2]}</h3>
              <p>{bn ? 'শীঘ্রই চালু হবে' : 'Coming soon'}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
