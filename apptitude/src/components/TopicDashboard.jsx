import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import hook
import { 
  Clock, MapPin, BrainCircuit, ArrowLeftRight, Dices, Sigma, 
  TrendingUp, Activity, PieChart, Calculator, ChevronRight, ChevronLeft, Sparkles, Layers
} from 'lucide-react';

const TopicDashboard = () => {
  const navigate = useNavigate(); // Hook for navigation
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  // Added 'id' to map to routes
  const allTopics = [
    { id: 'time-speed', title: "Time & Speed", icon: Clock, gradient: "from-blue-500 to-cyan-400", shadow: "shadow-blue-500/40", desc: "Calculate velocity & time" },
    { id: 'distance', title: "Distance", icon: MapPin, gradient: "from-emerald-500 to-teal-400", shadow: "shadow-emerald-500/40", desc: "Path length measurements" },
    // ... keep your other topics here
    { id: 'logic', title: "Logical", icon: BrainCircuit, gradient: "from-violet-600 to-purple-500", shadow: "shadow-purple-500/40", desc: "Deductive puzzles" },
    { id: 'rel-speed', title: "Relative Speed", icon: ArrowLeftRight, gradient: "from-orange-500 to-amber-400", shadow: "shadow-orange-500/40", desc: "Moving body physics" },
    { id: 'prob', title: "Probability", icon: Dices, gradient: "from-rose-500 to-red-400", shadow: "shadow-red-500/40", desc: "Chance calculation" },
    { id: 'perm', title: "Permutation", icon: Sigma, gradient: "from-indigo-600 to-blue-600", shadow: "shadow-indigo-500/40", desc: "Arrangement logic" },
  ];

  const totalPages = Math.ceil(allTopics.length / itemsPerPage);
  const currentTopics = allTopics.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleTopicClick = (id) => {
    // Navigate to the specific topic page
    navigate(`/topic/${id}`);
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden text-slate-800 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 animate-gradient-bg">
      {/* Background Orbs code... */}
      
      <div className="max-w-7xl mx-auto p-6 md:p-12 relative z-10">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
           {/* Header code... */}
           <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 tracking-tighter drop-shadow-sm">
              APTITUDE <span className="text-cyan-600">PRO</span>
            </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-12">
          {currentTopics.map((topic, idx) => (
            <div 
              key={idx} 
              onClick={() => handleTopicClick(topic.id)} // Added Click Handler
              className="group relative h-[260px] w-full perspective-2000 cursor-pointer"
            >
              {/* Card Code from previous response remains exactly the same... */}
              <div className="relative h-full w-full rounded-3xl bg-white/80 backdrop-blur-xl transition-all duration-500 ease-out preserve-3d group-hover:[transform:rotateX(8deg)_rotateY(8deg)_translateY(-15px)] shadow-xl group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/60">
                 {/* ... content ... */}
                 <div className="relative h-full flex flex-col justify-between p-8 preserve-3d">
                    <div className="flex justify-between items-start translate-z-20">
                      <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${topic.gradient} flex items-center justify-center text-white shadow-lg`}>
                         <topic.icon size={32} />
                      </div>
                    </div>
                    <div className="translate-z-10 group-hover:translate-z-20 transition-transform duration-500">
                      <h3 className="text-2xl font-black text-slate-800 mb-2">{topic.title}</h3>
                      <p className="text-sm text-slate-500">{topic.desc}</p>
                   </div>
                 </div>
              </div>
            </div>
          ))}
        </div>
        {/* Pagination code... */}
      </div>
    </div>
  );
};

export default TopicDashboard;