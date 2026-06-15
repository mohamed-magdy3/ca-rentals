import React, { useState, useEffect, useRef } from 'react';
import { TourRoom } from '../types';
import { Compass, Volume2, VolumeX, Eye, ArrowLeftRight, HelpCircle, Sparkles } from 'lucide-react';

interface VirtualTourProps {
  rooms: TourRoom[];
  initialRoomId?: string;
  onClose?: () => void;
}

export default function VirtualTour({
  rooms,
  initialRoomId,
  onClose
}: VirtualTourProps) {
  const [activeRoomId, setActiveRoomId] = useState(initialRoomId || rooms[0]?.id);
  const [isPlayingWaves, setIsPlayingWaves] = useState(false);
  const [showHelp, setShowHelp] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  // Web Audio ocean waves synthesizer refs to avoid re-creation
  const audioContextRef = useRef<AudioContext | null>(null);
  const waveGainNodeRef = useRef<GainNode | null>(null);
  const audioIntervalRef = useRef<number | null>(null);

  const activeRoom = rooms.find(r => r.id === activeRoomId) || rooms[0];

  // Auto hide instructions after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowHelp(false), 5500);
    return () => clearTimeout(timer);
  }, [activeRoomId]);

  // Clean up Audio on unmount
  useEffect(() => {
    return () => {
      stopOceanWaves();
    };
  }, []);

  // Web Audio Wave Synthesizer
  const toggleOceanWaves = () => {
    if (isPlayingWaves) {
      stopOceanWaves();
    } else {
      startOceanWaves();
    }
  };

  const startOceanWaves = () => {
    try {
      // 1. Initialize AudioContext
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      // 2. Generate White Noise Buffer
      const bufferSize = ctx.sampleRate * 2.5; // 2.5 seconds buffer
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      
      // Fill with noise
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      // 3. Setup Noise Source Node (Looped)
      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      // 4. Setup Filters to synthesize a deep sea rumble
      const lowpassFilter = ctx.createBiquadFilter();
      lowpassFilter.type = 'lowpass';
      lowpassFilter.frequency.value = 240; // deep bass water sound
      lowpassFilter.Q.value = 1.0;

      const bandpassFilter = ctx.createBiquadFilter();
      bandpassFilter.type = 'bandpass';
      bandpassFilter.frequency.value = 400; // surf sound
      bandpassFilter.Q.value = 0.5;

      // Gain Node for dynamic tidal volume swells
      const gainNode = ctx.createGain();
      gainNode.gain.value = 0.05; // start quiet
      waveGainNodeRef.current = gainNode;

      // Connect nodes
      noiseNode.connect(lowpassFilter);
      lowpassFilter.connect(bandpassFilter);
      bandpassFilter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start noise loop
      noiseNode.start(0);

      // 5. Establish slow tidal modulation (swell of waves)
      let r = 0;
      const intervalId = window.setInterval(() => {
        if (!waveGainNodeRef.current) return;
        r += 0.04;
        
        // Sine wave modulation to simulate incoming / outgoing sea waves
        const swell = Math.sin(r);
        const waveIntensity = 0.08 + (swell * 0.07); // oscillates volume between 0.01 and 0.15
        const currentFreq = 250 + (swell * 180); // higher swell sounds brighter
        
        // Smooth changes using Web Audio automation parameters
        waveGainNodeRef.current.gain.setTargetAtTime(waveIntensity, ctx.currentTime, 0.5);
        lowpassFilter.frequency.setTargetAtTime(currentFreq, ctx.currentTime, 0.4);
      }, 100);

      audioIntervalRef.current = intervalId;
      setIsPlayingWaves(true);
    } catch (e) {
      console.error("Failed to compile Web Audio Ocean Synthesizer:", e);
    }
  };

  const stopOceanWaves = () => {
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
      audioIntervalRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {}
      audioContextRef.current = null;
    }
    waveGainNodeRef.current = null;
    setIsPlayingWaves(false);
  };

  const navigateToRoom = (roomId: string) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveRoomId(roomId);
      setTransitioning(false);
    }, 450); // wait for fade transition to complete
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 text-white shadow-xl h-[500px] flex flex-col">
      {/* Header Info Panel */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="bg-slate-950/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 shadow-lg pointer-events-auto">
          <div className="flex items-center gap-1.5 leading-none">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span className="font-sans font-medium text-white text-xs uppercase tracking-wide">
              Virtual Walkthrough
            </span>
          </div>
          <h5 className="font-sans font-bold text-sm text-sky-200 mt-1 select-none">
            {activeRoom.name}
          </h5>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Ambient Oceanic Wave audio toggle */}
          <button
            onClick={toggleOceanWaves}
            className={`p-2.5 rounded-xl border backdrop-blur-md shadow-lg transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
              isPlayingWaves
                ? 'bg-sky-500/20 text-sky-300 border-sky-400'
                : 'bg-slate-950/85 text-slate-300 border-white/10 hover:text-white'
            }`}
            title="Toggle Ambient Sea Waves Ambiance"
          >
            {isPlayingWaves ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">Ocean Surf Sound</span>
          </button>

          <button
            onClick={() => setShowHelp(p => !p)}
            className="p-2.5 bg-slate-950/85 hover:bg-slate-900 border border-white/10 text-slate-300 hover:text-white rounded-xl backdrop-blur-md shadow-lg transition-all cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Tour Viewer stage */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        {/* Active room image */}
        <div
          className={`absolute inset-0 transition-all duration-500 ease-in-out transform ${
            transitioning ? 'opacity-0 scale-98 blur-sm' : 'opacity-100 scale-100 blur-0'
          }`}
        >
          <img
            src={activeRoom.image}
            alt={activeRoom.name}
            className="w-full h-full object-cover select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Ambient Dark gradient at top and bottom to ensure text stays clear */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/45 pointer-events-none"></div>

        {/* Dynamic interactive Hotspots with relative percentages placement */}
        {!transitioning &&
          activeRoom.hotspots.map((spot) => (
            <button
              key={spot.id}
              onClick={() => navigateToRoom(spot.targetRoomId)}
              style={{ top: `${spot.y}%`, left: `${spot.x}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer"
            >
              {/* Pulsing ring visual */}
              <div className="relative flex items-center justify-center">
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-sky-400/40 animate-ping"></span>
                <div className="relative bg-sky-500/90 hover:bg-sky-400 text-white rounded-full p-2 border border-white shadow-xl transition-all scale-100 hover:scale-110">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>

                {/* Hover bubble label */}
                <span className="absolute top-10 whitespace-nowrap bg-slate-950/90 text-white border border-white/15 px-2 py-1 rounded-lg text-[10px] font-sans font-medium tracking-wide shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none transform -translate-y-1 group-hover:translate-y-0">
                  {spot.label}
                </span>
              </div>
            </button>
          ))}

        {/* Mini Navigation Compass Map layout overlay */}
        <div className="absolute bottom-4 left-4 z-20 bg-slate-950/85 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 shadow-lg flex items-center gap-3">
          <Compass className="w-6 h-6 text-sky-400 animate-spin-slow pointer-events-none" />
          <div className="border-l border-white/10 pl-2.5">
            <span className="text-[10px] text-slate-400 font-sans block uppercase tracking-wider">Compass Heading</span>
            <span className="text-xs font-semibold font-mono text-sky-200">
              {activeRoomId === 'room-deck' ? 'W / SW (Oceanfront)' : 'N / NE'}
            </span>
          </div>
        </div>

        {/* Floating Quick Navigation floorplan selectors */}
        <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 bg-slate-950/85 backdrop-blur-md p-1.5 rounded-xl border border-white/10 shadow-lg">
          {rooms.map((rm) => (
            <button
              key={rm.id}
              onClick={() => navigateToRoom(rm.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-sans font-semibold tracking-wide uppercase transition-all cursor-pointer ${
                activeRoomId === rm.id
                  ? 'bg-sky-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {rm.name.split(' ')[0]} {/* first word only for micro layouts */}
            </button>
          ))}
        </div>

        {/* Instruction overlay help text bubble */}
        {showHelp && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 bg-sky-500 text-slate-950 border border-sky-300 text-[11px] font-sans font-semibold px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl animate-bounce">
            <Eye className="w-4 h-4" />
            Click pulsing portal indicators inside rooms to walk around.
          </div>
        )}
      </div>

      {/* Footer descriptor bar */}
      <div className="bg-slate-950 border-t border-white/10 px-6 py-4">
        <p className="text-slate-300 text-xs sm:text-sm font-sans italic leading-relaxed text-center">
          "{activeRoom.description}"
        </p>
      </div>
    </div>
  );
}
