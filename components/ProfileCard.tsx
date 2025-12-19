
import React, { useState } from 'react';
import { Profile } from '../types';

interface ProfileCardProps {
  profile: Profile;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onAnalyze: (profile: Profile) => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onSwipeLeft, onSwipeRight, onAnalyze }) => {
  const [isSwiping, setIsSwiping] = useState<'left' | 'right' | null>(null);

  const handleAction = (direction: 'left' | 'right') => {
    setIsSwiping(direction);
    setTimeout(() => {
      if (direction === 'left') onSwipeLeft();
      else onSwipeRight();
      setIsSwiping(null);
    }, 300);
  };

  return (
    <div 
      className={`relative w-full max-w-sm aspect-[3/4.5] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-300 transform 
        ${isSwiping === 'left' ? '-translate-x-full -rotate-12 opacity-0' : ''} 
        ${isSwiping === 'right' ? 'translate-x-full rotate-12 opacity-0' : ''}
        border border-white/5 bg-zinc-900 group`}
    >
      <img 
        src={profile.imageUrl} 
        alt={profile.name} 
        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
      />
      
      {/* Dynamic Glassmorphism Overlays */}
      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-lime-400">
          {profile.experienceLevel}
        </div>
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white">
          <i className="fa-solid fa-clock mr-2 text-lime-500"></i>
          {profile.availability.join(', ')}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {/* Info Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">
              {profile.name}
            </h3>
            <span className="text-xl font-medium text-zinc-400">{profile.age}</span>
          </div>
          <div className="flex items-center gap-2 text-lime-500 font-black uppercase text-xs tracking-tighter">
            <i className="fa-solid fa-location-arrow text-[10px]"></i>
            {profile.gymName} • {profile.distance}
          </div>
        </div>

        <p className="text-zinc-300 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">"{profile.bio}"</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {profile.workoutList.map((workout, idx) => (
            <span key={idx} className="bg-white/5 backdrop-blur-md text-white/80 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10">
              {workout}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center items-center gap-6">
          <button 
            onClick={() => handleAction('left')}
            className="w-16 h-16 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all transform hover:scale-110 active:scale-90 shadow-xl"
          >
            <i className="fa-solid fa-xmark text-2xl"></i>
          </button>
          
          <button 
            onClick={() => onAnalyze(profile)}
            className="w-14 h-14 rounded-3xl bg-blue-600 border border-white/10 flex items-center justify-center text-white hover:bg-blue-500 transition-all transform hover:scale-110 active:scale-90 shadow-[0_0_30px_rgba(37,99,235,0.4)]"
            title="AI Match Analysis"
          >
            <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
          </button>

          <button 
            onClick={() => handleAction('right')}
            className="w-16 h-16 rounded-3xl bg-lime-500 border border-white/10 flex items-center justify-center text-black hover:bg-lime-400 transition-all transform hover:scale-110 active:scale-90 shadow-[0_0_30px_rgba(132,204,22,0.4)]"
          >
            <i className="fa-solid fa-heart text-2xl"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
