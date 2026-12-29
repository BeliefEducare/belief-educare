import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, GraduationCap, Users, Award, Menu, X, ArrowRight, Phone, Mail, MapPin, UserRound, CalendarCheck, ChartNoAxesColumnIncreasing, Star, Globe2, ChevronDown } from 'lucide-react';
import './style.css';
import AuthModal from './AuthModal.jsx';
import StudentDashboard from './StudentDashboard.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import { supabase } from './supabase.js';
const copy = {
  en: {
    nav: ['Home','About','Courses','Teachers','Results','Contact'], login:'Student Login',
    eyebrow:'LEARN WITH CONFIDENCE', title:'Dream. Learn. Achieve.', subtitle:'A better learning journey begins with the right guidance. Build your confidence, strengthen your skills and move closer to your goals with Belief Educare.', explore:'Explore Courses', about:'Discover Belief Educare',
    aboutText:'We believe every learner has the potential to achieve something extraordinary. Our goal is to make learning clear, supportive and focused on real progress.',
    courses:'Explore Our Courses', coursesSub:'Build strong foundations and move forward with confidence.', teachers:'Meet Our Teachers', teachersSub:'Guidance that makes a difference.', results:'A place to grow and achieve', resultsSub:'Learn consistently, track your progress and celebrate every milestone.', contact:'Get in touch', contactSub:'Have a question about admission or courses? We would love to hear from you.',
    why:'Why choose Belief Educare?', whySub:'A student-first learning environment designed around your growth.', features:[['Focused learning','Clear lessons and structured learning support.'],['Supportive teachers','Guidance to help you understand and improve.'],['Progress that matters','Keep track of learning milestones and results.']],
    footer:'Your future, our commitment.', view:'View details', admission:'Admission enquiry', name:'Your name', email:'Email address', message:'Write your message', send:'Send enquiry', demo:'Preview website — sample content'
  },
  bn: {
    nav: ['হোম','আমাদের সম্পর্কে','কোর্সসমূহ','শিক্ষকমণ্ডলী','ফলাফল','যোগাযোগ'], login:'শিক্ষার্থী লগইন',
    eyebrow:'আত্মবিশ্বাসের সঙ্গে শেখো', title:'স্বপ্ন দেখো। শেখো। অর্জন করো।', subtitle:'সঠিক দিকনির্দেশনা ও যত্নশীল শিক্ষার মাধ্যমে নিজের সম্ভাবনাকে এগিয়ে নাও। Belief Educare তোমার শেখার যাত্রায় পাশে আছে।', explore:'কোর্স দেখো', about:'Belief Educare পরিচিতি',
    aboutText:'আমরা বিশ্বাস করি, প্রত্যেক শিক্ষার্থীর মধ্যেই অসাধারণ কিছু অর্জনের সম্ভাবনা আছে। আমাদের লক্ষ্য হলো শেখাকে সহজ, সহায়ক এবং অগ্রগতিমুখী করে তোলা।',
    courses:'আমাদের কোর্সসমূহ', coursesSub:'মজবুত ভিত্তি গড়ো, আত্মবিশ্বাসের সঙ্গে এগিয়ে চলো।', teachers:'আমাদের শিক্ষকমণ্ডলী', teachersSub:'যাঁদের দিকনির্দেশনা শেখার পথকে সহজ করে।', results:'শেখো, বেড়ে ওঠো, সাফল্য অর্জন করো', resultsSub:'নিয়মিত শেখো, নিজের অগ্রগতি দেখো এবং প্রতিটি অর্জন উদযাপন করো।', contact:'যোগাযোগ করো', contactSub:'ভর্তি বা কোর্স সম্পর্কে জানতে আমাদের সঙ্গে যোগাযোগ করো।',
    why:'কেন Belief Educare?', whySub:'শিক্ষার্থীর উন্নতিকে গুরুত্ব দিয়ে তৈরি শেখার পরিবেশ।', features:[['মনোযোগী শিক্ষা','পরিকল্পিত পাঠ ও নিয়মিত শেখার সহায়তা।'],['সহযোগী শিক্ষক','বুঝতে ও উন্নতি করতে প্রয়োজনীয় দিকনির্দেশনা।'],['অগ্রগতির হিসাব','শেখার ধাপ ও ফলাফল পর্যবেক্ষণের সুযোগ।']],
    footer:'তোমার ভবিষ্যৎ, আমাদের অঙ্গীকার।', view:'বিস্তারিত দেখো', admission:'ভর্তি বিষয়ে জানতে চাও', name:'তোমার নাম', email:'ইমেইল ঠিকানা', message:'তোমার বার্তা লিখো', send:'বার্তা পাঠাও', demo:'ওয়েবসাইটের প্রিভিউ — নমুনা তথ্য'
  }
};
const courses = [
  {icon:'📘',tag:'SCHOOL PROGRAM',en:'Class 9–10 Academic Care',bn:'নবম–দশম শ্রেণির একাডেমিক কেয়ার',descEn:'Build strong concepts and prepare with a clear study plan.',descBn:'মৌলিক ধারণা পরিষ্কার করো এবং পরিকল্পিতভাবে প্রস্তুতি নাও.'},
  {icon:'🧪',tag:'SCIENCE',en:'Science & Mathematics',bn:'বিজ্ঞান ও গণিত',descEn:'Understand challenging topics through guided practice.',descBn:'অনুশীলন ও দিকনির্দেশনার মাধ্যমে কঠিন বিষয় সহজে শেখো.'},
  {icon:'📝',tag:'EXAM PREPARATION',en:'Test & Exam Preparation',bn:'পরীক্ষা প্রস্তুতি ও মডেল টেস্ট',descEn:'Practice regularly and learn from your progress.',descBn:'নিয়মিত অনুশীলন করো এবং নিজের অগ্রগতি যাচাই করো.'}
];
function App(){
 const [lang,setLang]=useState('bn'), [mobile,setMobile]=useState(false), [login,setLogin]=useState(false);
const [profile, setProfile] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);

