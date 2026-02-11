import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, BookOpen, Calculator, PenTool, BrainCircuit, 
  ChevronRight, CheckCircle, RotateCcw, Eraser, Play, XCircle, Trophy, Timer
} from 'lucide-react';

// === HELPER 1: DRAWING CANVAS (Unchanged) ===
const DrawingCanvas = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const contextRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth * 2;
    canvas.height = parent.clientHeight * 2;
    canvas.style.width = `${parent.clientWidth}px`;
    canvas.style.height = `${parent.clientHeight}px`;

    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    ctx.lineCap = "round";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 3;
    contextRef.current = ctx;
  }, []);

  const startDrawing = ({ nativeEvent }) => {
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.beginPath();
    contextRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const finishDrawing = () => {
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const draw = ({ nativeEvent }) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.lineTo(offsetX, offsetY);
    contextRef.current.stroke();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="flex-1 relative bg-white rounded-2xl border-2 border-slate-200 shadow-inner overflow-hidden cursor-crosshair h-full">
      <div className="absolute top-3 left-3 z-10 bg-slate-100/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-500 flex items-center gap-2 pointer-events-none select-none">
        <PenTool size={12} /> Rough Paint Space
      </div>
      <button onClick={clearCanvas} className="absolute top-3 right-3 z-10 p-2 bg-red-50 text-red-500 rounded-full hover:bg-red-100 transition shadow-sm" title="Clear Board">
        <Eraser size={16} />
      </button>
      <canvas
        onMouseDown={startDrawing}
        onMouseUp={finishDrawing}
        onMouseMove={draw}
        onMouseLeave={finishDrawing}
        ref={canvasRef}
        className="w-full h-full touch-none"
      />
    </div>
  );
};

// === HELPER 2: VIDEO PLAYER PLACEHOLDER ===
const VideoPlayer = () => (
  <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer border-4 border-slate-800">
    {/* Placeholder for 3D Animation Video Source */}
    <img 
      src="https://img.freepik.com/free-photo/3d-render-train-traveling-high-speed_1048-6468.jpg?w=1380&t=st=1707151000~exp=1707151600~hmac=fake_hash" 
      alt="3D Explanation" 
      className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
    />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-20 h-20 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.6)] group-hover:scale-110 transition-transform">
        <Play size={32} className="text-white fill-current ml-1" />
      </div>
    </div>
    <div className="absolute bottom-4 left-4 right-4">
      <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
        <div className="h-full w-1/3 bg-cyan-500"></div>
      </div>
      <div className="flex justify-between text-xs font-bold text-slate-300 mt-2">
        <span>01:45 / 05:00</span>
        <span>HD 1080p</span>
      </div>
    </div>
  </div>
);

