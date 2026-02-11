import React from 'react';
import { BrainCircuit, Sparkles } from 'lucide-react';

const IntroBook = ({ onOpen, isOpening }) => {
  // CSS for the Lined Paper Effect
  const linedPaperStyle = {
    backgroundColor: '#fff',
    backgroundImage: `
      linear-gradient(90deg, transparent 1.9rem, #fca5a5 1.9rem, #fca5a5 2rem, transparent 2rem),
      linear-gradient(#e5e7eb 1px, transparent 1px)
    `,
    backgroundSize: '100% 100%, 100% 1.5rem'
  };

  return (
    <div 
      className="relative h-[550px] w-[350px] md:h-[650px] md:w-[450px] perspective-2000 cursor-pointer group" 
      onClick={onOpen}
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-cyan-500/30 blur-[100px] rounded-full group-hover:bg-cyan-400/50 transition-all duration-700"></div>

      <div className={`relative h-full w-full transition-transform duration-1000 transform-style-3d ${isOpening ? 'translate-x-[40%]' : ''}`}>
        
        {/* === RIGHT PAGE (The Base Stack - Also Lined!) === */}
        <div 
          className="absolute inset-0 h-full w-full rounded-r-2xl shadow-[20px_20px_60px_rgba(0,0,0,0.3)] border-l border-slate-200 flex items-center justify-center transform-style-3d overflow-hidden"
          style={linedPaperStyle}
        >
          <div className="text-center p-8 opacity-60 ml-8"> {/* ml-8 pushes text past the red margin line */}
            <h3 className="text-2xl font-bold text-slate-400 tracking-widest uppercase handwriting-font">Loading...</h3>
          </div>
        </div>

        {/* === THE FLIPPING PAGES (Cinematic Sequence) === */}
        
        {/* Page 1 (Flips First) */}
        <div 
          className={`absolute inset-0 h-full w-full rounded-r-2xl border-l border-slate-200 origin-left shadow-sm flex items-center justify-center overflow-hidden ${isOpening ? 'animate-flip-once delay-100' : ''}`}
          style={linedPaperStyle}
        >
           {/* You can put content here, or leave it blank lined paper */}
           <div className="absolute top-10 right-10 opacity-10">
              <BrainCircuit size={100} />
           </div>
        </div>

        {/* Page 2 (Flips Second) */}
        <div 
          className={`absolute inset-0 h-full w-full rounded-r-2xl border-l border-slate-200 origin-left shadow-sm flex items-center justify-center overflow-hidden ${isOpening ? 'animate-flip-once delay-300' : ''}`}
          style={linedPaperStyle}
        >
        </div>

        {/* Page 3 (Flips Third) */}
        <div 
          className={`absolute inset-0 h-full w-full rounded-r-2xl border-l border-slate-200 origin-left shadow-sm flex items-center justify-center overflow-hidden ${isOpening ? 'animate-flip-once delay-500' : ''}`}
          style={linedPaperStyle}
        >
        </div>


        {/* === THE COVER (Remains the same) === */}
        <div 
          className={`
            absolute inset-0 h-full w-full origin-left transition-transform duration-1000 cubic-bezier(0.4, 0, 0.2, 1) transform-style-3d
            ${isOpening ? '[transform:rotateY(-180deg)]' : 'group-hover:[transform:rotateY(-15deg)]'}
            rounded-r-2xl rounded-l-md shadow-2xl z-50
          `}
        >
          {/* FRONT FACE */}
          <div className="absolute inset-0 flex flex-col items-center justify-center backface-hidden bg-gradient-to-br from-cyan-600 to-blue-800 p-8 rounded-r-2xl border-l-[4px] border-cyan-900 overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white/20 to-transparent blur-md"></div>

            <div className="relative z-10 border-[3px] border-yellow-400/50 p-10 text-center bg-black/20 backdrop-blur-sm shadow-xl rounded-sm">
              <h1 className="text-6xl font-black text-white tracking-tighter leading-none drop-shadow-lg">
                APTI<br/><span className="text-cyan-300">TUDE</span>
              </h1>
              <div className="my-4 h-1 w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
              <h2 className="text-xl font-bold text-yellow-400 uppercase tracking-[0.4em] drop-shadow-md">Mastery</h2>
            </div>
            
            <div className="absolute bottom-12 flex items-center gap-2 text-cyan-200 text-sm font-bold tracking-widest animate-pulse">
               <Sparkles size={16} /> TAP TO OPEN <Sparkles size={16} />
            </div>
          </div>

          {/* BACK FACE (Inside Cover) */}
          <div className="absolute inset-0 h-full w-full [transform:rotateY(180deg)] backface-hidden bg-[#fdfbf7] rounded-l-2xl border-r border-slate-200 flex items-center justify-center text-center p-8">
             <div className="relative z-10 p-6 border-4 border-double border-slate-200 rounded-lg">
                <BrainCircuit size={64} className="text-cyan-600 mx-auto mb-4 drop-shadow-md" />
                <p className="font-serif italic text-slate-500 text-lg">"Logic is the anatomy of thought."</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default IntroBook;