import React from 'react';
import { Sparkles, MapPin, User, ChevronDown, Search, Mic, Home, Utensils, ShoppingBag, Heart, Star, Bolt } from 'lucide-react';

interface Props {
  onStart: () => void;
}

export const ScreenHome: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="h-full bg-gray-50 relative flex flex-col">
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
            {/* Header */}
            <div className="bg-white px-4 pt-4 pb-2 sticky top-0 z-30 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1 cursor-pointer">
                            <MapPin size={20} className="text-[#FC8019] fill-[#FC8019]" />
                            <span className="font-extrabold text-gray-800 text-lg leading-none">Home</span>
                            <ChevronDown size={18} className="text-gray-500" />
                        </div>
                        <p className="text-xs text-gray-500 truncate w-56 pl-6 mt-0.5">80 Feet Rd, Koramangala 4th Block...</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="bg-gradient-to-r from-pink-500 to-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-full italic">one</span>
                        <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                            <User size={20} className="text-gray-500" />
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="relative mb-2">
                    <input 
                        type="text" 
                        placeholder="Search for 'Sweets'" 
                        className="w-full bg-gray-100 text-gray-700 py-3.5 pl-10 pr-12 rounded-xl text-sm font-medium focus:outline-none border border-transparent focus:border-gray-200 focus:bg-white transition-all"
                    />
                    <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
                    <div className="absolute right-10 top-2.5 w-px h-6 bg-gray-300 mx-2"></div>
                    <Mic className="absolute right-3 top-3.5 text-[#FC8019]" size={18} />
                </div>
            </div>

            {/* AI Widget (Entry Point) */}
            <div className="px-4 py-6">
                 <div className="bg-gradient-to-br from-[#FFF5ED] to-white rounded-3xl p-5 shadow-lg border border-orange-100 relative overflow-hidden group">
                    {/* Background decorations */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#FC8019] opacity-[0.03] rounded-full -mr-16 -mt-16 transform transition-transform group-hover:scale-110 duration-700"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500 opacity-[0.03] rounded-full -ml-10 -mb-10"></div>
                    
                    <div className="relative z-10">
                        <div className="flex justify-between items-start">
                             <div>
                                <div className="inline-flex items-center gap-1.5 mb-2 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-md border border-orange-100">
                                    <Sparkles size={12} className="text-[#FC8019] fill-orange-500 animate-pulse" />
                                    <span className="text-[10px] font-bold tracking-wider text-gray-800 uppercase">Powered by Swiggy AI</span>
                                </div>
                                <h2 className="text-2xl font-black text-gray-800 leading-none mb-2">Not sure <br/>what to eat?</h2>
                                <p className="text-xs text-gray-500 font-medium mb-5 max-w-[180px] leading-relaxed">Tell us your mood. We'll decide your meal in 10 seconds.</p>
                             </div>
                             
                             {/* Illustration placeholder */}
                             <div className="absolute right-[-10px] top-[40px] opacity-100 rotate-[-5deg]">
                                 <div className="relative w-24 h-24">
                                     <div className="absolute inset-0 bg-orange-100 rounded-full animate-pulse opacity-50"></div>
                                     <Utensils size={64} className="text-[#FC8019] relative z-10 drop-shadow-sm transform group-hover:rotate-12 transition-transform duration-500" />
                                 </div>
                             </div>
                        </div>

                         <button 
                            onClick={onStart}
                            className="bg-[#FC8019] text-white text-sm font-bold py-3 px-6 rounded-xl shadow-lg shadow-orange-200 active:scale-[0.98] transition-all w-full flex items-center justify-center gap-2"
                         >
                            <Sparkles size={16} className="text-white fill-white/20" />
                            Decide My Meal
                         </button>
                    </div>
                 </div>
            </div>

            {/* Reorder Tabs Area */}
            <div className="px-4 mb-6">
                <div className="flex bg-white p-1.5 rounded-full shadow-sm border border-gray-100 relative">
                    <button className="flex-1 py-2 text-xs font-extrabold text-[#FC8019] bg-white rounded-full shadow-sm z-10 border border-orange-100">REORDER</button>
                    <button className="flex-1 py-2 text-xs font-extrabold text-gray-400 hover:text-gray-600 transition-colors">FAVS IN 10 MINS</button>
                </div>
            </div>

            {/* Restaurant Horizontal Scroll */}
            <div className="mb-8">
                 <div className="flex items-center justify-between px-4 mb-3">
                    <h3 className="font-extrabold text-gray-800 text-lg tracking-tight">Top Picks For You</h3>
                 </div>
                 <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 pb-4">
                    {[
                        {name: 'Chulha Chauki', time: '40-45 mins', rating: 4.4, type: 'North Indian', off: '', img: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=400&q=80'},
                        {name: 'Andhra Gunpowder', time: '20-25 mins', rating: 4.5, type: 'Andhra', off: '₹100 OFF', img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80'},
                        {name: 'Madras Meal Company', time: '20-25 mins', rating: 4.6, type: 'South Indian', off: 'ITEMS AT ₹139', img: 'https://images.unsplash.com/photo-1552539618-7eec9b4d1796?auto=format&fit=crop&w=400&q=80'},
                    ].map((rest, idx) => (
                        <div key={idx} className="flex-shrink-0 w-36">
                             <div className="relative mb-2">
                                <img src={rest.img} className="w-36 h-44 object-cover rounded-2xl shadow-sm" />
                                <button className="absolute top-2 right-2 p-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-red-500 transition-colors">
                                    <Heart size={14} />
                                </button>
                                {rest.off && (
                                    <div className="absolute bottom-2 left-2 right-2">
                                        <div className="bg-white/95 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-black text-[#FC8019] shadow-sm uppercase truncate">
                                            {rest.off}
                                        </div>
                                    </div>
                                )}
                             </div>
                             <div>
                                 <h4 className="font-bold text-gray-800 text-sm truncate">{rest.name}</h4>
                                 <div className="flex items-center gap-1 mt-0.5">
                                    <div className="bg-green-600 rounded-full w-3.5 h-3.5 flex items-center justify-center">
                                        <Star size={8} fill="white" className="text-white" />
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-600">{rest.rating} • {rest.time}</span>
                                 </div>
                                 <p className="text-[10px] text-gray-500 mt-0.5 truncate">{rest.type}</p>
                             </div>
                        </div>
                    ))}
                 </div>
            </div>

             {/* What's on your mind? */}
             <div className="px-4 mb-2">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-extrabold text-gray-800 text-sm tracking-widest uppercase text-opacity-80">What's on your mind?</h3>
                </div>
                <div className="flex justify-between px-2">
                    {[
                        {name: 'Biryani', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80'},
                        {name: 'Sandwich', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=150&q=80'},
                        {name: 'Idli', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=150&q=80'},
                        {name: 'Noodles', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=150&q=80'},
                    ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2">
                            <img src={item.img} className="w-16 h-16 rounded-full object-cover shadow-sm border-2 border-white" />
                            <span className="text-[10px] font-bold text-gray-600">{item.name}</span>
                        </div>
                    ))}
                </div>
            </div>

        </div>

        {/* Bottom Nav */}
        <div className="bg-white border-t border-gray-200 pt-3 pb-6 px-6 flex justify-between items-end z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col items-center gap-1 cursor-pointer group">
                 <div className="relative">
                    <Home size={22} className="text-gray-400 group-hover:text-[#FC8019] transition-colors" />
                    <div className="absolute -top-2 -right-2 w-2 h-2 bg-[#FC8019] rounded-full hidden group-hover:block"></div>
                 </div>
                 <span className="text-[10px] font-medium text-gray-500 group-hover:text-[#FC8019]">Home</span>
            </div>
            <div className="flex flex-col items-center gap-1 cursor-pointer group">
                 <Utensils size={22} className="text-[#FC8019]" />
                 <span className="text-[10px] font-bold text-[#FC8019]">Food</span>
            </div>
            <div className="flex flex-col items-center gap-1 cursor-pointer group">
                 <div className="relative">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#FC8019] text-white text-[8px] font-bold px-1 rounded-sm">10 MIN</div>
                    <Bolt size={22} className="text-gray-400 group-hover:text-gray-800" />
                 </div>
                 <span className="text-[10px] font-medium text-gray-500 mt-0.5">Bolt</span>
            </div>
             <div className="flex flex-col items-center gap-1 cursor-pointer group">
                 <User size={22} className="text-gray-400 group-hover:text-gray-800" />
                 <span className="text-[10px] font-medium text-gray-500">Reorder</span>
            </div>
        </div>
    </div>
  );
};