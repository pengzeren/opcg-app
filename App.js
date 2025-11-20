import React, { useState, useMemo } from 'react';

// --- INTERNAL ICONS (No Installation Needed) ---
const Icon = {
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Layers: ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>
  ),
  Heart: ({ size = 16, fill = "none" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
  ),
  Trash2: ({ size = 16 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-1 1-1h6c0 0 1 0 1 1v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
  ),
  ExternalLink: ({ size = 12 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
  ),
  X: ({ size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  Database: ({ className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
  ),
  Share2: ({ size = 16 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
  )
};

// --- MOCK DATA ENGINE ---
const CARD_SETS = [
  "OP01", "OP02", "OP03", "OP04", "OP05", "OP06", "OP07", "OP08", "OP09", "OP10", "OP11", "OP12", "OP13"
];

const CARD_DATABASE = [
  // --- OP13 Carrying On His Will (Nov 2025) ---
  { id: "OP13-001", name: "Portgas.D.Ace", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP13", rarity: "L", image: "https://external-preview.redd.it/placeholder.jpg?auto=webp&s=ace" },
  { id: "OP13-002", name: "Sabo", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP13", rarity: "L", image: "https://external-preview.redd.it/placeholder.jpg?auto=webp&s=sabo" },
  { id: "OP13-003", name: "Monkey.D.Luffy", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP13", rarity: "L", image: "https://external-preview.redd.it/placeholder.jpg?auto=webp&s=luffy" },
  { id: "OP13-082", name: "Five Elders", type: "Character", color: "Black", power: 12000, life: null, set: "OP13", rarity: "SEC", image: "" },
  { id: "OP13-054", name: "Yamato", type: "Character", color: "Yellow", power: 5000, life: null, set: "OP13", rarity: "SR", image: "" },

  // --- OP09 Emperors in the New World ---
  { id: "OP09-001", name: "Shanks", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP09", rarity: "L", image: "" },
  { id: "OP09-060", name: "Monkey.D.Luffy", type: "Leader", color: "Purple", power: 5000, life: 5, set: "OP09", rarity: "L", image: "" },
  
  // --- OP05 Awakening of the New Era ---
  { id: "OP05-060", name: "Monkey.D.Luffy (Gear 5)", type: "Leader", color: "Purple", power: 5000, life: 4, set: "OP05", rarity: "L", image: "" },
  { id: "OP05-119", name: "Monkey.D.Luffy", type: "Character", color: "Purple", power: 9000, life: null, set: "OP05", rarity: "SEC", image: "" },
  { id: "OP05-001", name: "Belo Betty", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP05", rarity: "L", image: "" },
  { id: "OP05-041", name: "Sakazuki", type: "Leader", color: "Blue", power: 5000, life: 4, set: "OP05", rarity: "L", image: "" },
  { id: "OP05-098", name: "Enel", type: "Leader", color: "Yellow", power: 5000, life: 4, set: "OP05", rarity: "L", image: "" },

  // --- OP01 Romance Dawn ---
  { id: "OP01-001", name: "Roronoa Zoro", type: "Leader", color: "Red", power: 5000, life: 5, set: "OP01", rarity: "L", image: "" },
  { id: "OP01-002", name: "Trafalgar Law", type: "Leader", color: "Red", power: 5000, life: 5, set: "OP01", rarity: "L", image: "" },
  { id: "OP01-003", name: "Monkey.D.Luffy", type: "Leader", color: "Red", power: 5000, life: 5, set: "OP01", rarity: "L", image: "" },
  { id: "OP01-025", name: "Roronoa Zoro", type: "Character", color: "Red", power: 6000, life: null, set: "OP01", rarity: "SR", image: "" },
  { id: "OP01-120", name: "Shanks", type: "Character", color: "Red", power: 10000, life: null, set: "OP01", rarity: "SEC", image: "" },

  // --- OP02 Paramount War ---
  { id: "OP02-001", name: "Edward.Newgate", type: "Leader", color: "Red", power: 6000, life: 6, set: "OP02", rarity: "L", image: "" },
  { id: "OP02-004", name: "Edward.Newgate", type: "Character", color: "Red", power: 10000, life: null, set: "OP02", rarity: "SR", image: "" },
  { id: "OP02-013", name: "Portgas.D.Ace", type: "Character", color: "Red", power: 7000, life: null, set: "OP02", rarity: "SR", image: "" },

  // --- OP03 Pillars of Strength ---
  { id: "OP03-001", name: "Portgas.D.Ace", type: "Leader", color: "Red", power: 5000, life: 5, set: "OP03", rarity: "L", image: "" },
  { id: "OP03-040", name: "Nami", type: "Leader", color: "Blue", power: 5000, life: 5, set: "OP03", rarity: "L", image: "" },
  { id: "OP03-099", name: "Katakuri", type: "Leader", color: "Yellow", power: 5000, life: 5, set: "OP03", rarity: "L", image: "" },

  // --- OP06 Wings of the Captain ---
  { id: "OP06-001", name: "Uta", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP06", rarity: "L", image: "" },
  { id: "OP06-021", name: "Perona", type: "Leader", color: "Green", power: 5000, life: 4, set: "OP06", rarity: "L", image: "" },
  
  // --- OP07 500 Years in the Future ---
  { id: "OP07-001", name: "Monkey.D.Dragon", type: "Leader", color: "Red", power: 5000, life: 4, set: "OP07", rarity: "L", image: "" },
  { id: "OP07-119", name: "Boa Hancock", type: "Leader", color: "Blue", power: 5000, life: 4, set: "OP07", rarity: "L", image: "" }
];

const COLORS = {
  Red: "bg-red-600",
  Blue: "bg-blue-600",
  Green: "bg-green-600",
  Purple: "bg-purple-600",
  Black: "bg-gray-900",
  Yellow: "bg-yellow-500",
  Unknown: "bg-gray-500"
};

const COLORS_TEXT = {
  Red: "text-red-600",
  Blue: "text-blue-600",
  Green: "text-green-600",
  Purple: "text-purple-600",
  Black: "text-gray-900",
  Yellow: "text-yellow-600",
  Unknown: "text-gray-500"
};

// Helper for Cardmarket URLs
const getCardMarketUrl = (cardId) => {
  return `https://www.cardmarket.com/en/OnePiece/Products/Search?searchString=${cardId}`;
};

// Helper for Image Fallbacks
const CardImage = ({ card }) => {
  const [imgError, setImgError] = useState(false);
  
  // Fallback logic
  const imageUrl = card.image || `https://limitlesstcg.nyc3.digitaloceanspaces.com/onepiece/${card.set}/${card.id}.jpg`;

  if (imgError || !card.id) {
    return (
      <div className={`w-full aspect-[0.71] rounded-lg p-4 flex flex-col justify-between items-center text-white shadow-inner ${COLORS[card.color] || COLORS.Unknown} bg-opacity-90`}>
        <div className="w-full flex justify-between items-start">
          <span className="font-bold bg-black/30 px-2 rounded text-sm">{card.id}</span>
          <span className="font-bold bg-black/30 px-2 rounded text-sm">{card.rarity}</span>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black opacity-50 mb-2">{card.cost || "-"}</div>
          <h3 className="font-bold text-lg leading-tight text-shadow-sm">{card.name}</h3>
          <p className="text-xs opacity-90 mt-1 uppercase tracking-wider">{card.type}</p>
        </div>
        <div className="w-full flex justify-between text-xs font-mono bg-black/20 p-2 rounded">
          <span>{card.power || "0"} BP</span>
          <span>{card.set}</span>
        </div>
      </div>
    );
  }

  return (
    <img 
      src={imageUrl} 
      alt={card.name}
      onError={() => setImgError(true)}
      className="w-full aspect-[0.71] object-cover rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
      loading="lazy"
    />
  );
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeColor, setActiveColor] = useState("All");
  const [activeSet, setActiveSet] = useState("All");
  const [deck, setDeck] = useState([]);
  const [isDeckOpen, setIsDeckOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // --- Deck Functions ---
  const addToDeck = (card) => {
    if (deck.length >= 50) {
      showNotification("Deck Limit Reached (50)", "error");
      return;
    }
    const count = deck.filter(c => c.id === card.id).length;
    if (count >= 4) {
      showNotification("Max 4 copies per card allowed", "error");
      return;
    }
    setDeck([...deck, card]);
    showNotification(`Added ${card.name} to deck`);
  };

  const removeFromDeck = (indexToRemove) => {
    setDeck(deck.filter((_, index) => index !== indexToRemove));
  };

  const clearDeck = () => {
    if (window.confirm("Clear entire deck?")) {
      setDeck([]);
    }
  };

  const showNotification = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // --- Filter Logic ---
  const filteredCards = useMemo(() => {
    return CARD_DATABASE.filter(card => {
      const matchesSearch = 
        card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesColor = activeColor === "All" || card.color === activeColor;
      const matchesSet = activeSet === "All" || card.set === activeSet;
      
      return matchesSearch && matchesColor && matchesSet;
    });
  }, [searchTerm, activeColor, activeSet]);

  // --- Calculations ---
  const deckCount = deck.length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* --- NOTIFICATION TOAST --- */}
      {notification && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-lg text-white font-medium animate-bounce-in ${notification.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
          {notification.msg}
        </div>
      )}

      {/* --- MOBILE HEADER --- */}
      <div className="md:hidden bg-blue-900 text-white p-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tighter">OP<span className="text-yellow-400">CG</span> DB</span>
        </div>
        <button onClick={() => setIsDeckOpen(!isDeckOpen)} className="relative p-2">
          <Icon.Layers size={24} className="" />
          {deckCount > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-blue-900">
              {deckCount}
            </span>
          )}
        </button>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* --- SEARCH & FILTERS HEADER --- */}
        <div className="bg-white border-b border-gray-200 p-4 md:p-6 shadow-sm z-20">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-4">
              <h1 className="hidden md:block text-2xl font-extrabold text-blue-900 tracking-tight">
                GRAND LINE <span className="text-yellow-500">DATABASE</span>
              </h1>
              
              {/* Search Bar */}
              <div className="relative w-full md:w-96">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Icon.Search />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                  placeholder="Search by Name (Luffy) or ID (OP05-060)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 overflow-x-auto pb-2 no-scrollbar">
              {/* Color Filter */}
              <div className="flex bg-gray-100 rounded-lg p-1 gap-1 shrink-0">
                {["All", "Red", "Blue", "Green", "Purple", "Black", "Yellow"].map(color => (
                  <button
                    key={color}
                    onClick={() => setActiveColor(color)}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase transition-all ${
                      activeColor === color 
                      ? `${COLORS[color] || 'bg-gray-700'} text-white shadow-sm` 
                      : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>

              {/* Set Filter */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold text-gray-500 uppercase ml-2">Set:</span>
                <select 
                  className="bg-gray-100 border-none text-sm font-semibold text-gray-700 rounded-md py-1.5 pl-3 pr-8 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  value={activeSet}
                  onChange={(e) => setActiveSet(e.target.value)}
                >
                  <option value="All">All Sets</option>
                  {CARD_SETS.map(set => <option key={set} value={set}>{set}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* --- CARD GRID --- */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            
            {filteredCards.length === 0 ? (
              <div className="text-center py-20">
                <Icon.Database className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No cards found</h3>
                <p className="text-gray-500">Try adjusting your search or filters.</p>
                <button 
                  onClick={() => {setSearchTerm(""); setActiveColor("All"); setActiveSet("All")}}
                  className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {filteredCards.map((card) => (
                  <div key={card.id} className="group relative flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden">
                    
                    {/* Card Image Area */}
                    <div className="relative p-2 cursor-pointer" onClick={() => addToDeck(card)}>
                      <CardImage card={card} />
                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 rounded-xl" />
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button className="bg-blue-600 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                          <Icon.Heart size={16} fill="white" />
                        </button>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="px-3 pb-3 pt-1 flex flex-col gap-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-gray-800 text-sm leading-tight truncate" title={card.name}>
                          {card.name}
                        </h3>
                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${COLORS[card.color] || 'bg-gray-500'} text-white`}>
                          {card.set}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                        <span>{card.id}</span>
                        <span className={`font-bold ${COLORS_TEXT[card.color] || 'text-gray-500'}`}>{card.rarity}</span>
                      </div>

                      {/* Market Link */}
                      <a 
                        href={getCardMarketUrl(card.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 flex items-center justify-center gap-2 w-full py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded border border-blue-200 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Icon.ExternalLink size={12} />
                        Market Price
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- DECK BUILDER SIDEBAR --- */}
      <div className={`fixed inset-y-0 right-0 z-40 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-gray-200 flex flex-col ${isDeckOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0 md:static md:w-80`}>
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <Icon.Layers className="text-blue-600" size={20} />
              Your Crew
            </h2>
            <p className="text-xs text-gray-500">{deck.length}/50 Cards</p>
          </div>
          <button onClick={() => setIsDeckOpen(false)} className="md:hidden p-1 text-gray-500">
            <Icon.X size={24} />
          </button>
        </div>

        {/* Deck List */}
        <div className="flex-1 overflow-y-auto p-2">
          {deck.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 p-6 text-center">
              <Icon.Layers size={48} className="mb-4 opacity-20" />
              <p className="text-sm">Click cards to add them to your deck list.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {deck.map((card, idx) => (
                <div key={`${card.id}-${idx}`} className="flex items-center gap-3 bg-white border border-gray-100 p-2 rounded-lg shadow-sm group hover:border-red-100 transition-colors">
                  <div className={`w-1 h-10 rounded-full ${COLORS[card.color] || 'bg-gray-300'}`}></div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-gray-800 truncate">{card.name}</div>
                    <div className="text-[10px] text-gray-500">{card.id} • {card.rarity}</div>
                  </div>
                  <button 
                    onClick={() => removeFromDeck(idx)}
                    className="text-gray-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Icon.Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={clearDeck}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
              disabled={deck.length === 0}
            >
              <Icon.Trash2 size={16} />
              Clear
            </button>
            <button 
              onClick={() => {
                const list = deck.map(c => `1x ${c.name} ${c.id}`).join('\n');
                navigator.clipboard.writeText(list);
                showNotification("Deck list copied!");
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
              disabled={deck.length === 0}
            >
              <Icon.Share2 size={16} />
              Copy
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Toggle Button (When closed) */}
      {!isDeckOpen && (
        <button 
          onClick={() => setIsDeckOpen(true)}
          className="md:hidden fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-2xl z-50 hover:scale-105 transition-transform flex items-center justify-center"
        >
          <Icon.Layers size={24} />
          {deckCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full border-2 border-white font-bold">
              {deckCount}
            </span>
          )}
        </button>
      )}

    </div>
  );
};

export default App;