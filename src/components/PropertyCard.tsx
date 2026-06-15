import React, { useState } from 'react';
import { Property } from '../types';
import { Bed, Bath, Maximize2, ArrowRight, Calendar, Sparkles } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onOpenDetails: (property: Property) => void;
  onOpenChat: (property: Property) => void;
}

export default function PropertyCard({
  property,
  onOpenDetails,
  onOpenChat
}: PropertyCardProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Formatting date elegantly (e.g., Jun 15)
  const formatAvailableDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Property Imagery Zone */}
      <div className="relative aspect-video overflow-hidden bg-slate-900 shrink-0">
        <img
          src={property.images[activeImageIdx]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Shadow overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20 pointer-events-none"></div>

        {/* Carousel indicator dots - visible on hover */}
        {isHovered && property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 bg-slate-950/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIdx(idx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  activeImageIdx === idx ? 'bg-sky-400 w-3' : 'bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}

        {/* Visual Highlights Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[calc(100%-120px)]">
          {property.isAvailable ? (
            <span className="bg-emerald-500 text-white text-[10px] font-sans font-bold px-2 py-1 rounded-md tracking-wider flex items-center gap-1 shadow-md whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
              AVAILABLE NOW
            </span>
          ) : (
            <span className="bg-amber-600 text-white text-[10px] font-sans font-bold px-2 py-1 rounded-md tracking-wider flex items-center gap-1 shadow-md whitespace-nowrap">
              <Calendar className="w-3 h-3" />
              WAITLIST ({formatAvailableDate(property.availableFrom)})
            </span>
          )}

          {property.hasVirtualTour && (
            <span className="bg-sky-500 text-white text-[10px] font-sans font-bold px-2 py-1 rounded-md tracking-wider flex items-center gap-1 shadow-md whitespace-nowrap">
              <Sparkles className="w-3 h-3 animate-pulse" />
              VIRTUAL TOUR
            </span>
          )}
        </div>

        {/* Price Label floating box */}
        <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl shadow-lg z-10">
          <span className="font-mono text-white text-sm font-bold block">${property.price.toLocaleString()}</span>
          <span className="text-slate-300 text-[10px] font-sans font-medium block text-right mt-0.5">/ month</span>
        </div>

        {/* Coastal City Tag label */}
        <div className="absolute bottom-3 right-3 bg-white/10 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-md text-[10px] text-white font-sans font-medium tracking-wide">
          {property.city}
        </div>
      </div>

      {/* Details Area */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-slate-500 text-[11px] font-sans tracking-wide uppercase font-semibold truncate max-w-[70%]">
              {property.neighborhood}
            </span>
            <span className="text-amber-500 text-xs font-semibold font-sans flex items-center gap-0.5 shrink-0">
              ★ {property.landlord.rating}
            </span>
          </div>

          <h4
            onClick={() => onOpenDetails(property)}
            className="font-sans font-medium text-slate-900 text-lg tracking-tight hover:text-sky-500 transition-colors duration-200 cursor-pointer line-clamp-1 mb-2"
          >
            {property.title}
          </h4>

          <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed mb-4 h-8">
            {property.description}
          </p>

          {/* Quick Specifications Grid */}
          <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 mb-4 text-xs font-sans">
            <div className="flex items-center gap-1.5 border-r border-slate-200/60 pr-1 select-none min-w-0">
              <Bed className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">
                <b className="font-semibold text-slate-800">{property.bedrooms}</b> Bed
              </span>
            </div>
            <div className="flex items-center gap-1.5 border-r border-slate-200/60 px-1 select-none min-w-0">
              <Bath className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">
                <b className="font-semibold text-slate-800">{Math.floor(property.bathrooms)}</b> Bath
              </span>
            </div>
            <div className="flex items-center gap-1.5 pl-1 select-none min-w-0">
              <Maximize2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">
                <b className="font-semibold text-slate-800">{property.sqft}</b> SqFt
              </span>
            </div>
          </div>
        </div>

        {/* Action zone / Landlord miniature - تم إصلاح تداخل البيانات هنا بالكامل */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 w-full">
          
          {/* الجزء الأيسر: بيانات المضيف */}
          <div className="flex items-center gap-2 min-w-[110px] flex-1">
            <img
              src={property.landlord.avatar}
              alt={property.landlord.name}
              className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-slate-800 text-[11px] font-sans font-medium block truncate leading-tight">
                {property.landlord.name}
              </span>
              <span className="text-slate-400 text-[9px] font-sans block truncate mt-0.5">
                {property.landlord.responseRate} rate
              </span>
            </div>
          </div>

          {/* الجزء الأيمن: أزرار التواصل */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onOpenChat(property)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition-all border border-slate-200 cursor-pointer whitespace-nowrap"
            >
              Message
            </button>
            <button
              onClick={() => onOpenDetails(property)}
              className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-medium rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow-sm shadow-sky-500/10 whitespace-nowrap"
            >
              Tour Room
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}