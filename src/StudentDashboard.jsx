import React from 'react';
import { supabase } from './supabase.js';

export default function StudentDashboard({ profile, onLogout, lang = 'bn' }) {
  const bn = lang === 'bn';

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f4f7fb',
      padding: '30px 20px',
      fontFamily: 'sans-serif'
    }}>
      <header style={{
        maxWidth: '900px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#173b68' }}>BELIEF EDUCARE</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main style={{
        maxWidth: '900px',
        margin: '40px auto',
        background: '#fff',
        padding: '30px',
        borderRadius: '16px'
      }}>
        <h1>{bn ? 'স্বাগতম!' : 'Welcome!'}</h1>

        <h3>
          {profile?.full_name || 'Student'}
        </h3>

        <p>
          {bn
            ? 'তোমার শিক্ষার্থী ড্যাশবোর্ডে স্বাগতম।'
            : 'Welcome to your student dashboard.'}
        </p>

        <hr />

        <h3>{bn ? 'তোমার কোর্সসমূহ' : 'Your Courses'}</h3>
        <p>{bn ? 'কোর্সের তথ্য শীঘ্রই যুক্ত হবে।' : 'Course information coming soon.'}</p>
<hr />

<h3>{bn ? 'তোমার ফলাফল' : 'Your Results'}</h3>

<p>
  {bn
    ? 'ফলাফলের তথ্য শীঘ্রই যুক্ত হবে।'
    : 'Your results will appear here.'}
</p>

<hr />

<h3>{bn ? 'সর্বশেষ কার্যক্রম' : 'Recent Activities'}</h3>

<p>
  {bn
    ? 'তোমার সর্বশেষ কার্যক্রম এখানে দেখা যাবে।'
    : 'Your recent activities will appear here.'}
</p>
 
           </main>
    </div>
  );
}
