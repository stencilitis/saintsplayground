import { useState, useEffect, useRef } from 'react';
import {
  SKILLS,
  EXPERIENCES,
  PROJECTS,
  CERTIFICATIONS,
  type ProjectItem,
  type CertificationItem,
} from './data/portfolioData';
import { useSound } from './hooks/useSound';
import { QuestionBlock } from './components/QuestionBlock';
import { MiniGame } from './components/MiniGame';
import { FastModeView } from './components/FastModeView';
import {
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Zap,
  Trophy,
  Gamepad2,
  ExternalLink,
  Code2,
  Briefcase,
  Phone,
  Camera,
  X,
  Flag,
  Sparkles,
  Check,
  Copy,
  Music,
} from 'lucide-react';

export function App() {
  const [fastMode, setFastMode] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [coins, setCoins] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [activeWorld, setActiveWorld] = useState('TITLE');
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [certFilter, setCertFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [bgmMuted, setBgmMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showSecretGallery, setShowSecretGallery] = useState(false);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { playCoin, playJump, playPowerUp, playHit } = useSound(soundEnabled);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const handleCollectCoin = (msg?: string) => {
    setCoins((c) => c + 1);
    playCoin();
    if (msg) showToast(msg);
  };

  // Main theme song autoplay + loop + first-interaction fallback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    audio.muted = bgmMuted;

    const tryPlay = () => {
      audio.play().catch(() => {
        // Browser blocked autoplay; will start on first user interaction
      });
    };

    tryPlay();

    const unlock = () => {
      if (audio.paused && !bgmMuted) {
        tryPlay();
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [bgmMuted]);

  // Konami code easter egg
  useEffect(() => {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let idx = 0;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === seq[idx]) {
        idx++;
        if (idx === seq.length) {
          playPowerUp();
          setNightMode((n) => !n);
          setCoins((c) => c + 10);
          showToast('★ STAR POWER! Konami Code activated (+10 Coins)!');
          idx = 0;
        }
      } else {
        idx = 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playPowerUp]);

  // Scroll world tracker
  useEffect(() => {
    const sections = [
      { id: 'hero', label: 'TITLE' },
      { id: 'world-1-1', label: '1-1' },
      { id: 'world-1-2', label: '1-2' },
      { id: 'world-2', label: '2-1' },
      { id: 'world-3', label: '3-1' },
      { id: 'world-4', label: '4-1' },
      { id: 'bonus-world', label: 'BONUS' },
      { id: 'arcade', label: 'ARCADE' },
      { id: 'contact', label: 'FINAL' },
    ];
    const onScroll = () => {
      const y = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= y) {
          setActiveWorld(sections[i].label);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (fastMode) {
    return <FastModeView onExitFastMode={() => setFastMode(false)} />;
  }

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter(
          (p) =>
            p.category === projectFilter ||
            p.tech.some((t) => t.toLowerCase().includes(projectFilter.toLowerCase()))
        );

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  const bgMain = nightMode ? 'bg-[#1A1A1A] text-[#FFF7D6]' : 'bg-[#3B7BE6] text-[#1A1A1A]';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgMain}`}>
      <audio ref={audioRef} src="/audio/theme.mp3" loop autoPlay preload="auto" />
      {/* STICKY PIXEL HUD */}
      <header className="sticky top-0 z-50 bg-[#1A1A1A] text-[#FFF7D6] border-b-4 border-[#FFD147] px-3 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-5 font-pixel text-[10px] sm:text-xs">
            <a href="#hero" className="text-[#FFD147] hover:underline">
              KIRSTEN ×1
            </a>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-[#FFD147] border border-[#FFF7D6] animate-coin" />
              ×{String(coins).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline text-[#43B047]">WORLD {activeWorld}</span>
          </div>

          <nav className="hidden md:flex items-center gap-4 font-silk text-xs">
            <a href="#world-1-1" className="hover:text-[#FFD147]">1-1 ABOUT</a>
            <a href="#world-1-2" className="hover:text-[#FFD147]">1-2 SKILLS</a>
            <a href="#world-2" className="hover:text-[#FFD147]">2-1 EXP</a>
            <a href="#world-3" className="hover:text-[#FFD147]">3-1 PROJECTS</a>
            <a href="#bonus-world" className="hover:text-[#FFD147]">★ CERTS</a>
            <a href="#arcade" className="hover:text-[#FFD147]">ARCADE</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setBgmMuted((m) => !m)}
              aria-label="Toggle Main Theme Song"
              title={bgmMuted ? 'Unmute Theme Song' : 'Mute Theme Song'}
              className="px-2 py-1.5 bg-[#3D2C22] border-2 border-[#FFF7D6] text-[#FFF7D6] hover:bg-[#573f31] cursor-pointer flex items-center gap-1 font-pixel text-[9px]"
            >
              <Music className={`w-3.5 h-3.5 ${bgmMuted ? 'text-gray-400 line-through' : 'text-[#43B047]'}`} />
              <span className="hidden sm:inline">{bgmMuted ? 'BGM OFF' : 'BGM ON'}</span>
            </button>
            <button
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label="Toggle 8-bit sound"
              title={soundEnabled ? 'Mute 8-bit SFX' : 'Enable 8-bit SFX'}
              className="p-1.5 bg-[#3D2C22] border-2 border-[#FFF7D6] text-[#FFF7D6] hover:bg-[#573f31] cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#FFD147]" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                setNightMode((n) => !n);
                playPowerUp();
              }}
              aria-label="Toggle Day/Night Mode"
              title="Toggle Day / Underground Mode"
              className="p-1.5 bg-[#3D2C22] border-2 border-[#FFF7D6] text-[#FFF7D6] hover:bg-[#573f31] cursor-pointer"
            >
              {nightMode ? <Sun className="w-4 h-4 text-[#FFD147]" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setFastMode(true)}
              className="px-2.5 py-1.5 bg-[#E52E2E] text-[#FFF7D6] font-pixel text-[9px] sm:text-[10px] border-2 border-[#FFF7D6] flex items-center gap-1 hover:bg-[#c92222] cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              FAST MODE
            </button>
          </div>
        </div>
      </header>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#FFD147] text-[#1A1A1A] p-4 pixel-box font-bold text-sm animate-bounce">
          {toast}
        </div>
      )}

      {/* TITLE SCREEN / HERO */}
      <section
        id="hero"
        className={`relative min-h-[88vh] flex flex-col justify-between pt-12 pb-0 overflow-hidden ${
          nightMode ? 'bg-[#1A1A1A]' : 'bg-[#3B7BE6]'
        }`}
      >
        {/* Decorative floating clouds */}
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-8 relative z-10 flex-1 flex flex-col items-center justify-center text-center">
          <div className="inline-block px-4 py-1.5 bg-[#1A1A1A] text-[#FFD147] font-pixel text-[10px] sm:text-xs mb-6 pixel-box-sm">
            PLAYER 2 HAS ENTERED THE GAME
          </div>

          {/* Multicolor chunky block title inspired by 3 DAYS TO GO */}
          <h1 className="font-pixel text-3xl sm:text-5xl md:text-6xl leading-tight tracking-wider mb-4 select-none">
            <span className="text-[#FFF7D6] drop-shadow-[4px_4px_0_#1A1A1A]">K</span>
            <span className="text-[#FFD147] drop-shadow-[4px_4px_0_#1A1A1A]">I</span>
            <span className="text-[#E52E2E] drop-shadow-[4px_4px_0_#1A1A1A]">R</span>
            <span className="text-[#43B047] drop-shadow-[4px_4px_0_#1A1A1A]">S</span>
            <span className="text-[#FFF7D6] drop-shadow-[4px_4px_0_#1A1A1A]">T</span>
            <span className="text-[#FFD147] drop-shadow-[4px_4px_0_#1A1A1A]">E</span>
            <span className="text-[#E52E2E] drop-shadow-[4px_4px_0_#1A1A1A]">N</span>
            <br />
            <span className="text-[#FFD147] drop-shadow-[4px_4px_0_#1A1A1A]">M</span>
            <span className="text-[#FFF7D6] drop-shadow-[4px_4px_0_#1A1A1A]">A</span>
            <span className="text-[#43B047] drop-shadow-[4px_4px_0_#1A1A1A]">R</span>
            <span className="text-[#E52E2E] drop-shadow-[4px_4px_0_#1A1A1A]">T</span>
            <span className="text-[#FFD147] drop-shadow-[4px_4px_0_#1A1A1A]">I</span>
            <span className="text-[#FFF7D6] drop-shadow-[4px_4px_0_#1A1A1A]">N</span>
          </h1>

          <p className="font-silk text-sm sm:text-lg text-[#FFF7D6] bg-[#1A1A1A]/80 px-4 py-2 rounded mb-8">
            Software Engineer · Student Leader · AI &amp; Full-Stack Builder
          </p>

          {/* Select Your Mode Panel */}
          <div
            className={`bg-[#FFF7D6] text-[#1A1A1A] p-5 sm:p-6 pixel-box max-w-xl w-full mb-8 ${
              nightMode ? 'rainbow-glow' : ''
            }`}
          >
            <p className="font-pixel text-xs mb-4 text-[#3D2C22]">SELECT YOUR MODE:</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="#world-1-1"
                onClick={() => playJump()}
                className="px-4 py-3 bg-[#E52E2E] text-[#FFF7D6] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center justify-center gap-2 animate-blink"
              >
                <Gamepad2 className="w-4 h-4" />
                PRESS START
              </a>
              <button
                onClick={() => setFastMode(true)}
                className="px-4 py-3 bg-[#FFD147] text-[#1A1A1A] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                FAST MODE
              </button>
              <a
                href="#bonus-world"
                className="px-4 py-3 bg-[#43B047] text-[#FFF7D6] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center justify-center gap-2"
              >
                <Trophy className="w-4 h-4" />
                TROPHY ROOM
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <QuestionBlock factIndex={0} onCollectCoin={handleCollectCoin} />
            <span className="font-silk text-xs text-[#FFF7D6] bg-[#1A1A1A]/75 px-3 py-1.5 rounded">
              ← Hit ? blocks for coins &amp; fun facts!
            </span>
          </div>
        </div>

        {/* Brick ground footer */}
        <div className="h-12 w-full brick-ground" />
      </section>

      {/* WORLD 1-1: ABOUT ME (PLAYER SELECT) */}
      <section id="world-1-1" className="py-16 px-4 sm:px-8 bg-[#FFF7D6] text-[#1A1A1A] border-b-4 border-[#1A1A1A]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className="font-pixel text-xs text-[#E52E2E]">WORLD 1-1</span>
              <h2 className="font-pixel text-xl sm:text-3xl mt-1">PLAYER SELECT: ABOUT ME</h2>
            </div>
            <QuestionBlock factIndex={1} onCollectCoin={handleCollectCoin} />
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="bg-[#3B7BE6] p-3 pixel-box">
                <img
                  src="/photos/kirsten-leather.webp"
                  alt="Kirsten Martin portrait"
                  className="w-full h-80 object-cover border-4 border-[#1A1A1A]"
                />
                <div className="mt-3 bg-[#1A1A1A] text-[#FFD147] p-2.5 font-pixel text-[10px] flex justify-between">
                  <span>CLASS: SWE / AI</span>
                  <span>LVL: YEAR 3</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <p className="text-base sm:text-lg font-bold leading-relaxed">
                Hi! I’m <span className="text-[#E52E2E]">Kirsten Martin</span>, a BSc (Hons) Software Engineering student at the University of Stirling (Ras Al Khaimah) with a <span className="underline decoration-[#FFD147] decoration-4">4.0 GPA</span> in my SQA Advanced Diploma.
              </p>
              <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
                I build full-stack web apps, 3D WebGL experiences, and end-to-end ML pipelines—and I serve as Vice President of the Stirling Student Council. I thrive under pressure, love leading teams, and ship fast.
              </p>

              {/* Player Stats */}
              <div className="bg-white p-4 pixel-box-sm space-y-3">
                <h3 className="font-pixel text-xs text-[#3D2C22]">PLAYER STATS</h3>
                {[
                  { label: 'SQA Diploma GPA', val: '4.0 / 4.0', pct: '100%', color: 'bg-[#43B047]' },
                  { label: 'Student Election Rank', val: '#1 of 156', pct: '99%', color: 'bg-[#FFD147]' },
                  { label: 'Full-Stack & AI/CV', val: 'Production Ready', pct: '92%', color: 'bg-[#3B7BE6]' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-xs font-extrabold mb-1">
                      <span>{stat.label}</span>
                      <span>{stat.val}</span>
                    </div>
                    <div className="w-full h-4 bg-gray-200 border-2 border-[#1A1A1A]">
                      <div className={`h-full ${stat.color}`} style={{ width: stat.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORLD 1-2: SKILLS (POWER-UP INVENTORY) */}
      <section id="world-1-2" className="py-16 px-4 sm:px-8 bg-[#FFD147] text-[#1A1A1A] border-b-4 border-[#1A1A1A]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className="font-pixel text-xs text-[#1A1A1A]">WORLD 1-2</span>
              <h2 className="font-pixel text-xl sm:text-3xl mt-1">POWER-UP INVENTORY</h2>
              <p className="text-sm font-bold mt-2">Click any skill to filter matching projects in World 3!</p>
            </div>
            <QuestionBlock factIndex={2} onCollectCoin={handleCollectCoin} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {SKILLS.map((skill) => (
              <a
                key={skill.name}
                href="#world-3"
                onClick={() => {
                  setProjectFilter(skill.projectTag);
                  playPowerUp();
                }}
                className="bg-[#FFF7D6] p-3 pixel-btn flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-silk uppercase px-1.5 py-0.5 bg-[#1A1A1A] text-[#FFD147]">
                    {skill.category.split(' ')[0]}
                  </span>
                  <span className="font-pixel text-[10px] text-[#E52E2E]">LV.{skill.level}</span>
                </div>
                <p className="font-extrabold text-sm mt-1">{skill.name}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* WORLD 2: EXPERIENCE (THE LEVEL PATH) */}
      <section
        id="world-2"
        className={`py-16 px-4 sm:px-8 border-b-4 border-[#1A1A1A] ${
          nightMode ? 'bg-[#1A1A1A] text-[#FFF7D6]' : 'bg-[#3B7BE6] text-[#FFF7D6]'
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="font-pixel text-xs text-[#FFD147]">WORLD 2-1</span>
              <h2 className="font-pixel text-xl sm:text-3xl mt-1">EXPERIENCE: LEVEL PATH</h2>
            </div>
            <QuestionBlock factIndex={3} onCollectCoin={handleCollectCoin} />
          </div>

          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <div
                key={exp.id}
                className="bg-[#FFF7D6] text-[#1A1A1A] p-5 sm:p-6 pixel-box relative"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-[#43B047] text-[#FFF7D6] font-pixel text-[10px] mb-2">
                      CHECKPOINT {i + 1}
                    </span>
                    <h3 className="font-extrabold text-lg sm:text-xl">{exp.role}</h3>
                    <p className="font-bold text-sm text-[#3B7BE6]">{exp.company} · {exp.location}</p>
                  </div>
                  <span className="font-silk text-xs bg-[#1A1A1A] text-[#FFD147] px-3 py-1">
                    {exp.period}
                  </span>
                </div>

                <ul className="list-disc list-inside text-sm space-y-1 text-gray-800 mb-3">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>

                <div className="pt-3 border-t-2 border-dashed border-gray-300 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#E52E2E]">
                    ★ BOSS DEFEATED: {exp.bossDefeated}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-[#FFD147] border border-[#1A1A1A] text-[11px] font-bold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORLD 3: PROJECTS (MARIO MAKER TILE-GRID) */}
      <section id="world-3" className="py-16 px-4 sm:px-8 bg-[#FFF7D6] text-[#1A1A1A] border-b-4 border-[#1A1A1A]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <span className="font-pixel text-xs text-[#E52E2E]">WORLD 3-1</span>
              <h2 className="font-pixel text-xl sm:text-3xl mt-1">PROJECTS: ARCADE CABINETS</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Web', 'AI/CV', 'Backend', '3D'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-3 py-1.5 font-pixel text-[10px] pixel-btn ${
                    projectFilter === cat ? 'bg-[#E52E2E] text-[#FFF7D6]' : 'bg-white text-[#1A1A1A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
              {!['All', 'Web', 'AI/CV', 'Backend', '3D'].includes(projectFilter) && (
                <button
                  onClick={() => setProjectFilter('All')}
                  className="px-3 py-1.5 font-pixel text-[10px] pixel-btn bg-[#FFD147] text-[#1A1A1A]"
                >
                  FILTER: {projectFilter} ✕
                </button>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <div key={proj.id} className="bg-white p-5 pixel-box flex flex-col justify-between">
                <div>
                  <div
                    className="h-3 w-full mb-3 border border-[#1A1A1A]"
                    style={{ backgroundColor: proj.color }}
                  />
                  <span className="font-silk text-[11px] uppercase text-gray-500">{proj.category}</span>
                  <h3 className="font-extrabold text-lg mt-0.5 mb-2">{proj.title}</h3>
                  <p className="text-sm text-gray-700 mb-4">{proj.highlight}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-[#FFF7D6] border border-[#1A1A1A] text-xs font-bold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t-2 border-gray-100">
                  <button
                    onClick={() => {
                      setSelectedProject(proj);
                      playCoin();
                    }}
                    className="flex-1 py-2 bg-[#FFD147] text-[#1A1A1A] font-pixel text-[10px] pixel-btn"
                  >
                    INFO
                  </button>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-2 bg-[#43B047] text-[#FFF7D6] font-pixel text-[10px] pixel-btn flex items-center gap-1"
                    >
                      PLAY <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub repository"
                      className="px-3 py-2 bg-[#1A1A1A] text-[#FFF7D6] font-pixel text-[10px] pixel-btn flex items-center"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORLD 4: LEADERSHIP & INVOLVEMENT (THE CASTLE) */}
      <section id="world-4" className="py-16 px-4 sm:px-8 bg-[#3D2C22] text-[#FFF7D6] border-b-4 border-[#1A1A1A]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className="font-pixel text-xs text-[#FFD147]">WORLD 4-1</span>
              <h2 className="font-pixel text-xl sm:text-3xl mt-1">THE CASTLE: LEADERSHIP</h2>
            </div>
            <QuestionBlock factIndex={4} onCollectCoin={handleCollectCoin} />
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="bg-[#1A1A1A] p-4 pixel-box-sm border-[#FFD147]">
                <h3 className="font-pixel text-xs text-[#FFD147] mb-1">VICE PRESIDENT (2026–2027)</h3>
                <p className="font-bold text-sm">Stirling Student Council — University-wide</p>
                <p className="text-xs text-gray-300 mt-1">
                  Representing the student body to university administration and coordinating campus-wide technical &amp; social initiatives.
                </p>
              </div>
              <div className="bg-[#1A1A1A] p-4 pixel-box-sm border-[#FFD147]">
                <h3 className="font-pixel text-xs text-[#43B047] mb-1">JOINT SECRETARY · #1 OF 156</h3>
                <p className="font-bold text-sm">SQA Student Council (2025–2026)</p>
                <p className="text-xs text-gray-300 mt-1">
                  Elected #1 out of 156 candidates; expanded student information reach by 70% through digital media.
                </p>
              </div>
              <div className="bg-[#1A1A1A] p-4 pixel-box-sm border-[#FFD147]">
                <h3 className="font-pixel text-xs text-[#E52E2E] mb-1">VARSITY STUDENT ATHLETE</h3>
                <p className="font-bold text-sm">University Women’s Volleyball Team (Open Position)</p>
                <p className="text-xs text-gray-300 mt-1">
                  Also active in BITS Pilani Sportsfest, Stirling Freshman Orientation, &amp; Pasig City Science High School leadership.
                </p>
              </div>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-3">
              <img
                src="/photos/kirsten-camera-1.webp"
                alt="Kirsten at BITS Sports Festival 2025"
                className="w-full h-56 object-cover border-4 border-[#FFD147]"
              />
              <img
                src="/photos/kirsten-camera-2.webp"
                alt="Kirsten with Canon camera at BSF 2025"
                className="w-full h-56 object-cover border-4 border-[#FFD147]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BONUS WORLD: CERTIFICATIONS (TROPHY ROOM) */}
      <section id="bonus-world" className="py-16 px-4 sm:px-8 bg-[#FFF7D6] text-[#1A1A1A] border-b-4 border-[#1A1A1A]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <span className="font-pixel text-xs text-[#43B047]">BONUS WORLD</span>
              <h2 className="font-pixel text-xl sm:text-3xl mt-1">TROPHY ROOM: CERTIFICATIONS</h2>
              <p className="text-xs font-bold text-gray-600 mt-1">
                Placeholder slots ready for your certificate PDFs/images &amp; verification links.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Academic', 'Technical', 'Awards', 'Leadership'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCertFilter(cat)}
                  className={`px-3 py-1.5 font-pixel text-[10px] pixel-btn ${
                    certFilter === cat ? 'bg-[#FFD147] text-[#1A1A1A]' : 'bg-white text-[#1A1A1A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCerts.map((cert) => (
              <div key={cert.id} className="bg-white p-4 pixel-box-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`px-2 py-0.5 font-pixel text-[9px] border border-[#1A1A1A] ${
                        cert.rarity === 'Gold'
                          ? 'bg-[#FFD147] text-[#1A1A1A]'
                          : 'bg-gray-200 text-[#1A1A1A]'
                      }`}
                    >
                      ★ {cert.rarity.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-bold text-gray-500">{cert.date}</span>
                  </div>
                  <h3 className="font-extrabold text-sm leading-snug">{cert.title}</h3>
                  <p className="text-xs font-bold text-[#3B7BE6] mt-1">{cert.issuer}</p>
                  <p className="text-xs text-gray-600 mt-2">{cert.description}</p>
                </div>
                {cert.imageUrl ? (
                  <button
                    onClick={() => {
                      setSelectedCert(cert);
                      playCoin();
                    }}
                    className="mt-4 w-full py-2 bg-[#3B7BE6] text-[#FFF7D6] font-pixel text-[9px] pixel-btn"
                  >
                    VIEW CERTIFICATE
                  </button>
                ) : cert.isPlaceholder ? (
                  <div className="mt-4 pt-2 border-t border-dashed border-gray-300 text-[10px] font-silk text-gray-500">
                    [ PLACEHOLDER: ADD CERT FILE ]
                  </div>
                ) : (
                  <div className="mt-4 pt-2 border-t border-dashed border-gray-300 text-[10px] font-silk text-[#43B047]">
                    ✓ VERIFIED CREDENTIAL
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCADE MINI-GAME */}
      <section id="arcade" className="py-16 px-4 sm:px-8 bg-[#3B7BE6] border-b-4 border-[#1A1A1A]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 text-[#FFF7D6]">
            <span className="font-pixel text-xs text-[#FFD147]">ARCADE CABINET</span>
            <h2 className="font-pixel text-xl sm:text-3xl mt-1">PLAY THE MINI-GAME</h2>
          </div>
          <MiniGame onJump={playJump} onCoin={playCoin} onHit={playHit} />
        </div>
      </section>

      {/* FINAL LEVEL: CONTACT (WARP PIPE & FLAGPOLE) */}
      <footer id="contact" className="py-16 px-4 sm:px-8 bg-[#1A1A1A] text-[#FFF7D6]">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#43B047] text-[#FFF7D6] font-pixel text-xs mb-4 pixel-box-sm">
            <Flag className="w-4 h-4" />
            COURSE CLEAR!
          </div>
          <h2 className="font-pixel text-2xl sm:text-3xl text-[#FFD147] mb-3">LET’S BUILD SOMETHING TOGETHER</h2>
          <p className="text-sm text-gray-300 mb-8 max-w-xl mx-auto">
            Thanks for playing! Reach out for Software Engineering roles, AI/ML collaborations, or student leadership initiatives.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <button
              onClick={() => {
                navigator.clipboard.writeText('contact.kiramartin@gmail.com');
                setCopiedEmail(true);
                playCoin();
                setTimeout(() => setCopiedEmail(false), 2500);
              }}
              className="px-4 py-2.5 bg-[#E52E2E] text-[#FFF7D6] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center gap-2"
            >
              {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedEmail ? 'EMAIL COPIED!' : 'contact.kiramartin@gmail.com'}
            </button>

            <a
              href="https://linkedin.com/in/kirstensaintmartin"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 bg-[#3B7BE6] text-[#FFF7D6] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" /> LINKEDIN
            </a>

            <a
              href="https://github.com/stencilitis"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 bg-[#FFF7D6] text-[#1A1A1A] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center gap-2"
            >
              <Code2 className="w-4 h-4" /> GITHUB
            </a>

            <a
              href="https://instagram.com/cigarobrews"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 bg-[#FFD147] text-[#1A1A1A] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center gap-2"
            >
              <Camera className="w-4 h-4" /> @cigarobrews
            </a>

            <button
              onClick={() => setPhoneRevealed((p) => !p)}
              className="px-4 py-2.5 bg-[#3D2C22] text-[#FFF7D6] font-pixel text-[10px] sm:text-xs pixel-btn flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              {phoneRevealed ? '+971 56 716 1964' : 'REVEAL PHONE'}
            </button>
          </div>

          {/* Secret Warp Pipe Easter Egg */}
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => {
                setShowSecretGallery(true);
                playPowerUp();
              }}
              className="px-4 py-2 bg-[#43B047] text-[#FFF7D6] font-pixel text-[10px] pixel-btn flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              ENTER SECRET WARP PIPE
            </button>
            <p className="text-[11px] text-gray-400 mt-4">
              Fan-made, Super Mario-inspired portfolio for Kirsten Martin. Not affiliated with Nintendo.
            </p>
          </div>
        </div>
      </footer>

      {/* PROJECT INFO MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-[#FFF7D6] text-[#1A1A1A] max-w-lg w-full p-6 pixel-box relative">
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-3 right-3 p-1 bg-[#E52E2E] text-[#FFF7D6] border-2 border-[#1A1A1A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="font-pixel text-[10px] text-[#3B7BE6]">{selectedProject.category}</span>
            <h3 className="font-pixel text-base sm:text-lg mt-1 mb-4">{selectedProject.title}</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-extrabold text-[#E52E2E]">PROBLEM:</p>
                <p>{selectedProject.problem}</p>
              </div>
              <div>
                <p className="font-extrabold text-[#43B047]">SOLUTION:</p>
                <p>{selectedProject.solution}</p>
              </div>
              <div>
                <p className="font-extrabold text-[#3B7BE6]">WHAT I LEARNED:</p>
                <p>{selectedProject.learned}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE LIGHTBOX MODAL */}
      {selectedCert && selectedCert.imageUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#FFF7D6] text-[#1A1A1A] max-w-3xl w-full p-5 pixel-box relative">
            <button
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate"
              className="absolute top-3 right-3 p-1 bg-[#E52E2E] text-[#FFF7D6] border-2 border-[#1A1A1A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-pixel text-sm sm:text-base mb-1">{selectedCert.title}</h3>
            <p className="text-xs font-bold text-[#3B7BE6] mb-3">
              {selectedCert.issuer} · {selectedCert.date}
            </p>
            <img
              src={selectedCert.imageUrl}
              alt={selectedCert.title}
              className="w-full max-h-[70vh] object-contain border-4 border-[#1A1A1A] bg-white"
            />
          </div>
        </div>
      )}

      {/* SECRET WARP PIPE GALLERY MODAL */}
      {showSecretGallery && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-[#1A1A1A] text-[#FFF7D6] max-w-2xl w-full p-6 pixel-box rainbow-glow relative">
            <button
              onClick={() => setShowSecretGallery(false)}
              aria-label="Close secret gallery"
              className="absolute top-3 right-3 p-1 bg-[#E52E2E] text-[#FFF7D6] border-2 border-[#FFF7D6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="font-pixel text-xs text-[#FFD147]">★ SECRET AREA UNLOCKED!</span>
            <h3 className="font-pixel text-lg mt-1 mb-4">BEHIND THE CODE</h3>
            <p className="text-sm text-gray-300 mb-4">
              When I’m not shipping code or leading Student Council, I’m playing varsity volleyball, shooting photography, or chasing sunsets.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/photos/kirsten-window.webp"
                alt="Kirsten by the window at night"
                className="w-full h-60 object-cover border-4 border-[#FFD147]"
              />
              <img
                src="/photos/kirsten-beach.webp"
                alt="Kirsten at the beach"
                className="w-full h-60 object-cover border-4 border-[#FFD147]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
