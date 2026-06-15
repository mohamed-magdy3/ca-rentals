import React, { useState } from 'react';
import { Property } from '../types';
import VirtualTour from './VirtualTour';
import { X, Bed, Bath, Maximize2, Sparkles, MapPin, Check, ChevronRight, MessageSquare, Compass, ShieldCheck } from 'lucide-react';

interface PropertyDetailsModalProps {
  property: Property;
  onClose: () => void;
  onOpenChat: (property: Property) => void;
}

export default function PropertyDetailsModal({
  property,
  onClose,
  onOpenChat
}: PropertyDetailsModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'gallery' | 'tour'>('gallery');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden border border-slate-100 max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Sticky Header */}
        <div className="border-b border-slate-100 p-6 flex items-center justify-between bg-slate-50">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] bg-sky-100 text-sky-800 font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {property.city} RENTAL
              </span>
              <span className="text-[10px] bg-slate-200 text-slate-700 font-sans font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-slate-500" />
                VERIFIED PLATFORM LISTING
              </span>
            </div>
            <h3 className="font-sans font-bold text-slate-900 text-xl sm:text-2xl tracking-tight leading-none">
              {property.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-200/60 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-full transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroller zone */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Quick tab filters - Gallery view OR Virtual Tour view */}
          <div className="flex items-center justify-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit mx-auto border border-slate-200">
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-6 py-2 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'gallery'
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              High-Res Coast Gallery
            </button>
            <button
              onClick={() => setActiveTab('tour')}
              className={`px-6 py-2 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'tour'
                  ? 'bg-sky-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Virtual 3D Tour
            </button>
          </div>

          {/* Tab Screen Display */}
          {activeTab === 'gallery' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Grand Main Photo Stage */}
              <div className="lg:col-span-8 space-y-3">
                <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-950 border border-slate-100 group">
                  <img
                    src={property.images[activeImageIdx]}
                    alt={property.title}
                    className="w-full h-full object-cover transition-all"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                  
                  <div className="absolute bottom-4 left-4 bg-slate-950/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded-xl text-[10px] text-slate-200 font-sans tracking-wide">
                    Listing facade {activeImageIdx + 1} of {property.images.length}
                  </div>
                </div>

                {/* Micro thumbnail sliders */}
                <div className="flex gap-2.5 overflow-x-auto pb-1 select-none">
                  {property.images.map((image, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative w-24 aspect-video rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                        activeImageIdx === idx ? 'border-sky-500 scale-95 shadow-md' : 'border-slate-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={image} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick side detail column with map pins */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
                  <div className="text-slate-500 text-[10px] font-mono tracking-wider uppercase font-bold">
                    PREMIUM SPECIFICATIONS
                  </div>
                  
                  <div className="space-y-4 text-sm font-sans text-slate-800">
                    <div className="flex items-center justify-between border-b border-slate-200/50 pb-2.5">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400" /> Location
                      </span>
                      <span className="font-semibold text-slate-900 text-right">{property.neighborhood}</span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-200/50 pb-2.5">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Bed className="w-4 h-4 text-slate-400" /> Bedroom structure
                      </span>
                      <span className="font-semibold text-slate-900">{property.bedrooms} Beds</span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-200/50 pb-2.5">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-slate-400" /> Bath count
                      </span>
                      <span className="font-semibold text-slate-900">{property.bathrooms} Baths</span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-200/50 pb-2.5">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Maximize2 className="w-4 h-4 text-slate-400" /> Dimension
                      </span>
                      <span className="font-semibold text-slate-900">{property.sqft.toLocaleString()} SqFt</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-slate-400" /> Availability
                      </span>
                      <span className={`font-semibold ${property.isAvailable ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {property.isAvailable ? 'Now Available' : `Post-Lease (${new Date(property.availableFrom).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-sky-50 border border-sky-100 rounded-2xl p-5 text-center">
                  <span className="text-sky-700 text-[10px] font-sans font-bold tracking-widest block uppercase mb-1">
                    ESTIMATED PRICING
                  </span>
                  <div className="text-slate-900 font-mono text-3xl font-extrabold flex items-baseline justify-center gap-1">
                    ${property.price.toLocaleString()}
                    <span className="text-xs font-sans text-slate-500 font-normal">/ month</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-sans mt-1.5 leading-relaxed">
                    Includes beach preserve maintenance fees, water utilities, and security coverage.
                  </p>
                </div>
              </div>

            </div>
          ) : (
            /* Virtual Tour View Stage */
            <div className="space-y-4 animate-in fade-in duration-300">
              <VirtualTour rooms={property.tourRooms} onClose={() => setActiveTab('gallery')} />
            </div>
          )}

          {/* Details & Bento Grid Features */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-slate-100 pt-8">
            {/* Left description block */}
            <div className="md:col-span-8 space-y-6">
              <div className="space-y-3">
                <h4 className="font-sans font-bold text-slate-950 text-lg">
                  About this Beachside Sanctuary
                </h4>
                <p className="text-slate-650 text-sm leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              {/* Amenities List */}
              <div className="space-y-3">
                <h4 className="font-sans font-bold text-slate-950 text-lg">
                  Amenities & Luxury Inclusions
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl"
                    >
                      <div className="w-5 h-5 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3px]" />
                      </div>
                      <span className="text-slate-700 text-xs font-sans font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side contact Card column */}
            <div className="md:col-span-4">
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-5 sticky top-4">
                <div className="text-slate-550 text-[10px] font-sans font-bold tracking-wider uppercase block border-b border-slate-200/60 pb-2">
                  LISTING OWNER & MANAGER
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={property.landlord.avatar}
                    alt={property.landlord.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-sans font-bold text-slate-900 text-base">
                      {property.landlord.name}
                    </h5>
                    <span className="text-slate-500 text-xs font-sans block">
                      {property.landlord.role}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed font-sans italic">
                  "{property.landlord.bio}"
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 text-center text-xs font-sans text-slate-800">
                  <div className="bg-white border border-slate-150 p-2.5 rounded-xl">
                    <span className="text-slate-400 text-[10px] block">Response Rate</span>
                    <span className="font-mono font-bold text-slate-900">{property.landlord.responseRate}</span>
                  </div>
                  <div className="bg-white border border-slate-150 p-2.5 rounded-xl">
                    <span className="text-slate-400 text-[10px] block">Replies Within</span>
                    <span className="font-sans font-bold text-slate-900 truncate block">{property.landlord.responseTime}</span>
                  </div>
                </div>

                {/* Direct Action Link with Landlord */}
                <button
                  onClick={() => {
                    onOpenChat(property);
                    onClose();
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-slate-900/10"
                >
                  <MessageSquare className="w-4 h-4" />
                  Live Secure Landlord Chat
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