useEffect(() => {
  let mounted = true;
  let authEventReceived = false;

  async function loadProfile(user) {
    const { data, error } = await supabase
      .from('profiles')
      .select('role, full_name')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('Profile loading error:', error.message);
      return null;
    }

    return data;
  }

  const { data: { subscription } } =
    supabase.auth.onAuthStateChange((_event, session) => {
      authEventReceived = true;

      if (!session) {
        setProfile(null);
        setSessionLoading(false);
        return;
      }

      Promise.resolve().then(async () => {
        const userProfile = await loadProfile(session.user);

        if (mounted) {
          setProfile(userProfile);
          setSessionLoading(false);
        }
      });
    });

  supabase.auth.getSession().then(async ({ data, error }) => {
    if (!mounted || authEventReceived) return;

    if (error) {
      console.error(error.message);
      setSessionLoading(false);
      return;
    }

    if (data.session) {
      const userProfile = await loadProfile(data.session.user);

      if (mounted) setProfile(userProfile);
    } else {
      setProfile(null);
    }

    if (mounted) setSessionLoading(false);
  });

  return () => {
    mounted = false;
    subscription.unsubscribe();
  };
}, []);
 const handleLogin = (userProfile) => {
  setProfile(userProfile);
  setLogin(false);
};
  const t=copy[lang];
  const go=(id)=>{
  document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
  setMobile(false);
};

const handleLogout = async () => {
  await supabase.auth.signOut();
  setProfile(null);
};
  if (sessionLoading) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      fontSize: '18px',
      color: '#173b68'
    }}>
      Belief Educare Loading...
    </div>
  );
}
if (profile?.role === 'admin') {
  return <AdminDashboard profile={profile} lang={lang} onLogout={handleLogout} />;
}

