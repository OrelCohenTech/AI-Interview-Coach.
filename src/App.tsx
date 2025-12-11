import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, 
  Target, 
  ChevronLeft, 
  Play, 
  CheckCircle2, 
  BarChart3, 
  User, 
  Briefcase,
  Code2,
  Mic
} from 'lucide-react';

// ייבוא הקונטקסט - תיקון: החזרת הסיומת .tsx במפורש לפתרון בעיות Resolve
import { AIProvider, useAI } from './AIContext.tsx'; 

// רכיב ראשי
const App = () => {
  const [currentScreen, setCurrentScreen] = useState('landing');
  
  // --- רכיב 1: דף נחיתה ---
  const LandingPage = () => (
    <div className="min-h-screen bg-white text-slate-900"> 
      <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-2xl font-bold text-indigo-600">
          <Brain className="w-8 h-8" />
          <span>AI Interviewer</span>
        </div>
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-full font-medium text-white transition-all"
        >
          כניסה למערכת
        </button>
      </nav>

      <div className="flex flex-col items-center text-center mt-20 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-slate-900">
          להתקבל לעבודה הראשונה שלך
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
          המאמן האישי שלך לראיונות עבודה. תרגל שאלות אמיתיות וקבל משוב מיידי מבינה מלאכותית.
        </p>
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="group bg-indigo-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:shadow-xl hover:shadow-indigo-300 transition-all flex items-center gap-2"
        >
          התחל אימון עכשיו
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  // --- רכיב 2: דאשבורד ---
  const Dashboard = () => (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="md:mr-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">שלום, משתמש 👋</h2>
            <p className="text-slate-500">מוכן לראיון הבא שלך?</p>
          </div>
        </header>

        <div className="bg-gradient-to-l from-indigo-600 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">התחל ראיון חדש</h3>
            <p className="text-indigo-100 mb-6 max-w-md">
              בחר תפקיד ורמת קושי והתחל סימולציה.
            </p>
            <button 
              onClick={() => setCurrentScreen('setup')}
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition-colors flex items-center gap-2"
            >
              <Play size={20} />
              צור סימולציה
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // --- רכיב 3: הגדרות ראיון ---
  const SetupInterview = () => {
    const { startInterview } = useAI(); 
    const [selectedRole, setSelectedRole] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('Junior'); 

    const handleStart = async () => {
      if (selectedRole && selectedLevel) {
        await startInterview(selectedRole, selectedLevel); 
        setCurrentScreen('interview');
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
          <button 
            onClick={() => setCurrentScreen('dashboard')}
            className="text-slate-400 hover:text-slate-600 flex items-center gap-1 mb-6"
          >
            חזרה לדאשבורד
          </button>
          
          <h2 className="text-3xl font-bold text-slate-800 mb-2">הגדרת הראיון</h2>
          
          <div className="space-y-6 mt-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">תפקיד מבוקש</label>
              <div className="grid grid-cols-2 gap-4">
                {['Frontend Developer', 'Backend Developer', 'Full Stack', 'UX/UI Designer'].map((role) => (
                  <div 
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRole === role 
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                      : 'border-slate-200 hover:border-indigo-200'
                    }`}
                  >
                    <div className="font-bold">{role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">רמת ניסיון</label>
              <select 
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="Junior">Junior (0-2 שנים)</option>
                <option value="Mid-Level">Mid-Level (2-5 שנים)</option>
                <option value="Senior">Senior (5+ שנים)</option>
              </select>
            </div>

            <button 
              onClick={handleStart}
              disabled={!selectedRole}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 mt-8 ${
                selectedRole 
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Brain size={20} />
              התחל ראיון עכשיו
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --- רכיב 4: חדר הראיון ---
  const InterviewRoom = () => {
    const { messages, isLoading, sendMessage } = useAI(); 
    const [input, setInput] = useState('');
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
      if (input.trim()) {
        sendMessage(input); 
        setInput('');
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && !isLoading) {
        handleSend();
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col h-screen">
        <header className="bg-white border-b border-slate-200 p-4 px-6 flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-2 rounded-lg">
              <Brain className="text-indigo-600 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">חדר הראיון</h3>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                אונליין
              </div>
            </div>
          </div>
          <button 
            onClick={() => setCurrentScreen('dashboard')}
            className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            סיים ראיון
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 max-w-3xl ${msg.sender === 'user' ? 'mr-auto flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ${
                msg.sender === 'user' ? 'bg-slate-200' : 'bg-indigo-600'
              }`}>
                {msg.sender === 'ai' ? <Brain className="text-white w-6 h-6" /> : <User className="text-slate-500 w-6 h-6" />}
              </div>
              <div className="space-y-2">
                <div className={`p-5 rounded-2xl shadow-sm border ${
                  msg.sender === 'ai' 
                    ? 'bg-white rounded-tr-none border-slate-100 text-slate-800' 
                    : 'bg-indigo-600 rounded-tl-none text-white'
                } leading-relaxed`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4 max-w-3xl">
               <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 shadow-md">
                <Brain className="text-white w-6 h-6" />
              </div>
              <div className="bg-white p-5 rounded-2xl rounded-tr-none shadow-sm border border-slate-100 text-slate-800 leading-relaxed flex items-center gap-2">
                <span>המראיין מקליד...</span>
                <div className="animate-pulse w-2 h-2 bg-indigo-400 rounded-full" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="bg-white p-4 border-t border-slate-200">
          <div className="max-w-4xl mx-auto flex">
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder={isLoading ? "אנא המתן..." : "הקלד את התשובה שלך..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                className="w-full bg-slate-100 border-0 rounded-xl px-4 py-3 pr-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all disabled:opacity-50"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 transition-colors disabled:bg-slate-400"
                style={{ left: '12px' }}
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <AIProvider> 
      <div dir="rtl" className="font-sans">
        {currentScreen === 'landing' && <LandingPage />}
        {currentScreen === 'dashboard' && <Dashboard />}
        {currentScreen === 'setup' && <SetupInterview />}
        {currentScreen === 'interview' && <InterviewRoom />}
      </div>
    </AIProvider>
  );
};

export default App;