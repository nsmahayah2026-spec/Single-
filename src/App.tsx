import React, { useState, useEffect } from 'react';
import { 
  Lock, Unlock, Award, Share2, Download, Smartphone, 
  Sparkles, CheckCircle2, AlertCircle, RefreshCw, Home, 
  HelpCircle, Star, Play, ChevronLeft, ShieldCheck, Heart, Volume2, VolumeX, Eye, Layers, Trophy
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Puzzle {
  q: string;
  answers: string[];
  explain: string;
}

const allPuzzles: Record<'easy' | 'medium' | 'hard', Puzzle[]> = {
  easy: [
    {
      q: "شيء كلما أخذتِ منه كبر، ما هو؟",
      answers: ["الحفرة", "حفرة"],
      explain: "الحفرة؛ كلما أخذنا منها ترابًا اتسعت وكبرت."
    },
    {
      q: "أم عندها 4 بنات، وكل بنت لها أخ واحد. كم عدد أولاد الأم؟",
      answers: ["5", "خمسة", "5 أطفال"],
      explain: "خمسة أطفال: أربع بنات وأخ واحد مشترك بينهن."
    },
    {
      q: "في سباق، تجاوزتِ المتسابقة التي في المركز الثاني. بقيتِ في المركز الكام؟",
      answers: ["الثاني", "2", "المركز الثاني"],
      explain: "المركز الثاني؛ لأنكِ أخذتِ مكان المتسابقة التي كانت في المركز الثاني."
    },
    {
      q: "ما هو الشيء الذي يكوي بلا نار ويحرق بلا دخان؟",
      answers: ["الشمس", "الشعور", "الذكريات"],
      explain: "الشمس؛ حرارتها قوية دون نار أو دخان."
    }
  ],
  medium: [
    {
      q: "شيء كلما أخذتِ منه كبر، ما هو؟",
      answers: ["الحفرة", "حفرة"],
      explain: "الحفرة؛ كلما أخذنا منها ترابًا اتسعت وكبرت."
    },
    {
      q: "ما الرقم التالي في السلسلة: 2، 6، 12، 20، 30، ؟",
      answers: ["42"],
      explain: "الإجابة 42؛ الفروق بين الأرقام هي 4 ثم 6 ثم 8 ثم 10، وبعدها 12."
    },
    {
      q: "أم عندها 4 بنات، وكل بنت لها أخ واحد. كم عدد أولاد الأم؟",
      answers: ["5", "خمسة", "5 أطفال"],
      explain: "خمسة أطفال: أربع بنات وأخ واحد مشترك بينهن."
    },
    {
      q: "لديكِ 3 مفاتيح خارج غرفة مغلقة، وداخلها لمبة واحدة. يمكنك دخول الغرفة مرة واحدة فقط. كيف تعرفين أي مفتاح يشغّل اللمبة؟",
      answers: ["المفتاح", "الاول", "الثاني", "حرار"],
      explain: "شغّلي المفتاح الأول دقائق ثم أطفئيه، وشغّلي الثاني، وادخلي الغرفة. اللمبة المضيئة للثاني، والمطفأة الدافئة للأول، والمطفأة الباردة للثالث."
    },
    {
      q: "في سباق، تجاوزتِ المتسابقة التي في المركز الثاني. بقيتِ في المركز الكام؟",
      answers: ["الثاني", "2", "المركز الثاني"],
      explain: "المركز الثاني؛ لأنكِ أخذتِ مكان المتسابقة التي كانت في المركز الثاني."
    },
    {
      q: "معكِ 8 كرات متطابقة، واحدة أثقل من الباقي. ما أقل عدد من الوزنات بميزان كفتين لتحديدها؟",
      answers: ["2", "وزنتان", "وزنتين"],
      explain: "وزنتان: زني 3 مقابل 3. إذا تساوتا فالثقيلة بين الكرتين المتبقيتين وتُحسم بوزنة. وإذا اختلفتا، زني كرتين من الثلاث الأثقل؛ إن تساوتا فالثالثة هي الأثقل، وإلا فالأثقل ظاهرة."
    }
  ],
  hard: [
    {
      q: "شيء كلما أخذتِ منه كبر، ما هو؟",
      answers: ["الحفرة", "حفرة"],
      explain: "الحفرة؛ كلما أخذنا منها ترابًا اتسعت وكبرت."
    },
    {
      q: "ما الرقم التالي في السلسلة: 2، 6، 12، 20، 30، ؟",
      answers: ["42"],
      explain: "الإجابة 42؛ الفروق بين الأرقام هي 4 ثم 6 ثم 8 ثم 10، وبعدها 12."
    },
    {
      q: "أم عندها 4 بنات، وكل بنت لها أخ واحد. كم عدد أولاد الأم؟",
      answers: ["5", "خمسة", "5 أطفال"],
      explain: "خمسة أطفال: أربع بنات وأخ واحد مشترك بينهن."
    },
    {
      q: "لديكِ 3 مفاتيح خارج غرفة مغلقة، وداخلها لمبة واحدة. يمكنك دخول الغرفة مرة واحدة فقط. كيف تعرفين أي مفتاح يشغّل اللمبة؟",
      answers: ["المفتاح", "الاول", "الثاني", "حرار"],
      explain: "شغّلي المفتاح الأول دقائق ثم أطفئيه، وشغّلي الثاني، وادخلي الغرفة. اللمبة المضيئة للثاني، والمطفأة الدافئة للأول، والمطفأة الباردة للثالث."
    },
    {
      q: "في سباق، تجاوزتِ المتسابقة التي في المركز الثاني. بقيتِ في المركز الكام؟",
      answers: ["الثاني", "2", "المركز الثاني"],
      explain: "المركز الثاني؛ لأنكِ أخذتِ مكان المتسابقة التي كانت في المركز الثاني."
    },
    {
      q: "معكِ 8 كرات متطابقة، واحدة أثقل من الباقي. ما أقل عدد من الوزنات بميزان كفتين لتحديدها؟",
      answers: ["2", "وزنتان", "وزنتين"],
      explain: "وزنتان: زني 3 مقابل 3. إذا تساوتا فالثقيلة بين الكرتين المتبقيتين وتُحسم بوزنة. وإذا اختلفتا، زني كرتين من الثلاث الأثقل؛ إن تساوتا فالثالثة هي الأثقل، وإلا فالأثقل ظاهرة."
    },
    {
      q: "ما هو العدد الذي إذا ضربته في نفسه وأضفت إليه مثله أصبح الناتج 30؟",
      answers: ["5", "خمسة"],
      explain: "الإجابة 5؛ لأن (5 × 5) + 5 = 30."
    },
    {
      q: "أنا ابن الماء، وإذا تركتموني في الماء متُّ، فمن أنا؟",
      answers: ["الثلج", "ثلج"],
      explain: "الثلج؛ لأنه مصنوع من الماء، وإذا عاد إلى الماء ذاب ومات."
    }
  ]
};

const playSoundEffect = (type: 'click' | 'success' | 'lock') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'lock') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.setValueAtTime(450, now + 0.1);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (e) {
    // Ignore audio autoplay restrictions
  }
};