if (profile?.role === 'student') {
  return <StudentDashboard profile={profile} lang={lang} onLogout={handleLogout} />;
}
 return <div className="app">
  <div className="topline"><div className="wrap topinner"><span>✦ {lang==='bn'?'শেখার প্রতিটি ধাপে তোমার পাশে':'Here to support every step of your learning journey'}</span><button className="lang" onClick={()=>setLang(lang==='bn'?'en':'bn')}><Globe2 size={15}/>{lang==='bn'?'বাংলা':'English'} <ChevronDown size={13}/></button></div></div>
  <header className="header"><div className="wrap navrow"><a className="brand" href="#home" onClick={e=>{e.preventDefault();go('home')}}><span className="brandmark">B</span><span><b>BELIEF <em>EDUCARE</em></b><small>DREAM. LEARN. ACHIEVE.</small></span></a><nav className={mobile?'nav open':'nav'}>{t.nav.map((n,i)=><button key={n} onClick={()=>go(['home','about','courses','teachers','results','contact'][i])}>{n}</button>)}</nav><div className="navactions"><button className="loginbtn" onClick={()=>setLogin(true)}><UserRound size={16}/>{t.login}</button><button className="menubtn" onClick={()=>setMobile(!mobile)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button></div></div></header>
  <main>
   <section className="hero" id="home"><div className="wrap herogrid"><div className="heroText"><div className="eyebrow"><span/> {t.eyebrow}</div><h1>{t.title}</h1><p>{t.subtitle}</p><div className="heroBtns"><button className="primary" onClick={()=>go('courses')}>{t.explore}<ArrowRight size={17}/></button><button className="textbtn" onClick={()=>go('about')}>{t.about}</button></div><div className="trust"><div className="avatars"><i> B </i><i> E </i><i> + </i></div><span>{lang==='bn'?'শেখার পথে একসঙ্গে এগিয়ে চলো':'Grow together on your learning journey'}</span></div></div><div className="heroArt"><div className="orbit orbit1"/><div className="orbit orbit2"/><div className="hero-card"><div className="cardtop"><span className="mini-logo">B</span><span>LEARNING JOURNEY</span><span className="dot"/></div><div className="bookstack"><div className="book book1">LEARN</div><div className="book book2">GROW</div><div className="book book3">ACHIEVE</div></div><div className="spark">✦</div><div className="artcaption"><b>{lang==='bn'?'তোমার সম্ভাবনায় বিশ্বাস রাখো':'Believe in your potential'}</b><small>Dream · Learn · Achieve</small></div></div><div className="float-note note1"><GraduationCap/><span>{lang==='bn'?'শেখার নতুন শুরু':'A fresh start'}</span></div><div className="float-note note2"><Award/><span>{lang==='bn'?'প্রতিটি অর্জন গুরুত্বপূর্ণ':'Every milestone matters'}</span></div></div></div><div className="hero-bottom"><span>01 — LEARN</span><span>02 — PRACTICE</span><span>03 — ACHIEVE</span></div></section>
   <section className="stats"><div className="wrap statgrid"><div><BookOpen/><b>{lang==='bn'?'গোছানো কোর্স':'Structured courses'}</b><small>{lang==='bn'?'পরিকল্পিত শেখার অভিজ্ঞতা':'Purposeful learning'}</small></div><div><Users/><b>{lang==='bn'?'শিক্ষার্থী-কেন্দ্রিক':'Student-first'}</b><small>{lang==='bn'?'শিক্ষার্থীর উন্নতিই লক্ষ্য':'Your growth matters'}</small></div><div><Award/><b>{lang==='bn'?'অগ্রগতিতে গুরুত্ব':'Progress-focused'}</b><small>{lang==='bn'?'ধাপে ধাপে উন্নতি':'Improve step by step'}</small></div></div></section>
   <section className="section about" id="about"><div className="wrap aboutgrid"><div className="aboutvisual"><div className="visualbox"><div className="visual-symbol">B<span>✦</span></div><p>DREAM<br/>LEARN<br/><strong>ACHIEVE.</strong></p><div className="visualline"/></div><span className="since">BELIEF EDUCARE · LEARNING WITH PURPOSE</span></div><div className="sectioncopy"><div className="eyebrow">WHO WE ARE</div><h2>{t.about}</h2><p>{t.aboutText}</p><div className="checkline"><span>✓</span>{lang==='bn'?'শিক্ষার্থীর প্রয়োজনকে গুরুত্ব':'Learning shaped around students'}</div><div className="checkline"><span>✓</span>{lang==='bn'?'নিয়মিত অনুশীলন ও মূল্যায়ন':'Practice, feedback and progress'}</div><button className="outline" onClick={()=>go('contact')}>{t.admission}<ArrowRight size={16}/></button></div></div></section>
   <section className="section courses" id="courses"><div className="wrap"><div className="sectionhead"><div><div className="eyebrow">LEARNING PATHS</div><h2>{t.courses}</h2><p>{t.coursesSub}</p></div><span className="sectionno">01 / COURSES</span></div><div className="coursegrid">{courses.map((c,i)=><article className="course" key={c.en}><div className="coursehead"><span className="courseicon">{c.icon}</span><span>{c.tag}</span></div><h3>{lang==='bn'?c.bn:c.en}</h3><p>{lang==='bn'?c.descBn:c.descEn}</p><button onClick={()=>setLogin(true)}>{t.view}<ArrowRight size={16}/></button><span className="courseno">0{i+1}</span></article>)}</div><p className="notice">{lang==='bn'?'কোর্সের নাম ও বিবরণ নমুনা হিসেবে দেওয়া হয়েছে; চূড়ান্ত তথ্য পরে যোগ করা হবে।':'Course names and descriptions are placeholders; final details can be added later.'}</p></div></section>
   <section className="section why"><div className="wrap"><div className="centerhead"><div className="eyebrow">THE BELIEF DIFFERENCE</div><h2>{t.why}</h2><p>{t.whySub}</p></div><div className="featuregrid">{t.features.map((f,i)=><div className="feature" key={f[0]}><span className="featureicon">{[<BookOpen/>,<Users/>,<ChartNoAxesColumnIncreasing/>][i]}</span><h3>{f[0]}</h3><p>{f[1]}</p></div>)}</div></div></section>
   <section className="section teachers" id="teachers"><div className="wrap teacherrow"><div><div className="eyebrow">PEOPLE WHO INSPIRE</div><h2>{t.teachers}</h2><p>{t.teachersSub}</p></div><div className="teacherplaceholder"><Users size={34}/><b>{lang==='bn'?'শিক্ষক পরিচিতি শীঘ্রই আসছে':'Teacher profiles coming soon'}</b><small>{lang==='bn'?'এখানে যাচাইকৃত শিক্ষক কার্ড যুক্ত হবে।':'Verified teacher cards will appear here.'}</small></div></div></section>
   <section className="section results" id="results"><div className="wrap resultsbox"><div><div className="eyebrow light">YOUR NEXT CHAPTER</div><h2>{t.results}</h2><p>{t.resultsSub}</p></div><div className="resultseal"><Award size={38}/><b>GROW</b><small>WITH BELIEF</small></div></div></section>
   <section className="section contact" id="contact"><div className="wrap contactgrid"><div><div className="eyebrow">LET'S CONNECT</div><h2>{t.contact}</h2><p>{t.contactSub}</p><div className="contactitem"><Phone/> <span>Phone number to be added</span></div><div className="contactitem"><Mail/> <span>Email address to be added</span></div><div className="contactitem"><MapPin/> <span>{lang==='bn'?'ঠিকানা শীঘ্রই যোগ করা হবে':'Address to be added'}</span></div></div><form className="contactform" onSubmit={e=>{e.preventDefault();alert(lang==='bn'?'ধন্যবাদ! যোগাযোগের ফর্মটি এখনো ডেমো।':'Thank you! This contact form is currently a demo.')}}><h3>{t.admission}</h3><input required placeholder={t.name}/><input type="email" required placeholder={t.email}/><textarea required placeholder={t.message}/><button className="primary" type="submit">{t.send}<ArrowRight size={16}/></button></form></div></section>
  </main>
  <footer><div className="wrap footrow"><a className="brand footbrand" href="#home"><span className="brandmark">B</span><span><b>BELIEF <em>EDUCARE</em></b><small>DREAM. LEARN. ACHIEVE.</small></span></a><p>{t.footer}</p><small>© {new Date().getFullYear()} Belief Educare. All rights reserved.</small></div></footer>

{login && (
  <AuthModal
    lang={lang}
    onClose={() => setLogin(false)}
    onLogin={handleLogin}
  />
)}
 <div className="demo-ribbon">{t.demo}</div>
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);
