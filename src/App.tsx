import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <main className="min-h-screen relative flex flex-col font-pixel overflow-hidden bg-[#020004]">
      <div className="crt-overlay" />
      <div className="static-grain" />

      {/* Glitching Banner */}
      <header className="p-8 border-b-8 border-[#00ffff] relative w-full mb-4 bg-black screen-tear z-[20]">
        <h1 className="text-5xl md:text-7xl font-bold glitch-text text-white" data-text="SYSTEM OVERRIDE //">
          SYSTEM OVERRIDE //
        </h1>
        <p className="mt-4 text-[#ff00ff] text-xl md:text-3xl tracking-widest uppercase font-bold" style={{ textShadow: "3px 3px 0 #00ffff" }}>
          ERR_CODE: SNAKE_PROTOCOL
        </p>
      </header>

      <div className="flex-1 flex flex-col xl:flex-row items-start justify-center gap-12 p-6 relative w-full max-w-[1400px] mx-auto opacity-95 z-[10]">
        
        {/* Left/Top Canvas (Game) */}
        <div className="flex-[1.5] w-full min-w-[320px] md:min-w-[600px] flex justify-center">
          <SnakeGame />
        </div>

        {/* Right/Bottom Panel (Music & Info) */}
        <div className="flex-1 w-full flex flex-col gap-8 justify-start">
          <MusicPlayer />
          
          <div className="border-glitch-alt p-6 bg-black screen-tear">
            <h4 className="text-[#00ffff] mb-6 text-4xl font-bold glitch-text" data-text="&gt; DIRECTIVE_REQ:">&gt; DIRECTIVE_REQ:</h4>
            <ul className="text-[#ff00ff] text-2xl leading-relaxed flex flex-col gap-4">
              <li>[01] ASSIMILATE DATA CORES</li>
              <li>[02] AVOID FATAL COLLISION</li>
              <li>[03] MAINTAIN AUDIO THREAD</li>
              <li>[04] ABERRATION IS IMMINENT</li>
            </ul>
          </div>

          <div className="bg-[#ff00ff] text-black p-4 text-2xl font-bold uppercase rotate-1 mix-blend-screen shadow-[4px_4px_0_#00ffff]">
            WARNING: DEGRADATION DETECTED
          </div>
        </div>
        
      </div>
    </main>
  );
}
