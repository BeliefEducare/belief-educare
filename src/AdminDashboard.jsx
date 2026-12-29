
import React, { useEffect, useState } from 'react';
import { supabase } from './supabase.js';

export default function AdminDashboard({ profile, onLogout, lang = 'bn' }) {
  const bn = lang === 'bn';

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStudents() {
      setLoading(true);
      setError('');

      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, created_at')
        .eq('role', 'student')
        .order('created_at', { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setStudents(data || []);
      }

      setLoading(false);
    }

    loadStudents();
  }, []);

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

      <main style={{ maxWidth: '1100px', margin: '40px auto' }}>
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
              padding: '24px',
              borderRadius: '14px',
              boxShadow: '0 4px 15px #173b6810'
            }}>
              <div style={{ fontSize: '32px' }}>{item[0]}</div>
              <h3>{bn ? item[1] : item[2]}</h3>
              <p>{bn ? 'শীঘ্রই চালু হবে' : 'Coming soon'}</p>
            </div>
          ))}
        </div>

        <section style={{
          background: '#fff',
          padding: '25px',
          borderRadius: '14px',
          marginTop: '30px',
          overflowX: 'auto'
        }}>
          <h2>{bn ? 'নিবন্ধিত শিক্ষার্থীদের তালিকা' : 'Registered Students'}</h2>

          {loading && (
            <p>{bn ? 'তথ্য লোড হচ্ছে...' : 'Loading students...'}</p>
          )}

          {error && (
            <p style={{ color: 'red' }}>
              {bn ? 'তথ্য লোড করা যায়নি: ' : 'Could not load data: '}
              {error}
            </p>
          )}

          {!loading && !error && (
            <>
              <p>
                {bn ? 'মোট শিক্ষার্থী: ' : 'Total students: '}
                {students.length}
              </p>

              {students.length === 0 ? (
                <p>{bn ? 'এখনো কোনো শিক্ষার্থী নেই।' : 'No students found.'}</p>
              ) : (
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  textAlign: 'left'
                }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>#</th>
                      <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                        {bn ? 'শিক্ষার্থীর নাম' : 'Student Name'}
                      </th>
                      <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                        {bn ? 'নিবন্ধনের তারিখ' : 'Registration Date'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, index) => (
                      <tr key={student.id}>
                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                          {index + 1}
                        </td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                          {student.full_name || 'Student'}
                        </td>
                        <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                          {student.created_at
                            ? new Date(student.created_at).toLocaleDateString(
                                bn ? 'bn-BD' : 'en-US'
                              )
                            : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