// === MAIN COMPONENT ===
const TopicPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('explanation');

  // --- QUIZ STATE ---
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null); // null, true, false
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  // --- MOCK DATA ---
  const topicData = {
    title: topicId ? topicId.replace('-', ' ').toUpperCase() : "TOPIC",
    // EXPANDED EXAMPLES WITH STEPS
    examples: [
      { 
        q: "A car travels 100km in 2 hours. Find the speed.", 
        a: "50 km/hr",
        steps: [
          "Step 1: Identify Distance (D) = 100km",
          "Step 2: Identify Time (T) = 2 hours",
          "Step 3: Formula S = D / T",
          "Step 4: S = 100 / 2 = 50 km/hr"
        ]
      },
      { 
        q: "A train covers 60 miles in 90 minutes. Speed in mph?", 
        a: "40 mph",
        steps: [
          "Step 1: Convert minutes to hours. 90 mins = 1.5 hours",
          "Step 2: Distance = 60 miles",
          "Step 3: S = 60 / 1.5",
          "Step 4: S = 40 mph"
        ]
      },
    ],
    // REAL QUIZ DATA
    quiz: [
      {
        id: 1,
        question: "A train 240m long passes a pole in 24 seconds. What is the speed of the train?",
        options: ["10 m/s", "20 m/s", "30 m/s", "15 m/s"],
        correct: 0 // Index of correct answer (10 m/s)
      },
      {
        id: 2,
        question: "If a person walks at 14 km/hr instead of 10 km/hr, he would have walked 20 km more. The actual distance travelled by him is:",
        options: ["50 km", "56 km", "70 km", "80 km"],
        correct: 0 // 50 km
      },
      {
        id: 3,
        question: "A train moving at speed of 90 km/hr crosses a bridge in 36 seconds. The length of the train is 100 meters. What is the length of the bridge?",
        options: ["800 m", "900 m", "500 m", "200 m"],
        correct: 0 // 800 m
      }
    ]
  };

  // --- QUIZ LOGIC ---
  useEffect(() => {
    if (activeTab === 'quiz' && !quizFinished && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      handleNextQuestion(); // Auto skip on timeout
    }
  }, [activeTab, timeLeft, quizFinished]);

  const handleOptionClick = (index) => {
    if (selectedOption !== null) return; // Prevent re-clicking
    setSelectedOption(index);
    
    const correctIndex = topicData.quiz[currentQIndex].correct;
    if (index === correctIndex) {
      setIsCorrect(true);
      setScore(score + 1);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < topicData.quiz.length) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setTimeLeft(60); // Reset Timer
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setQuizFinished(false);
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setTimeLeft(60);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      
      {/* === SIDEBAR === */}
      <div className="w-20 md:w-28 bg-slate-900 text-white flex flex-col items-center py-6 z-30 shadow-2xl shrink-0">
        <button onClick={() => navigate('/')} className="mb-10 p-3 bg-white/10 rounded-full hover:bg-white/20 transition">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1 flex items-center justify-center">
          <h1 className="rotate-180 text-4xl md:text-6xl font-black tracking-widest uppercase whitespace-nowrap opacity-20 select-none" style={{ writingMode: 'vertical-rl' }}>
            {topicData.title}
          </h1>
        </div>
      </div>

      {/* === MAIN CONTENT === */}
      <div className="flex-1 flex flex-col h-full relative">
        
        {/* HEADER TABS */}
        <div className="flex h-24 bg-white shadow-md z-20 border-b border-slate-200">
          {['explanation', 'examples', 'quiz'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                relative overflow-hidden transition-all duration-700 ease-in-out flex items-center justify-center border-r border-slate-100
                ${activeTab === tab ? 'flex-[4] bg-' + (tab === 'explanation' ? 'cyan' : tab === 'examples' ? 'indigo' : 'emerald') + '-50' : 'flex-[1] bg-white hover:bg-slate-50'}
              `}
            >
              <div className={`flex items-center gap-4 transition-transform duration-500 ${activeTab === tab ? 'scale-100' : 'scale-75 opacity-50'}`}>
                 <div className={`p-3 rounded-2xl ${
                   activeTab === tab 
                   ? (tab === 'explanation' ? 'bg-cyan-500 shadow-cyan-500/30' : tab === 'examples' ? 'bg-indigo-500 shadow-indigo-500/30' : 'bg-emerald-500 shadow-emerald-500/30') + ' text-white shadow-lg' 
                   : 'bg-slate-100 text-slate-400'
                 }`}>
                   {tab === 'explanation' ? <BookOpen size={28} /> : tab === 'examples' ? <Calculator size={28} /> : <BrainCircuit size={28} />}
                 </div>
                 {activeTab === tab && (
                   <div className="text-left animate-in fade-in slide-in-from-left-4 duration-500 whitespace-nowrap">
                     <span className={`block text-xs font-bold uppercase tracking-wider ${tab === 'explanation' ? 'text-cyan-600' : tab === 'examples' ? 'text-indigo-600' : 'text-emerald-600'}`}>
                       {tab === 'explanation' ? 'Watch & Learn' : tab === 'examples' ? 'Practice' : 'Test Yourself'}
                     </span>
                     <span className="block text-2xl font-black text-slate-800 capitalize">{tab}</span>
                   </div>
                 )}
              </div>
            </button>
          ))}
        </div>

        {/* BODY CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50 relative">
          
          {/* 1. EXPLANATION (VIDEO + FORMULA) */}
          {activeTab === 'explanation' && (
            <div className="h-full flex flex-col animate-in fade-in zoom-in duration-500 max-w-5xl mx-auto">
              {/* Video Section */}
              <div className="mb-8">
                 <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-2">
                   <Play className="fill-cyan-500 text-cyan-500" /> 3D Video Explanation
                 </h2>
                 <VideoPlayer />
              </div>

              {/* Text Content */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
                <h2 className="text-3xl font-black text-slate-800 mb-6">Formula Breakdown</h2>
                <div className="flex flex-col md:flex-row gap-8 items-center justify-center bg-slate-50 rounded-3xl p-8 border border-slate-200">
                  <div className="text-5xl md:text-6xl font-black text-cyan-600 bg-white px-10 py-6 rounded-2xl shadow-sm border-2 border-cyan-100">
                      S = D / T
                  </div>
                  <div className="text-slate-500 text-lg font-medium leading-relaxed max-w-md">
                     Speed determines how fast an object moves. It is directly proportional to distance and inversely proportional to time.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. EXAMPLES (WITH DROPDOWN STEPS) */}
          {activeTab === 'examples' && (
             <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-8 duration-500 space-y-6">
                {topicData.examples.map((ex, idx) => (
                  <ExampleCard key={idx} example={ex} index={idx} />
                ))}
             </div>
          )}

          {/* 3. QUIZ (PLAYABLE) */}
          {activeTab === 'quiz' && (
            <div className="h-full flex flex-col md:flex-row gap-6 animate-in slide-in-from-right-8 duration-500">
              
              {/* LEFT: QUESTION CARD */}
              <div className="w-full md:w-1/2 flex flex-col">
                {!quizFinished ? (
                  <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex-1 flex flex-col relative overflow-hidden">
                     {/* Progress Bar */}
                     <div className="absolute top-0 left-0 h-2 bg-slate-100 w-full">
                       <div 
                         className="h-full bg-emerald-500 transition-all duration-500" 
                         style={{ width: `${((currentQIndex + 1) / topicData.quiz.length) * 100}%` }}
                       ></div>
                     </div>
                     
                     <div className="flex justify-between items-center mb-8 mt-2">
                       <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Question {currentQIndex + 1} of {topicData.quiz.length}</span>
                       <div className={`flex items-center gap-2 font-bold px-3 py-1 rounded-full ${timeLeft < 10 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                          <Timer size={16} /> {timeLeft}s
                       </div>
                     </div>
                     
                     <div className="flex-1">
                       <p className="text-2xl font-bold text-slate-800 leading-snug mb-8">
                         {topicData.quiz[currentQIndex].question}
                       </p>
                       
                       <div className="space-y-3">
                         {topicData.quiz[currentQIndex].options.map((opt, i) => {
                           let btnClass = "border-slate-100 hover:bg-slate-50";
                           if (selectedOption !== null) {
                             if (i === topicData.quiz[currentQIndex].correct) btnClass = "border-emerald-500 bg-emerald-50 text-emerald-700";
                             else if (i === selectedOption) btnClass = "border-red-500 bg-red-50 text-red-700";
                             else btnClass = "opacity-50 border-slate-100";
                           }

                           return (
                             <button 
                               key={i} 
                               onClick={() => handleOptionClick(i)}
                               disabled={selectedOption !== null}
                               className={`w-full text-left p-4 rounded-xl border-2 font-bold text-slate-600 transition-all flex items-center justify-between ${btnClass}`}
                             >
                               <span>{String.fromCharCode(65 + i)}. {opt}</span>
                               {selectedOption !== null && i === topicData.quiz[currentQIndex].correct && <CheckCircle size={20} className="text-emerald-500" />}
                               {selectedOption === i && i !== topicData.quiz[currentQIndex].correct && <XCircle size={20} className="text-red-500" />}
                             </button>
                           )
                         })}
                       </div>
                     </div>

                     {selectedOption !== null && (
                       <div className="mt-6 animate-in fade-in slide-in-from-bottom-4">
                         <div className={`p-4 rounded-xl mb-4 text-sm font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                            {isCorrect ? "Correct! Well done." : "Incorrect. Try the next one!"}
                         </div>
                         <button 
                           onClick={handleNextQuestion}
                           className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition shadow-lg flex items-center justify-center gap-2"
                         >
                           {currentQIndex + 1 === topicData.quiz.length ? "Finish Quiz" : "Next Question"} <ChevronRight size={18} />
                         </button>
                       </div>
                     )}
                  </div>
                ) : (
                  // RESULT SCREEN
                  <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex-1 flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mb-6 text-yellow-500">
                      <Trophy size={48} />
                    </div>
                    <h2 className="text-3xl font-black text-slate-800 mb-2">Quiz Completed!</h2>
                    <p className="text-slate-500 font-medium mb-6">You scored</p>
                    <div className="text-6xl font-black text-emerald-500 mb-8">
                      {score} <span className="text-2xl text-slate-300">/ {topicData.quiz.length}</span>
                    </div>
                    <button onClick={restartQuiz} className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition flex items-center gap-2">
                       <RotateCcw size={18} /> Retry Quiz
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT: ROUGH PAINT SPACE */}
              <div className="w-full md:w-1/2 flex flex-col h-[400px] md:h-auto">
                <DrawingCanvas />
                <div className="mt-2 text-center text-xs text-slate-400 font-medium">
                   Rough Work Area
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// === HELPER 3: EXPANDABLE EXAMPLE CARD ===
const ExampleCard = ({ example, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
       <div 
         className="p-6 cursor-pointer flex items-start gap-4"
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 font-black flex items-center justify-center shrink-0">
            {index + 1}
          </div>
          <div className="flex-1">
             <h4 className="text-lg font-bold text-slate-800 mb-1">{example.q}</h4>
             <div className="text-sm font-bold text-slate-400">Click to see solution</div>
          </div>
          <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
             <ChevronRight className="text-slate-300" />
          </div>
       </div>
       
       {isOpen && (
         <div className="bg-slate-50 p-6 border-t border-slate-100 animate-in slide-in-from-top-2">
            <div className="mb-4">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-100 px-2 py-1 rounded">Answer: {example.a}</span>
            </div>
            <div className="space-y-2">
               {example.steps.map((step, i) => (
                 <div key={i} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                    {step}
                 </div>
               ))}
            </div>
         </div>
       )}
    </div>
  )
}

export default TopicPage;