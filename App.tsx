
import React, { useState, useMemo } from 'react';
import { Profile, WorkoutRequest, AppTab, AIAnalysis, ChatSession, Message } from './types';
import { MOCK_PROFILES } from './constants.tsx';
import ProfileCard from './components/ProfileCard';
import { getDetailedMatchAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DISCOVERY);
  const [profiles] = useState<Profile[]>(MOCK_PROFILES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [requests, setRequests] = useState<WorkoutRequest[]>([]);
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<{name: string, analysis: AIAnalysis} | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(true); // Simplified for demo

  const myProfile: Profile = {
    id: 'me',
    name: 'Coach Jordan',
    age: 28,
    gender: 'Male',
    workoutList: ['Bodybuilding', 'Deadlifts', 'HIIT'],
    bio: 'Consistency is key. Looking for someone to push heavy sets with.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200&h=200',
    distance: '0',
    intensity: 'High',
    gymName: 'Iron Paradise HQ',
    experienceLevel: 'Advanced',
    availability: ['Evenings']
  };

  const filteredProfiles = useMemo(() => {
    return profiles.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.workoutList.some(w => w.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.gymName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [profiles, searchQuery]);

  const handleSwipeLeft = () => {
    setCurrentIndex(prev => Math.min(prev + 1, filteredProfiles.length));
  };

  const handleSwipeRight = () => {
    const currentProfile = filteredProfiles[currentIndex];
    if (currentProfile) {
      // Create a request for the other person to "see" (simulated)
      setRequests(prev => [
        {
          id: `req-${currentProfile.id}-${Date.now()}`,
          sender: currentProfile,
          status: 'pending',
          timestamp: new Date()
        },
        ...prev
      ]);
    }
    setCurrentIndex(prev => Math.min(prev + 1, filteredProfiles.length));
  };

  const handleAcceptRequest = (requestId: string) => {
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    // Check if chat already exists
    const chatExists = chats.find(c => c.partner.id === request.sender.id);
    
    if (!chatExists) {
      const newChat: ChatSession = {
        id: `chat-${request.sender.id}`,
        partner: request.sender,
        messages: [{
          id: '1',
          senderId: request.sender.id,
          text: `Awesome! Let's hit ${request.sender.gymName} soon. What's your schedule?`,
          timestamp: new Date()
        }]
      };
      setChats(prev => [newChat, ...prev]);
    }

    setRequests(prev => prev.filter(r => r.id !== requestId));
    setActiveTab(AppTab.CHAT);
    setActiveChatId(`chat-${request.sender.id}`);
  };

  const handleRejectRequest = (requestId: string) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const handleAnalyze = async (partner: Profile) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    const analysis = await getDetailedMatchAnalysis(myProfile, partner);
    setAnalysisResult({ name: partner.name, analysis });
    setIsAnalyzing(false);
  };

  const handleSendMessage = (text: string) => {
    if (!activeChatId || !text.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text,
      timestamp: new Date()
    };
    setChats(prev => prev.map(c => 
      c.id === activeChatId ? { ...c, messages: [...c.messages, newMessage] } : c
    ));
  };

  const renderDiscovery = () => (
    <div className="flex flex-col items-center justify-center flex-grow p-4 gap-6 max-w-4xl mx-auto w-full">
      <div className="w-full max-w-sm">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"></i>
          <input 
            type="text"
            placeholder="Search gym, name, or goal..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentIndex(0);
            }}
            className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-lime-500/50 outline-none transition-all"
          />
        </div>
      </div>

      <div className="relative w-full flex justify-center h-[580px]">
        {currentIndex < filteredProfiles.length ? (
          <ProfileCard 
            key={filteredProfiles[currentIndex].id}
            profile={filteredProfiles[currentIndex]}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
            onAnalyze={handleAnalyze}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-sm shadow-xl">
            <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
              <i className="fa-solid fa-person-running text-3xl text-zinc-500"></i>
            </div>
            <h3 className="text-xl font-bold mb-2">Rest Day?</h3>
            <p className="text-zinc-400">You've seen all potential buddies in this area.</p>
            <button 
              onClick={() => {setCurrentIndex(0); setSearchQuery('');}}
              className="mt-6 bg-lime-500 text-black px-8 py-3 rounded-full font-bold hover:bg-lime-400 transition-all"
            >
              Search Again
            </button>
          </div>
        )}
      </div>

      {(isAnalyzing || analysisResult) && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden relative">
            <button onClick={() => setAnalysisResult(null)} className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors">
              <i className="fa-solid fa-xmark text-2xl"></i>
            </button>
            
            {isAnalyzing ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 border-4 border-lime-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <h3 className="text-xl font-bold text-white mb-2 italic">Generating AI Workout Blueprint...</h3>
                <p className="text-zinc-400">Comparing your PRs and schedules for maximum gains.</p>
              </div>
            ) : (
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-lime-500 flex items-center justify-center text-black font-black text-2xl">
                    {analysisResult?.analysis.score}%
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Buddy Match Score</h3>
                    <p className="text-zinc-400 text-sm">AI analysis complete for you & {analysisResult?.name}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <section>
                    <label className="text-[10px] uppercase font-black text-lime-500 tracking-widest block mb-1">Coach's Insight</label>
                    <p className="text-zinc-200 leading-snug">{analysisResult?.analysis.explanation}</p>
                  </section>
                  
                  <section className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700">
                    <label className="text-[10px] uppercase font-black text-blue-400 tracking-widest block mb-2 flex items-center gap-2">
                      <i className="fa-solid fa-comments"></i> Icebreaker Idea
                    </label>
                    <p className="italic text-zinc-300">"{analysisResult?.analysis.icebreaker}"</p>
                  </section>

                  <section>
                    <label className="text-[10px] uppercase font-black text-zinc-500 tracking-widest block mb-2">Suggested 3-Day Shared Split</label>
                    <div className="bg-black/40 p-4 rounded-xl text-zinc-400 font-mono text-sm border border-zinc-800 whitespace-pre-line">
                      {analysisResult?.analysis.suggestedPlan}
                    </div>
                  </section>

                  <button 
                    onClick={() => {
                      const currentPartner = filteredProfiles.find(p => p.name === analysisResult?.name);
                      setAnalysisResult(null);
                      if (currentPartner) {
                         // Simulate instant accept logic for AI suggested plan
                         const newChat: ChatSession = {
                            id: `chat-${currentPartner.id}`,
                            partner: currentPartner,
                            messages: [{
                              id: '1',
                              senderId: 'me',
                              text: `Hey ${currentPartner.name}! I just saw our AI suggested plan. Ready to hit the ${currentPartner.gymName}?`,
                              timestamp: new Date()
                            }]
                         };
                         setChats(prev => [newChat, ...prev]);
                         setActiveTab(AppTab.CHAT);
                         setActiveChatId(`chat-${currentPartner.id}`);
                         setCurrentIndex(prev => prev + 1);
                      }
                    }}
                    className="w-full bg-lime-500 text-black font-black py-4 rounded-2xl hover:bg-lime-400 transition-all uppercase tracking-tight"
                  >
                    Start this workout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const renderChat = () => {
    const activeChat = chats.find(c => c.id === activeChatId);

    return (
      <div className="flex-grow flex h-[calc(100vh-160px)]">
        <div className={`w-full md:w-80 border-r border-zinc-900 bg-black overflow-y-auto ${activeChatId ? 'hidden md:block' : 'block'}`}>
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Matches</h2>
            <div className="space-y-2">
              {chats.map(chat => (
                <button 
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`w-full p-3 rounded-2xl flex items-center gap-3 transition-colors ${activeChatId === chat.id ? 'bg-zinc-900' : 'hover:bg-zinc-900/50'}`}
                >
                  <img src={chat.partner.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="text-left">
                    <div className="font-bold">{chat.partner.name}</div>
                    <div className="text-xs text-zinc-500 truncate w-40">
                      {chat.messages[chat.messages.length - 1]?.text}
                    </div>
                  </div>
                </button>
              ))}
              {chats.length === 0 && <p className="text-zinc-500 text-center py-8">No chats yet.</p>}
            </div>
          </div>
        </div>

        <div className={`flex-grow flex flex-col bg-zinc-900/20 ${activeChatId ? 'block' : 'hidden md:flex items-center justify-center'}`}>
          {activeChat ? (
            <>
              <div className="p-4 border-b border-zinc-900 flex items-center gap-4 bg-black">
                <button onClick={() => setActiveChatId(null)} className="md:hidden text-zinc-400">
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <img src={activeChat.partner.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <h3 className="font-bold">{activeChat.partner.name}</h3>
                  <p className="text-[10px] text-lime-500 font-bold uppercase">{activeChat.partner.gymName}</p>
                </div>
                <div className="ml-auto flex gap-4 text-zinc-500">
                  <button title="Report"><i className="fa-solid fa-flag"></i></button>
                  <button title="Block" className="text-rose-500/50 hover:text-rose-500"><i className="fa-solid fa-ban"></i></button>
                </div>
              </div>

              <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-4">
                {activeChat.messages.map(m => (
                  <div key={m.id} className={`max-w-[80%] p-4 rounded-2xl ${m.senderId === 'me' ? 'bg-lime-500 text-black self-end' : 'bg-zinc-800 text-white self-start'}`}>
                    {m.text}
                  </div>
                ))}
              </div>

              <div className="p-4 bg-black border-t border-zinc-900">
                <div className="flex gap-2">
                  <input 
                    type="text"
                    placeholder="Type your workout plan..."
                    className="flex-grow bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-lime-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage((e.target as HTMLInputElement).value);
                        (e.target as HTMLInputElement).value = '';
                      }
                    }}
                  />
                  <button 
                    onClick={() => {
                      const input = document.querySelector('input[type="text"]') as HTMLInputElement;
                      handleSendMessage(input.value);
                      input.value = '';
                    }}
                    className="bg-lime-500 text-black px-6 rounded-xl font-bold"
                  >
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center p-8">
              <i className="fa-solid fa-dumbbell text-4xl text-zinc-800 mb-4 block"></i>
              <p className="text-zinc-500">Select a buddy to start planning your session.</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DISCOVERY: return renderDiscovery();
      case AppTab.CHAT: return renderChat();
      case AppTab.REQUESTS:
        return (
          <div className="flex-grow p-4 md:p-8 max-w-2xl mx-auto w-full">
            <header className="mb-8">
              <h1 className="text-4xl font-black italic tracking-tighter uppercase mb-2">Invites</h1>
              <p className="text-zinc-500">People who want to hit the gym with you.</p>
            </header>
            <div className="space-y-4">
              {requests.map(req => (
                <div key={req.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img src={req.sender.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold">{req.sender.name}</h4>
                      <p className="text-xs text-zinc-500">{req.sender.gymName}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleRejectRequest(req.id)}
                      className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                      title="Decline"
                    >
                      <i className="fa-solid fa-xmark text-xl"></i>
                    </button>
                    <button 
                      onClick={() => handleAcceptRequest(req.id)}
                      className="bg-lime-500 text-black px-4 py-2 rounded-lg font-bold hover:bg-lime-400 transition-colors"
                    >
                      Accept
                    </button>
                  </div>
                </div>
              ))}
              {requests.length === 0 && (
                <div className="text-center py-16 border border-dashed border-zinc-800 rounded-3xl">
                   <i className="fa-solid fa-paper-plane text-4xl text-zinc-800 mb-4"></i>
                   <p className="text-zinc-500">No pending invites. Swipe right on discovery to reach out!</p>
                </div>
              )}
            </div>
          </div>
        );
      case AppTab.PROFILE:
        return (
          <div className="flex-grow p-4 md:p-8 flex flex-col items-center">
            <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
               <div className="h-40 bg-gradient-to-r from-lime-500 to-lime-300 relative">
                  <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase text-black">Pro Member</div>
               </div>
               <div className="px-8 pb-8 -mt-16 text-center">
                  <div className="relative inline-block mx-auto mb-4">
                    <img src={myProfile.imageUrl} className="w-32 h-32 rounded-3xl border-8 border-zinc-900 object-cover" />
                    <div className="absolute -bottom-2 -right-2 bg-zinc-800 w-10 h-10 rounded-xl flex items-center justify-center border-4 border-zinc-900">
                      <i className="fa-solid fa-camera text-sm"></i>
                    </div>
                  </div>
                  
                  <h2 className="text-3xl font-black italic tracking-tighter uppercase">{myProfile.name}</h2>
                  <p className="text-lime-500 font-bold text-sm mb-4">{myProfile.gymName}</p>
                  
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    <div className="bg-black/40 p-3 rounded-2xl">
                      <span className="block text-xl font-black text-white">28</span>
                      <span className="text-[10px] uppercase text-zinc-500 font-bold">Age</span>
                    </div>
                    <div className="bg-black/40 p-3 rounded-2xl">
                      <span className="block text-xl font-black text-white">128</span>
                      <span className="text-[10px] uppercase text-zinc-500 font-bold">Workouts</span>
                    </div>
                    <div className="bg-black/40 p-3 rounded-2xl">
                      <span className="block text-xl font-black text-white">4.9</span>
                      <span className="text-[10px] uppercase text-zinc-500 font-bold">Rating</span>
                    </div>
                  </div>

                  <div className="text-left space-y-6">
                    <section>
                      <h4 className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-3">Experience & Availability</h4>
                      <div className="flex gap-2">
                        <span className="bg-zinc-800 px-4 py-2 rounded-xl text-sm font-bold border border-zinc-700">Advanced</span>
                        <span className="bg-zinc-800 px-4 py-2 rounded-xl text-sm font-bold border border-zinc-700">Evenings</span>
                      </div>
                    </section>
                    
                    <button className="w-full bg-zinc-800 py-4 rounded-2xl font-bold hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2">
                      <i className="fa-solid fa-gear"></i> Settings & Privacy
                    </button>
                    <button className="w-full text-rose-500/50 hover:text-rose-500 font-bold py-2 transition-colors">
                      Sign Out
                    </button>
                  </div>
               </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-zinc-100 selection:bg-lime-500 selection:text-black">
      <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-zinc-900 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setActiveTab(AppTab.DISCOVERY)}>
          <div className="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform">
            <i className="fa-solid fa-dumbbell text-black"></i>
          </div>
          <span className="text-2xl font-black italic tracking-tighter uppercase">Gym Buddy</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800 text-[10px] font-black uppercase text-zinc-400">
            {myProfile.gymName}
          </div>
        </div>
      </nav>

      <main className="flex-grow flex flex-col pb-24">
        {renderContent()}
      </main>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-50">
        <div className="bg-zinc-900/90 backdrop-blur-2xl border border-white/5 p-2 rounded-[2rem] flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <button onClick={() => setActiveTab(AppTab.DISCOVERY)} className={`flex-1 py-4 rounded-3xl transition-all flex flex-col items-center gap-1 ${activeTab === AppTab.DISCOVERY ? 'text-lime-400 bg-white/5' : 'text-zinc-500'}`}>
            <i className="fa-solid fa-bolt-lightning text-xl"></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Discovery</span>
          </button>
          <button onClick={() => setActiveTab(AppTab.REQUESTS)} className={`flex-1 py-4 rounded-3xl transition-all flex flex-col items-center gap-1 relative ${activeTab === AppTab.REQUESTS ? 'text-lime-400 bg-white/5' : 'text-zinc-500'}`}>
            <i className="fa-solid fa-user-plus text-xl"></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Invites</span>
            {requests.length > 0 && <span className="absolute top-3 right-6 w-4 h-4 bg-lime-500 text-black text-[10px] font-black rounded-full flex items-center justify-center border-2 border-black">{requests.length}</span>}
          </button>
          <button onClick={() => setActiveTab(AppTab.CHAT)} className={`flex-1 py-4 rounded-3xl transition-all flex flex-col items-center gap-1 relative ${activeTab === AppTab.CHAT ? 'text-lime-400 bg-white/5' : 'text-zinc-500'}`}>
            <i className="fa-solid fa-message text-xl"></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Messages</span>
            {chats.length > 0 && <span className="absolute top-3 right-6 w-2 h-2 bg-lime-500 rounded-full"></span>}
          </button>
          <button onClick={() => setActiveTab(AppTab.PROFILE)} className={`flex-1 py-4 rounded-3xl transition-all flex flex-col items-center gap-1 ${activeTab === AppTab.PROFILE ? 'text-lime-400 bg-white/5' : 'text-zinc-500'}`}>
            <i className="fa-solid fa-user-gear text-xl"></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Account</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
