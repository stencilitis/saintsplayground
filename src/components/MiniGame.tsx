import { useEffect, useRef, useState } from 'react';

interface MiniGameProps {
  onJump: () => void;
  onCoin: () => void;
  onHit: () => void;
}

export function MiniGame({ onJump, onCoin, onHit }: MiniGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    const saved = localStorage.getItem('kirsten_arcade_highscore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(false);

  const stateRef = useRef({
    playerY: 140,
    vy: 0,
    isJumping: false,
    obstacles: [] as { x: number; w: number; h: number }[],
    coins: [] as { x: number; y: number; collected: boolean }[],
    frame: 0,
    score: 0,
    speed: 4.2,
  });

  const startGame = () => {
    stateRef.current = {
      playerY: 140,
      vy: 0,
      isJumping: false,
      obstacles: [],
      coins: [],
      frame: 0,
      score: 0,
      speed: 4.2,
    };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  const jump = () => {
    if (!running) {
      startGame();
      return;
    }
    if (!stateRef.current.isJumping) {
      stateRef.current.vy = -10.5;
      stateRef.current.isJumping = true;
      onJump();
    }
  };

  useEffect(() => {
    if (!running) return;
    let animId = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loop = () => {
      const s = stateRef.current;
      s.frame += 1;
      s.speed = Math.min(7.5, 4.2 + s.frame * 0.0012);

      // Physics
      s.vy += 0.55;
      s.playerY += s.vy;
      if (s.playerY >= 140) {
        s.playerY = 140;
        s.vy = 0;
        s.isJumping = false;
      }

      // Spawn bugs
      if (s.frame % 95 === 0) {
        s.obstacles.push({ x: canvas.width + 20, w: 26, h: 26 });
      }
      // Spawn coins
      if (s.frame % 65 === 0) {
        s.coins.push({ x: canvas.width + 20, y: 95 + Math.random() * 45, collected: false });
      }

      // Clear
      ctx.fillStyle = '#3B7BE6';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Ground
      ctx.fillStyle = '#B84A1E';
      ctx.fillRect(0, 170, canvas.width, 30);
      ctx.fillStyle = '#1A1A1A';
      ctx.fillRect(0, 170, canvas.width, 4);

      // Player (Kirsten pixel sprite)
      ctx.fillStyle = '#E52E2E';
      ctx.fillRect(48, s.playerY, 28, 30);
      ctx.fillStyle = '#FFD147';
      ctx.fillRect(52, s.playerY + 6, 20, 10);
      ctx.fillStyle = '#1A1A1A';
      ctx.strokeRect(48, s.playerY, 28, 30);

      // Update & draw coins
      for (const c of s.coins) {
        c.x -= s.speed;
        if (!c.collected) {
          ctx.fillStyle = '#FFD147';
          ctx.beginPath();
          ctx.arc(c.x, c.y, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#1A1A1A';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Coin collision
          if (Math.abs(c.x - 62) < 22 && Math.abs(c.y - (s.playerY + 15)) < 24) {
            c.collected = true;
            s.score += 10;
            setScore(s.score);
            onCoin();
          }
        }
      }
      s.coins = s.coins.filter((c) => c.x > -20 && !c.collected);

      // Update & draw bugs
      for (const o of s.obstacles) {
        o.x -= s.speed;
        ctx.fillStyle = '#1A1A1A';
        ctx.fillRect(o.x, 144, o.w, o.h);
        ctx.fillStyle = '#E52E2E';
        ctx.fillRect(o.x + 5, 149, 6, 6);
        ctx.fillRect(o.x + 15, 149, 6, 6);

        // Collision
        if (o.x < 72 && o.x + o.w > 50 && s.playerY + 28 > 144) {
          onHit();
          setRunning(false);
          setGameOver(true);
          if (s.score > highScore) {
            setHighScore(s.score);
            localStorage.setItem('kirsten_arcade_highscore', String(s.score));
          }
          return;
        }
      }
      s.obstacles = s.obstacles.filter((o) => o.x > -30);

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [running, highScore, onCoin, onHit]);

  return (
    <div className="bg-[#1A1A1A] text-[#FFF7D6] p-4 sm:p-6 pixel-box">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="font-pixel text-sm sm:text-base text-[#FFD147]">BUG BASH: COIN RUNNER</h3>
          <p className="text-xs text-[#FFF7D6]/80 mt-1">Tap / Click / Space to jump over software bugs & collect coins!</p>
        </div>
        <div className="font-pixel text-xs flex gap-4">
          <span>SCORE: {score}</span>
          <span className="text-[#FFD147]">BEST: {highScore}</span>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={600}
          height={200}
          onClick={jump}
          className="w-full h-44 sm:h-52 bg-[#3B7BE6] border-4 border-[#FFF7D6] cursor-pointer block"
        />
        {!running && (
          <div
            onClick={jump}
            className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center cursor-pointer"
          >
            <p className="font-pixel text-base sm:text-lg text-[#FFD147] mb-3">
              {gameOver ? 'GAME OVER!' : 'READY PLAYER 2?'}
            </p>
            <button className="px-4 py-2 bg-[#E52E2E] text-[#FFF7D6] font-pixel text-xs pixel-btn">
              {gameOver ? 'PLAY AGAIN' : 'PRESS START'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
