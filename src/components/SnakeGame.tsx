import React, { useState, useEffect, useRef } from 'react';

const GRID_SIZE = 20;
type Point = { x: number; y: number };

type GameState = {
  snake: Point[];
  direction: Point;
  food: Point;
  status: 'AWAITING_INPUT' | 'EXECUTE' | 'FATAL_ERROR';
  score: number;
};

export default function SnakeGame() {
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }],
    direction: { x: 0, y: -1 },
    food: { x: 5, y: 5 },
    status: 'AWAITING_INPUT',
    score: 0,
  });

  const lastDirRef = useRef(gameState.direction);
  const pendingDirRef = useRef(gameState.direction);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const lastX = lastDirRef.current.x;
      const lastY = lastDirRef.current.y;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (lastY === 0) pendingDirRef.current = { x: 0, y: -1 };
          e.preventDefault();
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (lastY === 0) pendingDirRef.current = { x: 0, y: 1 };
          e.preventDefault();
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (lastX === 0) pendingDirRef.current = { x: -1, y: 0 };
          e.preventDefault();
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (lastX === 0) pendingDirRef.current = { x: 1, y: 0 };
          e.preventDefault();
          break;
        case ' ':
          setGameState((prev) => {
            if (prev.status === 'AWAITING_INPUT' || prev.status === 'FATAL_ERROR') {
                pendingDirRef.current = { x: 0, y: -1 };
                return {
                    snake: [{ x: 10, y: 10 }],
                    direction: { x: 0, y: -1 },
                    food: { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) },
                    status: 'EXECUTE',
                    score: 0
                };
            }
            return prev;
          });
          e.preventDefault();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (gameState.status !== 'EXECUTE') return;

    const tick = () => {
      setGameState((prev) => {
        if (prev.status !== 'EXECUTE') return prev;

        const head = prev.snake[0];
        const dir = pendingDirRef.current;
        lastDirRef.current = dir;

        const newHead = { x: head.x + dir.x, y: head.y + dir.y };

        // Collisions
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE ||
          prev.snake.some((s) => s.x === newHead.x && s.y === newHead.y)
        ) {
          return { ...prev, status: 'FATAL_ERROR' };
        }

        const newSnake = [newHead, ...prev.snake];
        let newFood = prev.food;
        let newScore = prev.score;

        // Eat Food
        if (newHead.x === newFood.x && newHead.y === newFood.y) {
          newScore += 10;
          while (true) {
            const fx = Math.floor(Math.random() * GRID_SIZE);
            const fy = Math.floor(Math.random() * GRID_SIZE);
            if (!newSnake.some((s) => s.x === fx && s.y === fy)) {
              newFood = { x: fx, y: fy };
              break;
            }
          }
        } else {
          newSnake.pop();
        }

        return {
          ...prev,
          snake: newSnake,
          direction: dir,
          food: newFood,
          score: newScore,
        };
      });
    };

    const speed = Math.max(50, 150 - Math.floor(gameState.score / 50) * 12);
    const interval = setInterval(tick, speed);
    return () => clearInterval(interval);
  }, [gameState.status, gameState.score]);

  const memHex = "0x" + gameState.score.toString(16).toUpperCase().padStart(4, '0');

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-[600px] font-pixel">
      
      {/* Status Bar */}
      <div className="w-full flex justify-between items-center text-xl md:text-3xl font-bold bg-black border-4 border-[#00ffff] p-3 shadow-[6px_6px_0_#ff00ff]">
        <span className="text-[#ff00ff]">STAT: {gameState.status}</span>
        <span className="text-[#00ffff]">MEM: {memHex}</span>
      </div>

      {/* Game Board */}
      <div className="relative w-full aspect-square border-glitch bg-black overflow-hidden screen-tear">
        
        {/* Overlay */}
        {gameState.status !== 'EXECUTE' && (
          <div className="absolute inset-0 z-[30] flex flex-col items-center justify-center bg-black/80 backdrop-blur-[2px]">
            {gameState.status === 'FATAL_ERROR' && (
              <h2 className="text-5xl md:text-7xl font-bold text-[#ff00ff] mb-6 glitch-text text-center leading-tight" data-text="FATAL COLLISION">
                FATAL<br/>COLLISION
              </h2>
            )}
            <p className="text-[#00ffff] text-3xl animate-pulse bg-black p-2 border-2 border-[#ff00ff]">
              &gt; PRESS [SPACE] TO INITIATE
            </p>
          </div>
        )}

        {/* Grid Map Render */}
        <div className="relative w-full h-full z-[10]">
          {/* Food */}
          <div
            className="absolute bg-[#00ffff] shadow-[0_0_10px_#00ffff]"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(gameState.food.x * 100) / GRID_SIZE}%`,
              top: `${(gameState.food.y * 100) / GRID_SIZE}%`,
            }}
          />

          {/* Snake */}
          {gameState.snake.map((segment, i) => {
              const isHead = i === 0;
              return (
                <div
                key={`${segment.x}-${segment.y}-${i}`}
                className={`absolute ${isHead ? 'bg-white z-20' : 'bg-[#ff00ff]'}`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x * 100) / GRID_SIZE}%`,
                  top: `${(segment.y * 100) / GRID_SIZE}%`,
                  border: '1px solid black',
                  transform: isHead ? 'scale(1)' : 'scale(0.9)',
                }}
              />
              )
          })}
        </div>

        {/* Grid scanlines overlay only for the board */}
        <div className="absolute inset-0 pointer-events-none z-[25] opacity-20"
             style={{ backgroundImage: 'linear-gradient(0deg, transparent 48%, rgba(0,255,255,1) 50%, transparent 52%)', backgroundSize: '100% 40px' }} />
      </div>
      
      {/* Instructions Bar */}
      <div className="text-xl md:text-2xl text-black font-bold bg-[#00ffff] px-4 py-2 w-full text-center mix-blend-screen shadow-[-4px_4px_0_#ff00ff]">
         INPUT VECTOR: [W] [A] [S] [D] OR ARROWS
      </div>
    </div>
  );
}
