import React, { useState, useEffect } from 'react';
import { Property, ChatThread, SearchFilters, Message } from './types';
import { PROPERTIES, COASTAL_CITIES, MOCK_CHATS_INITIAL_STATE } from './data';
import CoastalMap from './components/CoastalMap';
import PropertyCard from './components/PropertyCard';
import PropertyDetailsModal from './components/PropertyDetailsModal';
import LandlordChat from './components/LandlordChat';
import { 
  Compass, 
  Filter, 
  MapPin, 
  SlidersHorizontal, 
  MessageSquare,
  Building,
  RotateCcw,
  Volume2
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'explore' | 'chat'>('explore');
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [selectedPropertyForDetails, setSelectedPropertyForDetails] = useState<Property | null>(null);
  
  // Tab-alert unread updates
  const [unreadCount, setUnreadCount] = useState(0);

  // Filter state
  const [filters, setFilters] = useState<SearchFilters>({
    city: '',
    minPrice: 4000,
    maxPrice: 10000,
    bedrooms: 'any',
    bathrooms: 'any',
    amenities: [],
    hasVirtualTour: false,
    availableOnly: false
  });

  // Load chat threads from local storage or initial metadata
  const [threads, setThreads] = useState<ChatThread[]>(() => {
    const saved = localStorage.getItem('coastal_rentals_threads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return MOCK_CHATS_INITIAL_STATE;
      }
    }
    return MOCK_CHATS_INITIAL_STATE;
  });

  const [activeThreadId, setActiveThreadId] = useState<string>(
    threads[0]?.propertyId || ''
  );

  // Sync threads with local storage
  useEffect(() => {
    localStorage.setItem('coastal_rentals_threads', JSON.stringify(threads));
  }, [threads]);

  // Compute property distribution count per city (ignores active city filter itself to keep counts on Map visible!)
  const getCityCounts = () => {
    const counts: Record<string, number> = {};
    COASTAL_CITIES.forEach((c) => {
      counts[c.name] = properties.filter((p) => p.city === c.name).length;
    });
    return counts;
  };

  const propertyCounts = getCityCounts();

  // Dynamic filter pipeline
  const filteredProperties = properties.filter((p) => {
    if (filters.city && p.city !== filters.city) return false;
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
    
    if (filters.bedrooms !== 'any') {
      const needed = parseInt(filters.bedrooms);
      if (filters.bedrooms.includes('+')) {
        if (p.bedrooms < needed) return false;
      } else {
        if (p.bedrooms !== needed) return false;
      }
    }

    if (filters.bathrooms !== 'any') {
      const needed = parseInt(filters.bathrooms);
      if (filters.bathrooms.includes('+')) {
        if (p.bathrooms < needed) return false;
      } else {
        if (Math.floor(p.bathrooms) !== needed) return false;
      }
    }

    if (filters.hasVirtualTour && !p.hasVirtualTour) return false;
    if (filters.availableOnly && !p.isAvailable) return false;

    // Check inclusion for all selected checklist amenities
    if (filters.amenities.length > 0) {
      const matchAll = filters.amenities.every((a) => p.amenities.includes(a));
      if (!matchAll) return false;
    }

    return true;
  });

  const toggleAmenityFilter = (amenity: string) => {
    setFilters((prev) => {
      const isSelected = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: isSelected
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      city: '',
      minPrice: 4000,
      maxPrice: 10000,
      bedrooms: 'any',
      bathrooms: 'any',
      amenities: [],
      hasVirtualTour: false,
      availableOnly: false
    });
  };

  const playNotificationChime = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5 chime
      osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.12); // G5 
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch (e) {
      console.warn("Fails to synthesized sound:", e);
    }
  };

  // Secure Direct Messaging handler calling Node Express Backend Proxy API


  const handleStartChatWithProperty = (property: Property) => {
    // Check if thread already exists
    const threadExists = threads.some((t) => t.propertyId === property.id);
    
    if (!threadExists) {
      const newThread: ChatThread = {
        propertyId: property.id,
        propertyTitle: property.title,
        propertyImage: property.images[0],
        landlord: property.landlord,
        messages: [
          {
            id: `msg-welcome-${Date.now()}`,
            sender: 'landlord',
            text: `Hi there! Thank you for inquiring about ${property.title}. How can I assist you with your beachside relocation today?`,
            timestamp: new Date().toISOString()
          }
        ]
      };
      setThreads((prev) => [newThread, ...prev]);
    }
    
    setActiveThreadId(property.id);
    setActiveTab('chat');
    // Clear notifications
    setUnreadCount(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans transition-all selection:bg-sky-500 selection:text-slate-950">
      
      {/* Prime Header Bar - تم توسيعه لاستغلال الشاشات العريضة */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-4 sm:px-8 py-4 flex items-center justify-between w-full">
        <div className="max-w-[1550px] w-full mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-sky-400 to-sky-600 p-2 rounded-xl text-white shadow-md shadow-sky-500/15">
              <Compass className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="font-sans font-black tracking-tight text-slate-900 text-lg sm:text-xl leading-none">
                Coastal CA Rentals
              </h1>
              <span className="text-[10px] uppercase font-mono tracking-widest text-sky-600 font-bold block mt-0.5">
                Pacific Coastline Platform
              </span>
            </div>
          </div>

          {/* Central Exploration Navigation Mode Tabs */}
          <nav className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
            <button
              onClick={() => {
                setActiveTab('explore');
                setUnreadCount(0);
              }}
              className={`px-4 sm:px-6 py-2 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'explore'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building className="w-4 h-4 text-slate-500" />
              Explore Properties
            </button>
            <button
              onClick={() => {
                setActiveTab('chat');
                setUnreadCount(0);
              }}
              className={`px-4 sm:px-6 py-2 rounded-lg text-xs font-sans font-bold transition-all cursor-pointer flex items-center gap-2 relative ${
                activeTab === 'chat'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-slate-500" />
              Chat with Us
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-sans text-[9px] font-bold h-4 min-w-4 flex items-center justify-center rounded-full animate-bounce px-1">
                  {unreadCount}
                </span>
              )}
            </button>
          </nav>

          {/* Time of Day Indicator widget */}
          <div className="hidden sm:flex items-center gap-2.5 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-150 text-xs font-sans text-slate-500 select-none">
            <Volume2 className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-medium">Synthesizer Active</span>
          </div>
        </div>
      </header>

      {/* Main Container Area - تم رفعه إلى max-w-[1550px] لتقليص مساحات الفراغ بشكل ممتاز */}
      <main className="flex-1 max-w-[1550px] w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {activeTab === 'explore' ? (
          /* Exploring Properties Tab */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Sidebar with Map & Rich Filter widgets */}
            <aside className="lg:col-span-4 xl:col-span-3 space-y-6 h-full">
              
              {/* Custom High Fidelity Coastal Map widget */}
              <div className="h-[430px]">
                <CoastalMap
                  selectedCity={filters.city}
                  onSelectCity={(city) => setFilters((f) => ({ ...f, city }))}
                  propertyCounts={propertyCounts}
                />
              </div>

              {/* Multi Slider Filters form */}
              <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="font-sans font-bold text-slate-900 flex items-center gap-1.5 text-sm uppercase tracking-wider">
                    <Filter className="w-4 h-4 text-slate-500" /> Filter Criteria
                  </span>
                  <button
                    onClick={clearAllFilters}
                    className="text-sky-500 hover:text-sky-600 text-xs font-sans flex items-center gap-1 cursor-pointer font-semibold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>

                {/* Price range selector */}
                <div className="space-y-2">
                  <label className="text-slate-600 font-sans text-xs font-bold block">
                    PRICE CEILING: <span className="font-mono text-slate-900 text-sm font-extrabold">${filters.maxPrice.toLocaleString()}</span>/mo
                  </label>
                  <input
                    type="range"
                    min="4000"
                    max="10000"
                    step="500"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters((f) => ({ ...f, maxPrice: parseInt(e.target.value) }))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                    <span>$4,000/mo</span>
                    <span>$10,000/mo</span>
                  </div>
                </div>

                {/* Rooms selection block */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-500 text-[10px] font-sans font-bold uppercase tracking-wide">
                      Bedrooms
                    </label>
                    <select
                      value={filters.bedrooms}
                      onChange={(e) => setFilters((f) => ({ ...f, bedrooms: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-sky-500 transition-colors"
                    >
                      <option value="any">Any Bedrooms</option>
                      <option value="1">1 Bedroom</option>
                      <option value="2">2 Bedrooms</option>
                      <option value="3+">3+ Bedrooms</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-500 text-[10px] font-sans font-bold uppercase tracking-wide">
                      Bathrooms
                    </label>
                    <select
                      value={filters.bathrooms}
                      onChange={(e) => setFilters((f) => ({ ...f, bathrooms: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-sky-500 transition-colors"
                    >
                      <option value="any">Any Bathrooms</option>
                      <option value="1">1 Bathroom</option>
                      <option value="2+">2+ Bathrooms</option>
                    </select>
                  </div>
                </div>

                {/* Quick toggle check buttons */}
                <div className="space-y-2 pt-1">
                  <label className="flex items-center gap-2.5 text-xs text-slate-700 font-sans font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.hasVirtualTour}
                      onChange={(e) => setFilters((f) => ({ ...f, hasVirtualTour: e.target.checked }))}
                      className="w-4.5 h-4.5 text-sky-500 focus:ring-sky-400 bg-slate-100 border-slate-300 rounded cursor-pointer"
                    />
                    Requires Virtual 3D Tour
                  </label>

                  <label className="flex items-center gap-2.5 text-xs text-slate-700 font-sans font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.availableOnly}
                      onChange={(e) => setFilters((f) => ({ ...f, availableOnly: e.target.checked }))}
                      className="w-4.5 h-4.5 text-sky-500 focus:ring-sky-400 bg-slate-100 border-slate-300 rounded cursor-pointer"
                    />
                    Available Immediately
                  </label>
                </div>

                {/* Extra Specific Shore Amenities tags filter */}
                <div className="space-y-2 border-t border-slate-150 pt-4">
                  <label className="text-slate-500 text-[10px] font-sans font-bold uppercase tracking-wide block mb-2">
                    Premium Coastal Inclusion
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {['Ocean View', 'Direct Beach Access', 'EV Charging', 'Pool', 'Pet Friendly'].map((item) => {
                      const isSelected = filters.amenities.includes(item);
                      return (
                        <button
                          key={item}
                          onClick={() => toggleAmenityFilter(item)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-sans font-medium border cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </aside>

            {/* Main Listings Grid - تم زيادة مساحة العرض وتدعيم الـ 4 أعمدة في الشاشات الفائقة */}
            <div className="lg:col-span-8 xl:col-span-9 flex flex-col h-full space-y-4">
              
              {/* Active filters display bar */}
              <div className="flex items-center justify-between bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
                <div className="flex items-center gap-1.5 text-slate-500 text-xs font-sans">
                  <SlidersHorizontal className="w-4.5 h-4.5" />
                  <span>
                    Returned <b className="text-slate-900 font-bold">{filteredProperties.length}</b> verified rentals
                  </span>
                  {filters.city && (
                    <span className="bg-sky-100 text-sky-800 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" /> {filters.city}
                    </span>
                  )}
                </div>
                
                <span className="text-[10px] text-slate-400 font-sans tracking-wide">
                  Updated: Today
                </span>
              </div>

              {/* Grid block - يدعم الآن 3 كروت و 4 كروت تلقائياً لملء المساحات الفارغة */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onOpenDetails={(p) => setSelectedPropertyForDetails(p)}
                    onOpenChat={handleStartChatWithProperty}
                  />
                ))}
              </div>

              {filteredProperties.length === 0 && (
                <div className="text-center py-24 bg-white border border-slate-100 rounded-3xl space-y-3.5 shadow-sm">
                  <SlidersHorizontal className="w-12 h-12 mx-auto text-slate-300 animate-pulse" />
                  <div>
                    <h4 className="font-sans font-extrabold text-slate-900 text-base">No Coastal Matches Found</h4>
                    <p className="text-slate-500 text-xs mt-1 max-w-[340px] mx-auto leading-relaxed">
                      We couldn't secure listings aligning with your filtered metrics. Try adjusting price ceilings or removing checking rules to reveal other California shoreline properties.
                    </p>
                  </div>
                  <button
                    onClick={clearAllFilters}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs py-2 px-4 rounded-xl font-bold cursor-pointer transition-all shadow-md inline-block"
                  >
                    View All Shoreline Rentals
                  </button>
                </div>
              )}

            </div>

          </div>
        ) : (
          /* Live Chat Portal Tab */
          <div className="animate-in fade-in duration-300">
            <LandlordChat
              threads={threads}
              onSendMessage={handleSendMessage}
              activePropertyId={activeThreadId}
              onSelectThread={setActiveThreadId}
              propertiesList={PROPERTIES}
            />
          </div>
        )}

      </main>

      {/* Property Details Modal Overlay */}
      {selectedPropertyForDetails && (
        <PropertyDetailsModal
          property={selectedPropertyForDetails}
          onClose={() => setSelectedPropertyForDetails(null)}
          onOpenChat={handleStartChatWithProperty}
        />
      )}

      {/* Aesthetic Coastline footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-500 text-xs py-10 px-6 mt-12 w-full">
        <div className="max-w-[1550px] w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1.5 rounded text-sky-400">
              <Compass className="w-4 h-4" />
            </div>
            <span className="text-slate-200 font-sans font-bold">Coastal CA Rentals</span>
          </div>
          <p className="text-center md:text-right text-[11px] font-sans leading-relaxed block max-w-sm">
            Providing high-resolution shoreline properties, interactive virtual sweeps, and direct secure messaging integrations with local property managers.
          </p>
        </div>
      </footer>

    </div>
  );
}