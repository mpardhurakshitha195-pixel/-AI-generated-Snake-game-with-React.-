import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'SYS_MEM_DUMP_01.dat', artist: 'NULL_PROCESS', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'CORRUPTED_CACHE.wav', artist: 'GHOST_IN_MACHINE', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 3, title: 'OVERCLOCK_TEST_00.bin', artist: 'UNKNOWN_ENTITY', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback prevented:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
        audioRef.current.play().catch(e => {
            console.error(e);
            setIsPlaying(false);
        });
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => skipForward();

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="w-full border-glitch p-6 bg-black font-pixel relative overflow-hidden">
      
      <audio 
         ref={audioRef} 
         src={currentTrack.url} 
         preload="metadata"
      />

      {/* Subsystem Header */}
      <div className="border-b-4 border-[#ff00ff] pb-3 mb-4 flex justify-between items-center relative z-10">
         <span className="text-3xl text-[#00ffff] font-bold">AUDIO_THREAD_v1.0</span>
         <span className={`text-2xl font-bold ${isPlaying ? 'text-[#ff00ff] animate-pulse' : 'text-gray-600'}`}>
           ● REC
         </span>
      </div>

      <div className="text-left relative z-10 space-y-1 my-6">
        <h3 className="text-2xl md:text-3xl font-bold text-[#ff00ff] truncate bg-black inline-block px-1">
          {currentTrack.title}
        </h3>
        <br />
        <p className="text-xl text-[#00ffff] uppercase tracking-wider bg-black inline-block px-1 mt-2">
          AUTHOR: {currentTrack.artist}
        </p>
      </div>

      <div className="flex items-center justify-between mt-6 bg-[#00ffff]/10 p-4 border-2 border-[#00ffff] relative z-10">
        <button 
          onClick={toggleMute}
          className="p-2 text-white hover:text-[#ff00ff] transition-colors focus:outline-none"
        >
          {isMuted ? <VolumeX size={32} /> : <Volume2 size={32} />}
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={skipBack}
            className="p-2 border-2 border-transparent hover:border-[#ff00ff] text-white transition-colors focus:outline-none bg-black"
          >
            <SkipBack size={32} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-4 border-4 border-[#00ffff] bg-black text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black hover:border-black transition-all focus:outline-none shadow-[4px_4px_0_#ff00ff]"
          >
            {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={skipForward}
            className="p-2 border-2 border-transparent hover:border-[#ff00ff] text-white transition-colors focus:outline-none bg-black"
          >
            <SkipForward size={32} fill="currentColor" />
          </button>
        </div>

        {/* Symmetry spacer */}
        <div className="w-[48px]"></div>
      </div>

      {/* Glitch equalizer */}
      <div className="flex justify-between items-end gap-1 h-12 mt-6 relative z-10 overflow-hidden px-2">
        {[...Array(16).keys()].map((i) => {
           const isActive = isPlaying;
           const rnd = Math.random();
           return (
             <div 
                key={i} 
                className={`w-full ${isActive ? 'bg-[#ff00ff]' : 'bg-[#00ffff]/30'}`}
                style={{
                   animation: isActive ? `glitch-eq ${0.1 + rnd * 0.4}s steps(3, end) infinite alternate` : 'none',
                   height: isActive ? `${rnd * 80 + 20}%` : '10%'
                }}
             />
           )
        })}
      </div>
      
      <style>{`
        @keyframes glitch-eq {
          0% { transform: scaleY(0.3) skewX(0deg); }
          50% { transform: scaleY(1.2) skewX(20deg); }
          100% { transform: scaleY(0.8) skewX(-10deg); }
        }
      `}</style>

      {/* Scanline overlay for the player */}
      <div className="absolute inset-0 pointer-events-none z-0 mix-blend-overlay opacity-30"
           style={{ background: 'repeating-linear-gradient(0deg, #00ffff 0px, transparent 2px, transparent 4px)', backgroundSize: '100% 4px' }} />
    </div>
  );
}