export default function App() {
  const [view, setView] = useState<'home' | 'level-select' | 'game' | 'install-guide'>('home');
  
  // Game state
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [score, setScore] = useState<number>(0);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [currentPuzzle, setCurrentPuzzle] = useState<number | null>(null);
  const [answerInput, setAnswerInput] = useState<string>('');
  const [attempted, setAttempted] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null);
  const [bonusState, setBonusState] = useState<'pending' | 'answered'>('pending');
  const [bonusAnswer, setBonusAnswer] = useState<string>('');
  const [bonusFeedback, setBonusFeedback] = useState<string | null>(null);
  const [gameFinished, setGameFinished] = useState<boolean>(false);

  // High Scores stored in localStorage
  const [highScores, setHighScores] = useState<Record<string, number>>({
    easy: 0,
    medium: 0,
    hard: 0
  });

  // Preview Modal State
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);

  // TTS State
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // PWA install prompt event
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    });

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js').catch(() => {});
    }

    // Load high scores
    try {
      const saved = localStorage.getItem('single_mother_high_scores');
      if (saved) {
        setHighScores(JSON.parse(saved));
      }
    } catch (e) {}

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const triggerConfetti = () => {
    playSoundEffect('success');
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffd166', '#9ce8d1', '#ff8fab', '#ffffff']
    });
  };

  const triggerBigConfetti = () => {
    playSoundEffect('success');
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffd166', '#9ce8d1', '#ff8fab']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffd166', '#9ce8d1', '#ff8fab']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleInstallClick = async () => {
    playSoundEffect('click');
    if (installPrompt) {
      installPrompt.prompt();
      const choiceResult = await installPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setInstallPrompt(null);
        setIsInstalled(true);
      }
    } else {
      setView('install-guide');
    }
  };

  const handleShareApp = () => {
    playSoundEffect('click');
    const shareData = {
      title: 'Single Mother — ألعابنا',
      text: 'انضمي إلينا في منصة Single Mother — ألعابنا وتحدّي الألغاز والمسابقات الممتعة!',
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("تم نسخ رابط التطبيق بنجاح! شاركيه الآن مع الأصدقاء عبر واتساب 💜");
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synth.speak(utterance);
  };

  const normalizeText = (str: string) => {
    return str
      .trim()
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/[ىي]/g, 'ي')
      .replace(/[ة]/g, 'ه')
      .replace(/[ًٌٍَُِّْـ]/g, '')
      .replace(/\s+/g, '');
  };

  const startSafeGameWithLevel = (lvl: 'easy' | 'medium' | 'hard') => {
    playSoundEffect('click');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setShowPreviewModal(false);
    setDifficulty(lvl);
    setView('game');
    setScore(0);
    setDone(new Set());
    setCurrentPuzzle(null);
    setAnswerInput('');
    setAttempted(false);
    setFeedback(null);
    setBonusState('pending');
    setBonusAnswer('');
    setBonusFeedback(null);
    setGameFinished(false);
  };

  const openPuzzleModal = (index: number) => {
    if (done.has(index)) return;
    playSoundEffect('lock');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setCurrentPuzzle(index);
    setAttempted(false);
    setAnswerInput('');
    setFeedback(null);

    const currentList = allPuzzles[difficulty];
    setTimeout(() => {
      speakText(currentList[index].q);
    }, 300);
  };

  const checkSafeAnswer = () => {
    if (currentPuzzle === null || attempted) return;
    playSoundEffect('click');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);

    const val = normalizeText(answerInput);
    if (!val) return;

    setAttempted(true);
    let correct = false;
    const currentList = allPuzzles[difficulty];

    if (currentPuzzle === 3 && difficulty === 'medium') {
      correct = val.includes('المفتاح') || val.includes('الاول') || val.includes('الثاني') || val.includes('حرار');
    } else {
      correct = currentList[currentPuzzle].answers.some(a => normalizeText(a) === val || val.includes(normalizeText(a)));
    }

    let newScore = score;
    if (correct) {
      newScore = score + 1;
      setScore(newScore);
      triggerConfetti();
    } else {
      playSoundEffect('click');
    }

    const newDone = new Set(done);
    newDone.add(currentPuzzle);
    setDone(newDone);

    const feedbackMsg = (correct ? "🎉 إجابة صحيحة! حصلتِ على نقطة." : "💡 محاولة جميلة!") + ". " + currentList[currentPuzzle].explain;
    setFeedback({
      correct,
      text: (correct ? "🎉 إجابة صحيحة! حصلتِ على نقطة." : "💡 محاولة جميلة!") + "<br/>" + currentList[currentPuzzle].explain
    });

    speakText(feedbackMsg);
  };

  const checkBonusAnswer = () => {
    if (bonusState === 'answered') return;
    playSoundEffect('click');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    
    const v = normalizeText(bonusAnswer);
    let correct = ['3', 'ثلاث', 'ثلاثه'].includes(v);
    let msg = "";
    let finalScore = score;
    if (correct) {
      finalScore = score + 2;
      setScore(finalScore);
      msg = "ممتاز! إجابة صحيحة، حصلتِ على نقطتين إضافيتين.";
      setBonusFeedback(msg);
      triggerConfetti();
    } else {
      msg = "الإجابة الصحيحة: 3 شموع؛ لأن الشموع التي بقيت مشتعلة ستحترق بالكامل، أما الثلاث المطفأة فستبقى.";
      setBonusFeedback(msg);
      playSoundEffect('click');
    }

    // Save high score
    const currentHigh = highScores[difficulty] || 0;
    if (finalScore > currentHigh) {
      const updated = { ...highScores, [difficulty]: finalScore };
      setHighScores(updated);
      try {
        localStorage.setItem('single_mother_high_scores', JSON.stringify(updated));
      } catch (e) {}
    }

    speakText(msg);
    setBonusState('answered');
    setTimeout(() => {
      setGameFinished(true);
      triggerBigConfetti();
    }, 1500);
  };

  const getShareText = () => {
    const totalPuzzles = allPuzzles[difficulty].length;
    return `✨ شاركتُ في تحدي «افتحي الخزنة» (${difficulty === 'easy' ? 'سهل' : difficulty === 'medium' ? 'متوسط' : 'متقدم'}) عبر منصة Single Mother — ألعابنا وحصلتُ على نتيجة ${score} من ${totalPuzzles + 2} نقطة! 🏆 انضمي إلينا وتحدّي ذكائكِ الآن.`;
  };

  const shareViaWhatsApp = () => {
    playSoundEffect('click');
    const text = getShareText();
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const copyResult = () => {
    playSoundEffect('click');
    navigator.clipboard.writeText(getShareText());
    alert("تم نسخ النتيجة بنجاح! شاركيه الآن عبر واتساب أو وسائل التواصل 💜");
  };

  const currentList = allPuzzles[difficulty];
  const maxScore = currentList.length + 2;

  // Grade / Title calculation
  const getGradeTitle = (s: number, max: number) => {
    const ratio = s / max;
    if (ratio >= 0.9) return { title: "الملكة الذهبية 👑", color: "text-[#ffd166]" };
    if (ratio >= 0.7) return { title: "عبقرية الأسرار 🧠", color: "text-[#9ce8d1]" };
    if (ratio >= 0.5) return { title: "مستكشفة ذكية 🌟", color: "text-[#ff8fab]" };
    return { title: "بطلة التحدي والمثابرة 💪", color: "text-white" };
  };

  const grade = getGradeTitle(score, maxScore);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,#40346b_0,transparent_32%),radial-gradient(circle_at_90%_85%,#4a244f_0,transparent_30%),#15132b] text-[#fff9ee] flex flex-col font-sans selection:bg-[#ffd166] selection:text-[#15132b]">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#15132b]/80 border-b border-white/10 px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => { playSoundEffect('click'); if('speechSynthesis' in window) window.speechSynthesis.cancel(); setView('home'); }}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ffd166] to-[#ff8fab] flex items-center justify-center text-[#15132b] font-black text-xl shadow-md">
            👑
          </div>
          <div>
            <h1 className="font-bold text-lg text-[#ffd166] leading-tight">Single Mother</h1>
            <p className="text-xs text-[#c7c2dc]">ألعابنا وتحديات الذكاء</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleShareApp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#9ce8d1] text-xs font-bold transition border border-[#25D366]/30"
          >
            <Share2 className="w-4 h-4 text-[#25D366]" />
            <span>مشاركة التطبيق</span>
          </button>
          
          {view !== 'home' && (
            <button 
              onClick={() => { playSoundEffect('click'); if('speechSynthesis' in window) window.speechSynthesis.cancel(); setView('home'); }} 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition text-[#fff9ee]"
            >
              <Home className="w-4 h-4" />
              <span>الرئيسية</span>
            </button>
          )}

          {!isInstalled && (
            <button 
              onClick={handleInstallClick} 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#ffd166] to-[#ff8fab] text-[#15132b] text-xs font-black shadow-md hover:opacity-95 transition"
            >
              <Download className="w-4 h-4" />
              <span>تثبيت</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8">
        
        {/* VIEW: HOME DASHBOARD */}
        {view === 'home' && (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#211e40] to-[#2e2652] border border-white/10 p-6 sm:p-10 shadow-2xl">
              <div className="absolute -left-10 -bottom-10 opacity-10 text-9xl">👑</div>
              <div className="relative z-10 max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9ce8d1]/20 text-[#9ce8d1] text-xs font-bold mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> منصة الألعاب الخاصة بالأمهات
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-[#ffd166] mb-4 leading-tight">
                  مساحة للذكاء، الترفيه، والمشاركة 💜
                </h2>
                <p className="text-[#c7c2dc] text-sm sm:text-base leading-relaxed mb-6">
                  استمتعي بأقوى ألغاز الذكاء بمستويات مختلفة (سهل، متوسط، متقدم)، تتبع النقاط والأوسمة الفخرية، مع تأثيرات صوتية واحتفالية. العبي الآن!
                </p>
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={() => { playSoundEffect('click'); setView('level-select'); }}
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ffd166] hover:bg-[#ffe28a] text-[#28203b] font-black shadow-lg transform hover:-translate-y-0.5 transition"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>ابدئي لعبة «افتحي الخزنة»</span>
                  </button>
                  <button 
                    onClick={handleShareApp}
                    className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold shadow-lg transition"
                  >
                    <Share2 className="w-5 h-5" />
                    <span>مشاركة التطبيق مع الأمهات</span>
                  </button>
                  <button 
                    onClick={() => { playSoundEffect('click'); setView('install-guide'); }}
                    className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold border border-white/20 transition"
                  >
                    <Smartphone className="w-5 h-5" />
                    <span>طريقة التثبيت</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Available Games Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#ffd166] flex items-center gap-2">
                  <Star className="w-5 h-5 fill-current" /> الألعاب المتاحة الآن
                </h3>
                <span className="text-xs text-[#9ce8d1] bg-[#9ce8d1]/10 px-3 py-1 rounded-full font-bold">تتبع النقاط والدرجات الفورية</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Game Card: Open The Safe with Difficulty Indicator & High Scores */}
                <div className="group rounded-2xl bg-gradient-to-br from-[#211e40] via-[#241f42] to-[#2e2652] border-2 border-[#ffd166]/40 hover:border-[#ffd166] p-6 shadow-xl hover:shadow-[0_0_35px_rgba(255,209,102,0.35)] transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-4xl p-3 bg-white/5 rounded-2xl border border-white/10 shadow-inner">🔐</span>
                      <span className="px-3 py-1 rounded-full bg-[#9ce8d1]/20 text-[#9ce8d1] text-xs font-bold border border-[#9ce8d1]/30">نظام درجات وأوسمة</span>
                    </div>

                    {/* Difficulty & High Scores */}
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-xs">
                        <span className="text-[#c7c2dc]">مستوى التحدي:</span>
                        <div className="flex items-center gap-1 text-[#ffd166]">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <Star className="w-3.5 h-3.5 text-white/30" />
                          <Star className="w-3.5 h-3.5 text-white/30" />
                          <span className="mr-1.5 font-bold text-white text-[11px]">(3 مستويات)</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between bg-white/5 px-3 py-2 rounded-xl border border-white/10 text-xs">
                        <span className="text-[#c7c2dc] flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-[#ffd166]" /> أفضل نتيجة مسجلة:</span>
                        <span className="font-black text-[#ffd166]">
                          {Math.max(...Object.values(highScores))} نقطة
                        </span>
                      </div>
                    </div>

                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-[#ffd166] transition">افتحي الخزنة</h4>
                    <p className="text-sm text-[#c7c2dc] leading-relaxed mb-6">
                      اختاري مستواكِ، احصلي على عدد الدرجات والأوسمة الفخرية عند الفوز مع قراءة صوتية وتأثيرات تفاعلية!
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-2 flex-wrap">
                    <button 
                      onClick={() => { playSoundEffect('click'); setShowPreviewModal(true); }}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition border border-white/15"
                    >
                      <Eye className="w-4 h-4 text-[#ffd166]" />
                      <span>معاينة سريعة</span>
                    </button>
                    <button 
                      onClick={() => { playSoundEffect('click'); setView('level-select'); }}
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ffd166] to-[#ffbb3b] text-[#15132b] font-black text-sm hover:opacity-95 transition shadow-lg"
                    >
                      <span>اختاري المستوى</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Coming Soon Games Section */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#ff8fab]" /> ألعاب قادمة قريبًا
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                
                <div className="rounded-2xl bg-[#211e40]/60 border border-white/5 p-5 opacity-80">
                  <div className="text-3xl mb-3">🧩</div>
                  <h4 className="font-bold text-white mb-1">تحدي الذاكرة العائلية</h4>
                  <p className="text-xs text-[#c7c2dc] mb-3">لعبة مطابقة الرموز والذكريات الجميلة لتنشيط الذاكرة.</p>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/5 text-xs text-[#c7c2dc] font-semibold">قريباً</span>
                </div>

                <div className="rounded-2xl bg-[#211e40]/60 border border-white/5 p-5 opacity-80">
                  <div className="text-3xl mb-3">💡</div>
                  <h4 className="font-bold text-white mb-1">ألغاز الأمهات السريعة</h4>
                  <p className="text-xs text-[#c7c2dc] mb-3">مسابقات خفيفة وسريعة في شتى مجالات الذكاء والمعرفة.</p>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/5 text-xs text-[#c7c2dc] font-semibold">قريباً</span>
                </div>

                <div className="rounded-2xl bg-[#211e40]/60 border border-white/5 p-5 opacity-80">
                  <div className="text-3xl mb-3">🎯</div>
                  <h4 className="font-bold text-white mb-1">الميزانية الذكية</h4>
                  <p className="text-xs text-[#c7c2dc] mb-3">لعبة محاكاة تفاعلية لتخطيط وإدارة مصروف البيت بحكمة.</p>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/5 text-xs text-[#c7c2dc] font-semibold">قريباً</span>
                </div>

              </div>
            </div>

            {/* Privacy Notice */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#9ce8d1] shrink-0 mt-0.5" />
              <div className="text-xs text-[#c7c2dc] leading-relaxed">
                <span className="font-bold text-white block mb-1">خصوصيتكِ محمية تمامًا:</span>
                جميع النقاط والدرجات والنتائج تحفظ محليًا على جهازكِ فقط. استمتعي بالألغاز والمؤثرات الصوتية بكل حرية وأمان!
              </div>
            </div>
          </div>
        )}

        {/* VIEW: LEVEL SELECTION */}
        {view === 'level-select' && (
          <div className="space-y-6 animate-fade-in max-w-xl mx-auto py-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h2 className="text-2xl font-black text-[#ffd166] flex items-center gap-2">
                <Layers className="w-6 h-6" /> اختاري مستوى التحدي
              </h2>
              <button 
                onClick={() => { playSoundEffect('click'); setView('home'); }}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition"
              >
                الرئيسية
              </button>
            </div>

            <div className="space-y-4">
              {/* Easy Level */}
              <button 
                onClick={() => startSafeGameWithLevel('easy')}
                className="w-full text-right rounded-2xl bg-gradient-to-r from-[#211e40] to-[#2c2447] border border-white/15 hover:border-[#9ce8d1] p-5 shadow-xl transition-all duration-300 group flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#9ce8d1]/20 text-[#9ce8d1] text-xs font-bold">مستوى سهل</span>
                    <span className="text-xs text-[#c7c2dc]">⭐ (4 أقفال) • أفضل: {highScores.easy || 0} درجات</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#9ce8d1] transition">التحدي الخفيف والسريع</h3>
                  <p className="text-xs text-[#c7c2dc]">4 أقفال بألغاز خفيفة وممتعة مناسبة لجلسة سريعة.</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#9ce8d1] group-hover:bg-[#9ce8d1] group-hover:text-[#15132b] transition font-black">
                  ▶
                </div>
              </button>

              {/* Medium Level */}
              <button 
                onClick={() => startSafeGameWithLevel('medium')}
                className="w-full text-right rounded-2xl bg-gradient-to-r from-[#211e40] to-[#362b59] border border-[#ffd166]/40 hover:border-[#ffd166] p-5 shadow-xl transition-all duration-300 group flex items-center justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 bg-[#ffd166] text-[#15132b] text-[10px] font-black px-3 py-0.5 rounded-br-lg">
                  الأكثر شعبية
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 mt-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ffd166]/20 text-[#ffd166] text-xs font-bold">مستوى متوسط</span>
                    <span className="text-xs text-[#c7c2dc]">⭐⭐⭐ (6 أقفال) • أفضل: {highScores.medium || 0} درجات</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#ffd166] transition">التحدي الكلاسيكي</h3>
                  <p className="text-xs text-[#c7c2dc]">6 أقفال متنوعة مع السؤال النهائي المثير لتحدي الذكاء.</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#ffd166] group-hover:bg-[#ffd166] group-hover:text-[#15132b] transition font-black">
                  ▶
                </div>
              </button>

              {/* Hard Level */}
              <button 
                onClick={() => startSafeGameWithLevel('hard')}
                className="w-full text-right rounded-2xl bg-gradient-to-r from-[#211e40] to-[#452345] border border-white/15 hover:border-[#ff8fab] p-5 shadow-xl transition-all duration-300 group flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ff8fab]/20 text-[#ff8fab] text-xs font-bold">مستوى متقدم</span>
                    <span className="text-xs text-[#c7c2dc]">⭐⭐⭐⭐⭐ (8 أقفال) • أفضل: {highScores.hard || 0} درجات</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#ff8fab] transition">تحدي الخبراء</h3>
                  <p className="text-xs text-[#c7c2dc]">8 أقفال عميقة وألغاز فائقة الذكاء لمحبي التحدي الحقيقي.</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#ff8fab] group-hover:bg-[#ff8fab] group-hover:text-[#15132b] transition font-black">
                  ▶
                </div>
              </button>
            </div>
          </div>
        )}

        {/* PREVIEW MODAL */}
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#211e40] border border-[#ffd166]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-[#ffd166] font-bold text-lg">
                  <span>🔐</span>
                  <span>معاينة لعبة: افتحي الخزنة</span>
                </div>
                <button 
                  onClick={() => { playSoundEffect('click'); setShowPreviewModal(false); }}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-sm text-[#c7c2dc] leading-relaxed">
                <p>
                  مرحبًا بكِ في <b className="text-[#ffd166]">«افتحي الخزنة»</b>، التحدي الأجمل لتنشيط العقل ومشاركة المرح!
                </p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <Sparkles className="w-4 h-4 text-[#ffd166]" /> نظام الدرجات والأوسمة:
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#c7c2dc]">
                    <li>تجميع الدرجات لكل قفل يتم فتحه بنجاح.</li>
                    <li>أوسمة وألقاب فخرية تلقائية بناءً على عدد درجاتكِ (الملكة الذهبية، عبقرية الأسرار، مستكشفة ذكية).</li>
                    <li>حفظ تلقائي لأفضل نتيجة مسجلة لكل مستوى على جهازكِ.</li>
                  </ul>
                </div>
                <p className="text-xs text-[#9ce8d1]">
                  💡 النتائج والدرجات محفوظة محليًا بكل أمان!
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button 
                  onClick={() => { playSoundEffect('click'); setShowPreviewModal(false); }}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
                >
                  إغلاق
                </button>
                <button 
                  onClick={() => { setShowPreviewModal(false); setView('level-select'); }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#ffd166] hover:bg-[#ffe28a] text-[#28203b] font-black text-xs transition shadow-md"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>اخترِي المستوى</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: INSTALL GUIDE */}
        {view === 'install-guide' && (
          <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#ffd166] flex items-center gap-2">
                <Smartphone className="w-6 h-6" /> دليل تثبيت التطبيق على هاتفكِ
              </h2>
              <button 
                onClick={() => { playSoundEffect('click'); setView('home'); }} 
                className="px-4 py-2 rounded-lg bg-white/10 text-xs font-bold hover:bg-white/20 transition"
              >
                العودة للرئيسية
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-[#211e40] border border-white/10 p-6">
                <h3 className="text-lg font-bold text-[#9ce8d1] mb-3 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#9ce8d1]/20 flex items-center justify-center text-xs">1</span>
                  تثبيت على أجهزة Android (جوجل كروم)
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#c7c2dc] leading-relaxed">
                  <li>افتحي الرابط في متصفح Google Chrome على هاتفكِ.</li>
                  <li>اضغطي على قائمة الخيارات (النقاط الثلاث الرأسية <b>⋮</b> في أعلى اليمين أو اليسار).</li>
                  <li>اخترِ من القائمة <b className="text-white">«تثبيت التطبيق»</b> أو <b className="text-white">«إضافة إلى الشاشة الرئيسية»</b> (Add to Home screen).</li>
                  <li>اضغطي على <b className="text-white">تثبيت</b>، وستظهر أيقونة التطبيق مباشرة على شاشة هاتفكِ كأي تطبيق حقيقي!</li>
                </ol>
              </div>

              <div className="rounded-2xl bg-[#211e40] border border-white/10 p-6">
                <h3 className="text-lg font-bold text-[#ff8fab] mb-3 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#ff8fab]/20 flex items-center justify-center text-xs">2</span>
                  تثبيت على أجهزة iPhone / iPad (سفاري)
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[#c7c2dc] leading-relaxed">
                  <li>افتحي الرابط في متصفح Safari على جهازكِ.</li>
                  <li>اضغطي على زر المشاركة <b className="text-white">«مشاركة / Share»</b> في شريط المتصفح السفلي.</li>
                  <li>اسحبِي لأسفل القائمة واختارِي <b className="text-white">«إضافة إلى الشاشة الرئيسية»</b> (Add to Home Screen).</li>
                  <li>اضغطي <b className="text-white">إضافة</b> في الأعلى، ليتم تثبيت التطبيق وتظهر أيقونته المميزة لديكِ.</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: THE GAME (OPEN THE SAFE) */}
        {view === 'game' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Game Header */}
            <div className="rounded-2xl bg-[#211e40] border border-white/10 p-5 shadow-xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🔐</span>
                  <div>
                    <h2 className="text-xl font-black text-[#ffd166]">
                      افتحي الخزنة ({difficulty === 'easy' ? 'سهل' : difficulty === 'medium' ? 'متوسط' : 'متقدم'})
                    </h2>
                    <p className="text-xs text-[#c7c2dc]">اختاري قفلًا، استمعي للّغز، واجمعي الدرجات</p>
                  </div>
                </div>
                <button 
                  onClick={() => { playSoundEffect('click'); if('speechSynthesis' in window) window.speechSynthesis.cancel(); setView('home'); }} 
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition"
                >
                  إنهاء اللعبة
                </button>
              </div>

              {/* Score & Progress */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-sm font-bold">
                <span className="text-[#9ce8d1] flex items-center gap-1.5">
                  ⭐ مجموع الدرجات: <b className="text-lg text-[#ffd166]">{score}</b> / {maxScore}
                </span>
                <span className="text-[#c7c2dc]">🔓 الأقفال المفتوحة: {done.size} / {currentList.length}</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#9ce8d1] to-[#ffd166] h-full transition-all duration-500" 
                  style={{ width: `${(done.size / currentList.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* If all puzzles done, show Bonus Question or Final Result */}
            {done.size === currentList.length && bonusState === 'pending' && (
              <div className="rounded-3xl bg-gradient-to-br from-[#29224d] to-[#1f1a3a] border border-[#ffd166]/30 p-6 sm:p-8 shadow-2xl animate-fade-in space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#ffd166] text-sm font-bold">
                    <Sparkles className="w-4 h-4" /> القفل الأخير — نقطتان إضافيتان للدرجات الكلية
                  </div>
                  <button 
                    onClick={() => { playSoundEffect('click'); speakText("معك عشر شموع مشتعلة، أطفأت ثلاث منها. بعد فترة، كم شمعة ستتبقى؟"); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      isSpeaking ? 'bg-[#ff8fab] text-[#15132b]' : 'bg-white/10 hover:bg-white/20 text-[#ffd166]'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isSpeaking ? 'إيقاف الصوت' : 'استمع للسؤال'}</span>
                  </button>
                </div>
                <h3 className="text-2xl font-black text-white">السؤال النهائي</h3>
                <p className="text-base sm:text-lg text-[#c7c2dc] leading-relaxed">
                  معكِ 10 شموع مشتعلة، أطفأتِ 3 منها. بعد فترة، كم شمعة ستتبقى؟
                </p>
                <div className="flex gap-2 flex-wrap pt-2">
                  <input 
                    type="text" 
                    value={bonusAnswer} 
                    onChange={(e) => setBonusAnswer(e.target.value)}
                    placeholder="كم شمعة؟"
                    className="flex-1 min-w-[200px] bg-[#17152f] border border-white/20 rounded-xl px-4 py-3 text-white text-base outline-none focus:border-[#ffd166]"
                  />
                  <button 
                    onClick={checkBonusAnswer}
                    className="px-6 py-3 rounded-xl bg-[#ffd166] hover:bg-[#ffe28a] text-[#28203b] font-black transition"
                  >
                    إرسال الإجابة
                  </button>
                </div>
                {bonusFeedback && (
                  <div className="p-4 rounded-xl bg-[#17152f] text-[#9ce8d1] text-sm leading-relaxed border border-white/10">
                    {bonusFeedback}
                  </div>
                )}
              </div>
            )}

            {/* Game Finished Result Screen */}
            {gameFinished && (
              <div className="rounded-3xl bg-[#211e40] border border-[#ffd166]/40 p-8 text-center space-y-6 shadow-2xl animate-fade-in">
                <div className="text-6xl mb-2 animate-bounce">🏆</div>
                <h3 className="text-3xl font-black text-[#ffd166]">أحسنتِ يا ملكة فك الشفرات!</h3>
                
                <div className="py-3 px-4 rounded-2xl bg-white/5 border border-white/10 max-w-sm mx-auto space-y-2">
                  <div className="text-sm text-[#c7c2dc]">النتيجة النهائية:</div>
                  <div className="text-4xl font-black text-[#ffd166]">{score} <span className="text-base font-normal text-white/60">من {maxScore}</span></div>
                  <div className={`text-base font-bold ${grade.color}`}>الوسام الفخري: {grade.title}</div>
                </div>

                <p className="text-sm text-[#c7c2dc] max-w-md mx-auto leading-relaxed">
                  تم حفظ درجاتكِ في سجل أفضل نتيجة مسجلة على الجهاز! شاركي إنجازكِ الآن مع الصديقات عبر واتساب.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                  <button 
                    onClick={shareViaWhatsApp}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black shadow-lg transition"
                  >
                    <Share2 className="w-5 h-5" />
                    <span>مشاركة عبر واتساب</span>
                  </button>
                  <button 
                    onClick={copyResult}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/25 text-white font-bold transition border border-white/20"
                  >
                    <Award className="w-5 h-5" />
                    <span>نسخ النتيجة</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-center gap-4">
                  <button 
                    onClick={() => setView('level-select')}
                    className="flex items-center gap-2 text-sm text-[#ffd166] hover:underline font-bold"
                  >
                    <RefreshCw className="w-4 h-4" /> اختيار مستوى آخر
                  </button>
                  <span className="text-white/20">•</span>
                  <button 
                    onClick={() => { playSoundEffect('click'); setView('home'); }}
                    className="flex items-center gap-2 text-sm text-[#c7c2dc] hover:underline font-bold"
                  >
                    <Home className="w-4 h-4" /> العودة للرئيسية
                  </button>
                </div>
              </div>
            )}

            {/* Grid of locks */}
            {(!gameFinished && (done.size < currentList.length || bonusState === 'answered')) && (
              <div className="space-y-6">
                {currentPuzzle === null ? (
                  <div className="rounded-3xl bg-[#211e40] border border-white/10 p-6 shadow-xl">
                    <h3 className="text-center font-bold text-lg text-[#ffd166] mb-2">اخترِي قفلًا للبدء</h3>
                    <p className="text-center text-xs text-[#c7c2dc] mb-6">كل رقم يخفي لغزًا ذكيًا ونقطة درجات جديدة… استمعي وحلّي!</p>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {currentList.map((_, idx) => {
                        const isOpen = done.has(idx);
                        return (
                          <button
                            key={idx}
                            disabled={isOpen}
                            onClick={() => openPuzzleModal(idx)}
                            className={`rounded-2xl border p-5 flex flex-col items-center justify-center min-h-[110px] transition-all duration-300 shadow-md ${
                              isOpen 
                                ? 'bg-white/5 border-white/5 opacity-40 cursor-default' 
                                : 'bg-gradient-to-br from-[#39315f] to-[#242143] border-white/20 hover:border-[#ffd166] hover:-translate-y-1'
                            }`}
                          >
                            <span className="text-3xl mb-1">{isOpen ? '🔓' : '🔐'}</span>
                            <span className="text-lg font-black text-[#ffd166]">القفل {idx + 1}</span>
                            <span className="text-xs text-[#c7c2dc] mt-1">{isOpen ? 'مفتوح (مكتسب)' : 'نقطة واحدة'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* Active Puzzle Solver Card */
                  <div className="rounded-3xl bg-[#211e40] border border-[#ffd166]/30 p-6 sm:p-8 shadow-2xl space-y-6 animate-fade-in">
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <span className="px-3 py-1 rounded-full bg-[#ffd166]/10 text-[#ffd166] text-xs font-bold">
                        🔐 القفل رقم {currentPuzzle + 1} (درجة واحدة)
                      </span>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => { playSoundEffect('click'); speakText(currentList[currentPuzzle].q); }}
                          className={`flex items-center gap-1.5 px-3 py.5 rounded-lg text-xs font-bold transition ${
                            isSpeaking ? 'bg-[#ff8fab] text-[#15132b]' : 'bg-[#ffd166]/20 hover:bg-[#ffd166]/30 text-[#ffd166]'
                          }`}
                        >
                          {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          <span>{isSpeaking ? 'إيقاف الصوت' : 'استمع للغز 🔊'}</span>
                        </button>
                        <button 
                          onClick={() => { playSoundEffect('click'); if('speechSynthesis' in window) window.speechSynthesis.cancel(); setIsSpeaking(false); setCurrentPuzzle(null); }}
                          className="text-xs text-[#c7c2dc] hover:text-white underline font-bold"
                        >
                          العودة للأقفال
                        </button>
                      </div>
                    </div>

                    <div className="text-xl sm:text-2xl font-bold text-white leading-relaxed flex items-start justify-between gap-4">
                      <span>{currentList[currentPuzzle].q}</span>
                    </div>

                    {!attempted ? (
                      <div className="space-y-4">
                        <div className="flex gap-2 flex-wrap">
                          <input 
                            type="text" 
                            value={answerInput}
                            onChange={(e) => setAnswerInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && checkSafeAnswer()}
                            placeholder="اكتبي إجابتك هنا..."
                            autoFocus
                            className="flex-1 min-w-[200px] bg-[#17152f] border border-white/30 rounded-xl px-4 py-3.5 text-white text-base outline-none focus:border-[#ffd166]"
                          />
                          <button 
                            onClick={checkSafeAnswer}
                            className="px-6 py-3.5 rounded-xl bg-[#ffd166] hover:bg-[#ffe28a] text-[#28203b] font-black transition shadow-md"
                          >
                            تحقّق من الإجابة
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div 
                          className={`p-4 rounded-xl border text-sm sm:text-base leading-relaxed ${
                            feedback?.correct 
                              ? 'bg-[#9ce8d1]/10 border-[#9ce8d1]/30 text-[#9ce8d1]' 
                              : 'bg-[#ff8fab]/10 border-[#ff8fab]/30 text-[#ff8fab]'
                          }`}
                          dangerouslySetInnerHTML={{ __html: feedback?.text || '' }}
                        ></div>
                        <button 
                          onClick={() => { playSoundEffect('click'); if('speechSynthesis' in window) window.speechSynthesis.cancel(); setIsSpeaking(false); setCurrentPuzzle(null); }}
                          className="px-6 py-3 rounded-xl bg-[#ffd166] text-[#28203b] font-black text-sm hover:bg-[#ffe28a] transition shadow-md"
                        >
                          {done.size === currentList.length ? 'الانتقال للسؤال النهائي ✨' : 'العودة لاختيار قفل آخر 🔓'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-[#c7c2dc] border-t border-white/5 mt-auto">
        <p>Single Mother Games • مساحة تفاعلية للأمهات بكل الحب 💜</p>
      </footer>

    </div>
  );
}
