'use client';

import { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Laugh, HeartHandshake, Lock, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AnniversaryHome() {
  // ── Authentication & Greeting States ──
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false); 
  const [passwordInput, setPasswordInput] = useState('');
  const [isWrong, setIsWrong] = useState(false);

  // ── FEATURE STATES ──
  const [name1, setNameInput1] = useState('');
  const [name2, setNameInput2] = useState('');
  const [loveResult, setLoveResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizStatus, setQuizStatus] = useState({}); 

  // ── Other Core States ──
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null); 
  const audioRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: '00', mins: '00', secs: '00' });
  const [stars, setStars] = useState([]);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [loginBgHearts, setLoginBgHearts] = useState([]); 

  useEffect(() => {
    // ── Countdown Timer Logic (June 15, 2018) ──
    const anniversary = new Date(2018, 5, 15);

    const calculate = () => {
      const diff = new Date() - anniversary;
      const days  = Math.floor(diff / 86400000);
      const hours = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
      const mins  = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
      const secs  = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
      setTimeLeft({ days: days.toLocaleString(), hours, mins, secs });
    };

    calculate();
    const timer = setInterval(calculate, 1000);

    // Stars Generation (Optimized for Mobile performance)
    const tempStars = [];
    for (let i = 0; i < 60; i++) {
      tempStars.push({ id: i, size: Math.random() * 2 + 1, left: Math.random() * 100, top:  Math.random() * 100, delay: Math.random() * 4, duration: 2 + Math.random() * 3, opacity: Math.random() * 0.5 + 0.1 });
    }
    setStars(tempStars);

    // Main Site Floating Hearts
    const heartSymbols = ['♥', '❤', '💕', '💖', '💓'];
    const tempHearts = [];
    for (let i = 0; i < 10; i++) {
      tempHearts.push({ id: i, symbol: heartSymbols[Math.floor(Math.random() * heartSymbols.length)], left: Math.random() * 100, size: 14 + Math.random() * 14, duration: 8 + Math.random() * 10, delay: Math.random() * 5 });
    }
    setFloatingHearts(tempHearts);

    // Login Screen Background Hearts
    const tempLoginHearts = [];
    for (let i = 0; i < 12; i++) {
      tempLoginHearts.push({ id: i, left: Math.random() * 100, size: 10 + Math.random() * 15, delay: Math.random() * 6, duration: 6 + Math.random() * 6 });
    }
    setLoginBgHearts(tempLoginHearts);

    return () => clearInterval(timer);
  }, []);

  // ── Login Submit Handler ──
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === '20180615') {
      setShowGreeting(true); 
      confetti({ particleCount: 120, spread: 75, origin: { y: 0.5 }, colors: ['#e8527a', '#ff7096', '#fff'] });

      setTimeout(() => {
        setShowGreeting(false);
        setIsAuthenticated(true);
        if (audioRef.current) {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
      }, 3200);
    } else {
      setIsWrong(true);
      setPasswordInput('');
      setTimeout(() => setIsWrong(false), 500);
    }
  };

  // ── Love Meter Calculator Logic ──
  const calculateLove = (e) => {
    e.preventDefault();
    if (!name1.trim() || !name2.trim()) return;

    setIsCalculating(true);
    setLoveResult(null);

    setTimeout(() => {
      setIsCalculating(false);
      const guaranteedHighScores = [98, 99, 100];
      const finalResult = guaranteedHighScores[Math.floor(Math.random() * guaranteedHighScores.length)];
      setLoveResult(finalResult);

      if (finalResult === 100) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#e8527a', '#fff'] });
      }
    }, 2000); 
  };

  // ── Pop-Quiz Logic ──
  const handleQuizAnswer = (qIdx, selectedOption, correctOption) => {
    if (selectedAnswers[qIdx]) return; 

    setSelectedAnswers({ ...selectedAnswers, [qIdx]: selectedOption });

    if (selectedOption === correctOption) {
      setQuizStatus({ ...quizStatus, [qIdx]: 'correct' });
      setQuizScore((prev) => prev + 1);
      confetti({ particleCount: 30, spread: 40, colors: ['#ff7096', '#fff'] });
    } else {
      setQuizStatus({ ...quizStatus, [qIdx]: 'wrong' });
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) { audioRef.current.pause(); } 
      else { audioRef.current.play().catch(() => {}); }
      setIsPlaying(!isPlaying);
    }
  };

  const quizQuestions = [
    {
      q: "What is my absolute favorite thing to do with you? ☕",
      options: ["Watching Movies", "Late Night Chats", "Going on Road Trips", "Just Hugging You"],
      correct: "Just Hugging You"
    },
    {
      q: "If I could treat you to any food right now, what would it be? 🍕",
      options: ["Cheesy Pizza", "Sweet Ice Cream", "Romantic Dinner", "Your Favorite Home Food"],
      correct: "Romantic Dinner"
    },
    {
      q: "Where is our ultimate dream destination to visit together? ✈️",
      options: ["Paris (City of Love)", "Bali Beaches", "Switzerland Snow", "Anywhere, as long as it's with you"],
      correct: "Anywhere, as long as it's with you"
    }
  ];

  const timelineItems = [
    { date: 'Chapter 1', title: 'The Spark That Started It All ✨', desc: 'It all began with a simple hello, a shared look, and a spark that instantly changed our worlds forever.', side: 'left' },
    { date: 'Chapter 2', title: 'Our Unforgettable First Date ☕', desc: 'Nervous smiles, endless conversations, and the beautiful realization that this was the start of something truly special.', side: 'right' },
    { date: 'Chapter 3', title: 'Learning & Growing Together 🌱', desc: 'We started sharing our deepest secrets, biggest dreams, and built a foundation of trust that nothing could shake.', side: 'left' },
    { date: 'Chapter 4', title: 'Conquering Hard Times Side by Side 🤝', desc: 'Life wasn’t always smooth, but holding your hand through the storms made us realize how incredibly strong we are together.', side: 'right' },
    { date: 'Chapter 5', title: 'Adventures & Inside Jokes 🌍', desc: 'From late-night drives to random trips, we filled our hearts with memories and jokes that only the two of us understand.', side: 'left' },
    { date: 'Chapter 6', title: 'My Safest Place In The World 🏡', desc: 'Through the busy days and chaotic times, your arms became my ultimate comfort zone and my happiest home.', side: 'right' },
    { date: 'Chapter 7', title: 'Celebrating Each Other’s Wins 🎉', desc: 'Being each other’s biggest cheerleader, celebrating achievements, and pushing one another to be the best versions of ourselves.', side: 'left' },
    { date: 'Chapter 8', title: '8 Years Strong & Counting 🥂', desc: 'Today we stand 8 beautiful years older, deeper in love, and ready for an eternity of more laughter, love, and sweet memories.', side: 'right' },
  ];

  const photos = [
    { src: '/images/photo1.jpg', alt: 'Memory 1' },
    { src: '/images/photo2.jpg', alt: 'Memory 2' },
    { src: '/images/photo3.jpg', alt: 'Memory 3' },
    { src: '/images/photo4.jpg', alt: 'Memory 4' },
    { src: '/images/photo5.jpg', alt: 'Memory 5' },
    { src: '/images/photo6.jpg', alt: 'Memory 6' },
    { src: '/images/photo7.jpg', alt: 'Memory 7' },
    { src: '/images/photo8.jpg', alt: 'Memory 8' },
  ];

  const loveReasons = [
    { icon: <ShieldCheck className="icon-glow" size={38} strokeWidth={1.2} color="#e8527a" />, front: 'My Safe Place', back: 'Because no matter how crazy the world gets, being in your arms makes all my worries disappear instantly.' },
    { icon: <Laugh className="icon-glow" size={38} strokeWidth={1.2} color="#e8527a" />, front: 'The Endless Laughs', back: 'Because you know exactly how to make me smile, even on my hardest days, with your silly jokes.' },
    { icon: <HeartHandshake className="icon-glow" size={38} strokeWidth={1.2} color="#e8527a" />, front: 'Your Pure Heart', back: 'Because of how selflessly you love me, support my dreams, and always stand as my biggest cheerleader.' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .ann-body {
          font-family: 'Lato', sans-serif;
          background: #1a0a0f;
          color: #f5e6ea;
          overflow-x: hidden;
          position: relative;
        }

        /* ── PURE MOBILE RESPONSIVENESS LOGIN SCREEN ── */
        .login-screen { position: fixed; inset: 0; background: #0c0205; z-index: 500; display: flex; align-items: center; justify-content: center; padding: 1rem; overflow: hidden; }
        .login-screen::before { content: ''; position: absolute; width: 300px; height: 300px; background: radial-gradient(circle, rgba(232,82,122,0.18) 0%, transparent 70%); top: 50%; left: 50%; transform: translate(-50%, -50%); filter: blur(40px); pointer-events: none; }
        .login-bg-h { position: absolute; bottom: -50px; color: rgba(232,82,122,0.12); font-size: var(--sz); left: var(--l); animation: loginHeartsUp var(--dur) linear infinite; animation-delay: var(--del); pointer-events: none; z-index: 1; }
        @keyframes loginHeartsUp { 0% { transform: translateY(0) scale(0.8) rotate(0deg); opacity: 0; } 15% { opacity: 1; } 90% { opacity: 0.6; } 100% { transform: translateY(-115vh) scale(1.2) rotate(35deg); opacity: 0; } }

        .login-box { background: rgba(255, 255, 255, 0.01); border: 1px solid rgba(232, 82, 122, 0.15); border-radius: 26px; max-width: 400px; width: 100%; padding: 3rem 1.5rem; text-align: center; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); box-shadow: 0 30px 60px rgba(0,0,0,0.7); position: relative; z-index: 10; animation: boxEntrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .login-box.shake { animation: shake 0.5s ease-in-out; border-color: #ff3366; }
        @keyframes boxEntrance { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }

        .lock-container-advanced { position: relative; width: max-content; margin: 0 auto 1.5rem; display: flex; align-items: center; justify-content: center; }
        .lock-bg-glow { position: absolute; inset: -8px; background: rgba(232,82,122,0.12); border-radius: 50%; filter: blur(6px); animation: heartbeat 2s infinite ease-in-out; }
        .lock-icon-web { background: #130409; padding: 16px; border-radius: 50%; border: 1px solid rgba(232,82,122,0.35); color: #e8527a; z-index: 2; position: relative; }
        
        .login-title { font-family: 'Playfair Display', serif; font-size: 1.85rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; }
        .login-subtitle { font-size: 0.88rem; color: #a68b97; margin-bottom: 1.8rem; line-height: 1.5; }
        .login-input { width: 100%; background: rgba(15, 3, 7, 0.75); border: 1px solid rgba(232,82,122,0.2); padding: 1rem; border-radius: 12px; color: #fff; text-align: center; font-size: 1.5rem; letter-spacing: 5px; font-weight: 700; outline: none; margin-bottom: 1.5rem; text-shadow: 0 0 12px rgba(232,82,122,0.6); }
        .login-btn { width: 100%; background: linear-gradient(135deg, #e8527a 0%, #b32b50 100%); border: none; color: #fff; padding: 1rem; border-radius: 12px; font-weight: 700; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 20px rgba(232,82,122,0.3); }

        /* GREETING POPUP OVERLAY CSS ── */
        .greeting-overlay { position: fixed; inset: 0; background: #0c0205; z-index: 600; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 1.5rem; }
        .greeting-text { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 6vw, 4rem); font-weight: 700; color: #fff; text-shadow: 0 0 30px rgba(232,82,122,0.6); }
        .greeting-sub { font-size: clamp(0.95rem, 2.5vw, 1.4rem); color: #e8527a; font-style: italic; margin-top: 12px; font-family: 'Playfair Display', serif; }

        /* ── CORE SITE STYLES ── */
        .star { position: fixed; border-radius: 50%; background: #fff; pointer-events: none; z-index: 0; animation: twinkle var(--dur) infinite alternate; animation-delay: var(--delay); opacity: var(--op); }
        @keyframes twinkle { from { opacity: var(--op); transform: scale(1); } to { opacity: calc(var(--op) * 1.8); transform: scale(1.3); } }

        .fh { position: fixed; bottom: -40px; opacity: 0; pointer-events: none; z-index: 1; animation: floatUp var(--fdur) linear infinite; animation-delay: var(--fdelay); color: #e8527a; }
        @keyframes floatUp { 0% { transform: translateY(0) rotate(0deg); opacity: 0; } 10% { opacity: 0.6; } 90% { opacity: 0.3; } 100% { transform: translateY(-110vh) rotate(20deg); opacity: 0; } }

        .hero { position: relative; z-index: 10; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 3rem 1rem; text-align: center; }
        .special-8-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(232,82,122,0.12); border: 1px solid rgba(232,82,122,0.6); color: #fff; font-size: 12px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; padding: 7px 20px; border-radius: 100px; margin-bottom: 1.5rem; animation: ultimateGlow 2s infinite alternate, fadeDown 1s ease both; }
        @keyframes ultimateGlow { 0% { box-shadow: 0 0 15px rgba(232,82,122,0.4); transform: scale(1); } 100% { box-shadow: 0 0 25px rgba(232,82,122,0.6); transform: scale(1.03); } }

        .title-main { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 7.5vw, 4.4rem); font-weight: 700; line-height: 1.2; color: #fff; margin-bottom: 0.4rem; }
        .title-accent { font-family: 'Playfair Display', serif; font-style: italic; font-size: clamp(1.5rem, 5.5vw, 3rem); font-weight: 400; color: #e8527a; display: block; margin-top: 4px; }
        
        .quote { font-size: 1rem; color: #d1b6c5; font-style: italic; font-weight: 400; max-width: 400px; margin: 1.5rem auto 2.5rem; line-height: 1.6; padding: 0 10px; }
        .quote::before { content: '\\201C'; color: #e8527a; font-size: 1.4rem; }
        .quote::after  { content: '\\201D'; color: #e8527a; font-size: 1.4rem; }

        /* Timer Fluid Responsive Grid */
        .timer-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 580px; width: 100%; margin-top: 1rem; }
        .timer-card { background: rgba(255,255,255,0.04); border: 0.5px solid rgba(232,82,122,0.25); border-radius: 14px; padding: 1.1rem 0.3rem; text-align: center; }
        .timer-card.pulse { animation: pulsate 1s ease infinite; }
        .timer-num { font-family: 'Playfair Display', serif; font-size: clamp(1.35rem, 4vw, 2.6rem); font-weight: 700; color: #fff; display: block; }
        .timer-label { font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; color: #b89aa8; margin-top: 4px; display: block; font-weight: 700; }

        .music-btn { position: fixed; bottom: 20px; right: 20px; z-index: 100; background: rgba(232, 82, 122, 0.3); border: 1px solid #e8527a; color: #fff; padding: 12px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; }

        .divider { position: relative; z-index: 10; display: flex; align-items: center; gap: 1rem; padding: 0 1.5rem; margin: 2rem auto; max-width: 500px; }
        .divider-line { flex: 1; height: 0.5px; background: rgba(232,82,122,0.25); }
        .divider-heart { color: #e8527a; font-size: 20px; }

        .timeline-section, .gallery-section, .reasons-section, .letter-section, .meter-section, .quiz-section { position: relative; z-index: 10; padding: 3.5rem 1rem; max-width: 650px; margin: 0 auto; }
        .section-label { text-align: center; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #e8527a; margin-bottom: 0.4rem; font-weight: 700; }
        .section-title { font-family: 'Playfair Display', serif; font-size: 1.95rem; text-align: center; color: #fff; margin-bottom: 2.5rem; }
        
        /* ── SMART RESPONSIVE TIMELINE ── */
        .tl-line { position: absolute; left: 20px; top: 140px; bottom: 40px; width: 1px; background: linear-gradient(to bottom, #e8527a, transparent); }
        .tl-entry { display: flex; gap: 1.5rem; align-items: flex-start; margin-bottom: 2.5rem; position: relative; padding-left: 35px; width: 100%; }
        .tl-dot { position: absolute; left: 14px; top: 8px; width: 12px; height: 12px; border-radius: 50%; background: #e8527a; border: 2px solid #1a0a0f; z-index: 2; transform: none !important; }
        .tl-card { background: rgba(255,255,255,0.03); border: 0.5px solid rgba(232,82,122,0.15); border-radius: 14px; padding: 1.2rem; flex: 1; width: 100% !important; max-width: 100% !important; text-align: left !important; }
        .tl-date { font-size: 10.5px; letter-spacing: 1.5px; text-transform: uppercase; color: #e8527a; margin-bottom: 4px; font-weight: 700; }
        .tl-heading { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: #fff; margin-bottom: 6px; }
        .tl-desc { font-size: 0.92rem; color: #c7b0bc; line-height: 1.6; }

        .envelope-wrapper { display: flex; justify-content: center; margin-top: 1.5rem; }
        .envelope { background: rgba(232,82,122,0.08); border: 1px dashed #e8527a; border-radius: 16px; padding: 2rem 1.5rem; text-align: center; cursor: pointer; width: 100%; max-width: 360px; }
        .env-icon { font-size: 2.5rem; margin-bottom: 8px; display: block; animation: heartbeat 1.5s infinite; }
        
        .letter-modal { position: fixed; inset: 0; background: rgba(26,10,15,0.96); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 1rem; }
        .letter-paper { background: #fff; color: #2d1b22; max-width: 460px; width: 100%; padding: 2rem 1.5rem; border-radius: 16px; position: relative; font-family: 'Playfair Display', serif; line-height: 1.7; font-size: 1.05rem; max-height: 85vh; overflow-y: auto; }
        .letter-close { position: absolute; top: 12px; right: 15px; background: none; border: none; font-size: 1.3rem; cursor: pointer; color: #e8527a; }

        /* Fluid 3D Reasons Flip Cards */
        .reasons-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 1.5rem; perspective: 1000px; }
        .flip-card { background-color: transparent; height: 190px; width: 100%; }
        .flip-card-inner { position: relative; width: 100%; height: 100%; text-align: center; transition: transform 0.6s; transform-style: preserve-3d; }
        .flip-card:hover .flip-card-inner, .flip-card:active .flip-card-inner { transform: rotateY(180deg); }
        .flip-front, .flip-back { position: absolute; width: 100%; height: 100%; -webkit-backface-visibility: hidden; backface-visibility: hidden; border-radius: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1rem; }
        .flip-front { background: rgba(255,255,255,0.03); border: 1px solid rgba(232,82,122,0.15); color: #fff; }
        .card-icon-container { background: rgba(232,82,122,0.06); padding: 12px; border-radius: 50%; margin-bottom: 10px; }
        .flip-front h3 { font-size: 0.95rem; font-weight: 700; }
        .flip-back { background: linear-gradient(145deg, #e8527a, #9c1c3f); color: #fff; transform: rotateY(180deg); font-size: 0.85rem; line-height: 1.5; }

        /* Fluid Love Meter Input */
        .meter-container { background: rgba(255,255,255,0.02); border: 1px solid rgba(232,82,122,0.15); border-radius: 16px; padding: 2rem 1.2rem; text-align: center; }
        .meter-form { display: flex; gap: 10px; align-items: center; justify-content: center; }
        .meter-input { background: rgba(0,0,0,0.4); border: 1px solid rgba(232,82,122,0.25); padding: 0.8rem; border-radius: 10px; color: #fff; font-size: 1rem; text-align: center; width: 42%; outline: none; }
        .meter-heart-btn { background: none; border: none; font-size: 2rem; color: #e8527a; cursor: pointer; animation: heartbeat 1.5s infinite; }
        .heart-loader { font-size: 1.1rem; color: #e8527a; margin-top: 10px; }
        .result-score { font-family: 'Playfair Display', serif; font-size: 3rem; font-weight: 700; color: #fff; text-shadow: 0 0 15px #e8527a; }

        /* Quiz Fluid CSS */
        .quiz-container { display: flex; flex-direction: column; gap: 15px; }
        .quiz-card { background: rgba(255,255,255,0.02); border: 0.5px solid rgba(232,82,122,0.15); padding: 1.3rem; border-radius: 16px; }
        .quiz-question { font-size: 1rem; font-weight: 700; margin-bottom: 1rem; color: #fff; }
        .quiz-options-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .quiz-opt-btn { background: rgba(255,255,255,0.03); border: 1px solid rgba(232,82,122,0.15); color: #f5e6ea; padding: 0.8rem; border-radius: 10px; font-size: 0.9rem; cursor: pointer; display: flex; align-items: center; justify-content: space-between; text-align: left; }
        .quiz-opt-btn.correct { background: rgba(16, 185, 129, 0.15) !important; border-color: #10b981 !important; color: #10b981; font-weight: 700; }
        .quiz-opt-btn.wrong { background: rgba(239, 68, 68, 0.12) !important; border-color: #ef4444 !important; color: #ef4444; }

        /* Responsive Mobile Fluid Gallery Grid */
        .gallery-section { max-width: 950px; }
        .gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 2rem; }
        .gallery-item { overflow: hidden; border-radius: 14px; border: 0.5px solid rgba(232,82,122,0.2); aspect-ratio: 1 / 1; cursor: pointer; }
        .gallery-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
        .gallery-item:hover .gallery-img { transform: scale(1.06); }
        
        .lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.94); z-index: 300; display: flex; align-items: center; justify-content: center; padding: 0.5rem; }
        .lightbox-img { max-width: 100%; max-height: 80vh; border-radius: 8px; box-shadow: 0 0 25px rgba(232,82,122,0.2); }

        /* Footer Credits Spacing */
        .love-note { text-align: center; padding: 3.5rem 1rem 4rem; border-top: 0.5px solid rgba(232, 82, 122, 0.15); }
        .love-msg { font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.4rem; color: #f4adc4; margin-bottom: 0.6rem; }
        .love-sub { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: rgba(184,154,168,0.6); font-weight: 700; }
        .dev-credit { font-size: 9.5px; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(232,82,122,0.45); font-weight: 700; margin-top: 1.5rem; }

        @keyframes shake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }
        @keyframes fadeDown { from { opacity: 0; transform: translateY(-15px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulsate { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes heartbeat { 0%, 100% { transform: scale(1); filter: blur(3px); opacity: 0.8; } 50% { transform: scale(1.18); filter: blur(1px); opacity: 1; } }

        /* ── EXTREME RESPONSIVE MEDIA QUERIES ── */
        @media (min-width: 769px) {
          .tl-line { left: 50% !important; transform: translateX(-50%); }
          .tl-entry { padding-left: 0 !important; width: 100%; }
          .tl-entry.left { justify-content: flex-start; text-align: left; }
          .tl-entry.right { flex-direction: row-reverse; text-align: right; }
          .tl-card { max-width: 45%; }
          .tl-dot { left: 50% !important; transform: translateX(-50%) !important; }
        }

        @media (max-width: 768px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .reasons-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
        }

        @media (max-width: 480px) {
          .timer-grid { gap: 6px; }
          .timer-card { padding: 0.9rem 0.2rem; border-radius: 10px; }
          .timer-num { font-size: 1.4rem; }
          .timer-label { font-size: 8px; letter-spacing: 1px; }
          .reasons-grid { grid-template-columns: 1fr; gap: 12px; }
          .flip-card { height: 155px; }
          .meter-form { flex-direction: column; gap: 12px; width: 100%; }
          .meter-input { width: 100%; padding: 0.75rem; }
          .quiz-options-grid { grid-template-columns: 1fr; gap: 8px; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; }
          .section-title { font-size: 1.65rem; margin-bottom: 2rem; }
          .login-box { padding: 2.5rem 1.2rem; }
          .login-title { font-size: 1.7rem; }
          .login-input { font-size: 1.35rem; letter-spacing: 4px; }
        }
      `}</style>

      <div className="ann-body">
        
        {/* ── GREETING POPUP OVERLAY INTERFACE ── */}
        {showGreeting && (
          <div className="greeting-overlay">
            <div className="greeting-content">
              <h1 className="greeting-text">Happy 8th Anniversary!</h1>
              <p className="greeting-sub">"To the one who holds my heart forever..." ❤️</p>
            </div>
          </div>
        )}

        {/* ── LOCK SCREEN INTERFACE ── */}
        {!isAuthenticated && !showGreeting && (
          <div className="login-screen">
            {loginBgHearts.map(h => (
              <span key={h.id} className="login-bg-h" style={{ '--l': `${h.left}%`, '--sz': `${h.size}px`, '--del': `${h.delay}s`, '--dur': `${h.duration}s` }}>❤️</span>
            ))}

            <form onSubmit={handleLogin} className={`login-box ${isWrong ? 'shake' : ''}`}>
              <div className="lock-container-advanced">
                <div className="lock-bg-glow" />
                <div className="lock-icon-web"><Lock size={24} strokeWidth={1.5} /></div>
              </div>

              <h2 className="login-title">Private Access</h2>
              <p className="login-subtitle">
                Enter our special anniversary date to unlock your surprise.<br />
                <span style={{ fontSize: '11px', color: '#e8527a', opacity: 0.85, fontWeight: '700', letterSpacing: '0.5px' }}>(Format: YYYYMMDD)</span>
              </p>
              
              <input 
                type="password" 
                maxLength={8} 
                placeholder="••••••••" 
                className="login-input"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value.replace(/\D/g, ''))}
              />
              
              <button type="submit" className="login-btn">Unlock Love ❤️</button>
            </form>
          </div>
        )}

        <audio ref={audioRef} src="/audio/romantic-bg.mp3" loop />

        {/* Music Controller Button */}
        <button className="music-btn" onClick={toggleMusic} title="Play/Pause Music">
          {isPlaying ? '🎵' : '🔇'}
        </button>

        {/* Stars */}
        {stars.map(s => (
          <div key={s.id} className="star" style={{ width: s.size, height: s.size, left: `${s.left}%`, top: `${s.top}%`, '--dur': `${s.duration}s`, '--delay': `${s.delay}s`, '--op': s.opacity }} />
        ))}

        {/* Floating Hearts */}
        {floatingHearts.map(h => (
          <div key={h.id} className="fh" style={{ left: `${h.left}%`, fontSize: h.size, '--fdur': `${h.duration}s`, '--fdelay': `${h.delay}s` }}>{h.symbol}</div>
        ))}

        {/* Hero Section */}
        <section className="hero">
          <div className="special-8-badge">
            <Sparkles size={14} color="#e8527a" />
            8 Years Strong
            <Sparkles size={14} color="#e8527a" />
          </div>

          <h1 className="title-main">Forever Starts <span className="title-accent">With You</span></h1>
          <p className="quote">Every day with you is a gift I never want to stop unwrapping.</p>
          <div className="timer-grid">
            {[
              { label: 'Days',    value: timeLeft.days || 0 },
              { label: 'Hours',   value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.mins },
              { label: 'Seconds', value: timeLeft.secs, pulse: true },
            ].map((item, i) => (
              <div key={i} className={`timer-card${item.pulse ? ' pulse' : ''}`}>
                <span className="timer-num">{item.value}</span>
                <span className="timer-label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="divider"><div className="divider-line" /><span className="divider-heart">♥</span><div className="divider-line" /></div>

        {/* Love Letter Section */}
        <section className="letter-section">
          <p className="section-label">A Private Note</p>
          <h2 className="section-title">Message For You</h2>
          <div className="envelope-wrapper">
            <div className="envelope" onClick={() => setIsLetterOpen(true)}>
              <span className="env-icon">✉️</span>
              <p style={{ fontWeight: '700', fontSize: '1.05rem' }}>You have a love letter</p>
              <p style={{ fontSize: '12px', color: '#b89aa8', marginTop: '4px' }}>Click to open and read</p>
            </div>
          </div>
        </section>

        {/* Love Letter Modal Popup */}
        {isLetterOpen && (
          <div className="letter-modal" onClick={() => setIsLetterOpen(false)}>
            <div className="letter-paper" onClick={(e) => e.stopPropagation()}>
              <button className="letter-close" onClick={() => setIsLetterOpen(false)}>✕</button>
              <p style={{ fontStyle: 'italic', color: '#e8527a', marginBottom: '12px', fontWeight: 'bold' }}>To My Favorite Human,</p>
              <p style={{ color: '#4a333c', marginBottom: '12px', fontSize: '0.98rem' }}>
                "Happy 8th Anniversary! I can't believe it's been 8 whole years since we started this journey. Looking back, every single laugh, every small coffee date, and every memory we built holds a special place in my heart."
              </p>
              <p style={{ color: '#4a333c', marginBottom: '18px', fontSize: '0.98rem' }}>
                Thank you for being my rock, my best friend, and my ultimate safe place. Here's to forever and many more chapters together. I love you more than words can say. ❤️
              </p>
              <p style={{ textAlign: 'right', fontStyle: 'italic', color: '#e8527a', fontWeight: 'bold' }}>Forever Yours,</p>
            </div>
          </div>
        )}

        <div className="divider"><div className="divider-line" /><span className="divider-heart">♥</span><div className="divider-line" /></div>

        {/* Timeline */}
        <section className="timeline-section">
          <p className="section-label">Our Story</p>
          <h2 className="section-title">8 Years, 8 Beautiful Chapters</h2>
          <div className="tl-line" />
          {timelineItems.map((item, i) => (
            <div key={i} className="tl-entry">
              <div className="tl-dot" />
              <div className="tl-card">
                <p className="tl-date">{item.date}</p>
                <h3 className="tl-heading">{item.title}</h3>
                <p className="tl-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </section>

        <div className="divider"><div className="divider-line" /><span className="divider-heart">♥</span><div className="divider-line" /></div>

        {/* Love Percentage Meter */}
        <section className="meter-section">
          <p className="section-label">Flame Meter</p>
          <h2 className="section-title">Love Percentage</h2>
          <div className="meter-container">
            <form onSubmit={calculateLove} className="meter-form">
              <input type="text" placeholder="Your Name" className="meter-input" value={name1} onChange={(e) => setNameInput1(e.target.value)} />
              <button type="submit" className="meter-heart-btn" title="Calculate Match">❤️</button>
              <input type="text" placeholder="My Name" className="meter-input" value={name2} onChange={(e) => setNameInput2(e.target.value)} />
            </form>

            {isCalculating && <p className="heart-loader">Calculating Our Bond... 💞</p>}

            {loveResult !== null && (
              <div className="result-display">
                <p className="result-score">{loveResult}%</p>
                <p style={{ fontStyle: 'italic', color: '#f4adc4', marginTop: '5px', fontSize: '1rem', fontWeight: 'bold' }}>
                  {loveResult === 100 ? "Soulmates Bound By Destiny! ♾️" : "An Unbreakable, Perfect Match! 💖"}
                </p>
              </div>
            )}
          </div>
        </section>

        <div className="divider"><div className="divider-line" /><span className="divider-heart">♥</span><div className="divider-line" /></div>

        {/* Love Pop-Quiz Section */}
        <section className="quiz-section">
          <p className="section-label">Fun Trivia</p>
          <h2 className="section-title">The Relationship Quiz</h2>
          <div className="quiz-container">
            {quizQuestions.map((item, qIdx) => {
              const isAnswered = !!selectedAnswers[qIdx];
              return (
                <div key={qIdx} className="quiz-card">
                  <p className="quiz-question">{qIdx + 1}. {item.q}</p>
                  <div className="quiz-options-grid">
                    {item.options.map((option, oIdx) => {
                      const isCurrentSelection = selectedAnswers[qIdx] === option;
                      const isCorrectAnswer = item.correct === option;
                      
                      let optionClass = "";
                      if (isAnswered) {
                        if (isCorrectAnswer) optionClass = "correct";
                        else if (isCurrentSelection) optionClass = "wrong";
                      }

                      return (
                        <button key={oIdx} disabled={isAnswered} onClick={() => handleQuizAnswer(qIdx, option, item.correct)} className={`quiz-opt-btn ${optionClass}`}>
                          {option}
                          {isAnswered && isCorrectAnswer && <CheckCircle2 size={14} />}
                          {isAnswered && isCurrentSelection && !isCorrectAnswer && <AlertCircle size={14} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {Object.keys(selectedAnswers).length === quizQuestions.length && (
              <p style={{ textAlign: 'center', fontWeight: 'bold', color: '#f4adc4', marginTop: '10px', fontSize: '1rem' }}>
                Quiz Completed! You scored {quizScore}/{quizQuestions.length} ❤️
              </p>
            )}
          </div>
        </section>

        <div className="divider"><div className="divider-line" /><span className="divider-heart">♥</span><div className="divider-line" /></div>

        {/* Reasons Why I Love You Section */}
        <section className="reasons-section">
          <p className="section-label">From My Heart</p>
          <h2 className="section-title">Why I Love You</h2>
          <div className="reasons-grid">
            {loveReasons.map((reason, i) => (
              <div key={i} className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-front">
                    <div className="card-icon-container">{reason.icon}</div>
                    <h3>{reason.front}</h3>
                  </div>
                  <div className="flip-back">
                    <p>{reason.back}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider"><div className="divider-line" /><span className="divider-heart">♥</span><div className="divider-line" /></div>

        {/* Photo Gallery Section */}
        <section className="gallery-section">
          <p className="section-label">Our Gallery</p>
          <h2 className="section-title">Captured Memories</h2>
          <div className="gallery-grid">
            {photos.map((photo, i) => (
              <div key={i} className="gallery-item" onClick={() => setActivePhoto(photo)}>
                <img src={photo.src} alt={photo.alt} className="gallery-img" />
              </div>
            ))}
          </div>
        </section>

        {/* Image Lightbox (Popup Viewer) */}
        {activePhoto && (
          <div className="lightbox" onClick={() => setActivePhoto(null)}>
            <img src={activePhoto.src} alt={activePhoto.alt} className="lightbox-img" />
          </div>
        )}

        {/* ── FOOTER SECTION WITH PROPER CREDIT SPACING ── */}
        <footer className="love-note">
          <p className="love-msg">&ldquo;You are my today and all of my tomorrows.&rdquo;</p>
          <p className="love-sub">Made with love &nbsp;♥&nbsp; Always yours</p>
          
          <div style={{ marginTop: '4.5rem', opacity: 0.2, height: '0.5px', background: 'rgba(232,82,122,0.5)', maxWidth: '120px', margin: '4.5rem auto 1.5rem' }} />
          
          <p className="dev-credit">
            Happily Developed For My Bestie by <span style={{ color: '#fff', fontWeight: '700' }}>Devindya Aluthgama</span>
          </p>
        </footer>

      </div>
    </>
  );
}