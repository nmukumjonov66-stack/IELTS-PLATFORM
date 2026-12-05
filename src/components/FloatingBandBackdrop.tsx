import { useEffect, useRef } from 'react';

interface FloatingBandBackdropProps {
  variant: 'intro' | 'dashboard';
}

interface FloatingBandItem {
  score: string;
  positionClass: string;
  sizeClass: string;
  gradientClass: string;
  animClass: string;
  delay: string;
  depthX: number;
  depthY: number;
}

const INTRO_BANDS: FloatingBandItem[] = [
  {
    score: '9.0',
    positionClass: 'top-[8%] left-[4%] sm:left-[6%]',
    sizeClass: 'text-[5.5rem] sm:text-[8.5rem] lg:text-[10.5rem]',
    gradientClass:
      'from-violet-600/24 via-purple-500/18 to-blue-600/22 dark:from-violet-400/28 dark:via-purple-400/20 dark:to-blue-400/24',
    animClass: 'animate-band-float-a',
    delay: '-2s',
    depthX: 28,
    depthY: 20,
  },
  {
    score: '8.5',
    positionClass: 'top-[14%] right-[4%] sm:right-[7%]',
    sizeClass: 'text-[4.75rem] sm:text-[7.25rem] lg:text-[9rem]',
    gradientClass:
      'from-blue-600/22 via-indigo-500/16 to-violet-600/20 dark:from-blue-400/24 dark:via-indigo-400/18 dark:to-violet-400/22',
    animClass: 'animate-band-float-b',
    delay: '-6s',
    depthX: -22,
    depthY: 16,
  },
  {
    score: '8.0',
    positionClass: 'bottom-[15%] left-[14%] sm:left-[26%]',
    sizeClass: 'text-[4.25rem] sm:text-[6.5rem] lg:text-[8rem]',
    gradientClass:
      'from-purple-600/20 via-violet-500/14 to-sky-500/18 dark:from-purple-400/22 dark:via-violet-400/16 dark:to-blue-400/20',
    animClass: 'animate-band-float-c',
    delay: '-9s',
    depthX: 18,
    depthY: -20,
  },
  {
    score: '7.5',
    positionClass: 'bottom-[10%] right-[8%] sm:right-[14%]',
    sizeClass: 'text-[4rem] sm:text-[6rem] lg:text-[7.5rem]',
    gradientClass:
      'from-indigo-600/18 via-blue-500/14 to-purple-600/18 dark:from-indigo-400/20 dark:via-blue-400/15 dark:to-purple-400/20',
    animClass: 'animate-band-float-a',
    delay: '-12s',
    depthX: -16,
    depthY: -14,
  },
];

const DASHBOARD_BANDS: FloatingBandItem[] = [
  {
    score: '9.0',
    positionClass: 'top-[2%] right-[3%] sm:right-[5%]',
    sizeClass: 'text-[5rem] sm:text-[7.5rem] lg:text-[9rem]',
    gradientClass:
      'from-violet-600/16 via-purple-500/12 to-blue-600/16 dark:from-violet-400/20 dark:via-purple-400/14 dark:to-blue-400/18',
    animClass: 'animate-band-float-a',
    delay: '-3s',
    depthX: 22,
    depthY: 16,
  },
  {
    score: '8.5',
    positionClass: 'top-[28%] left-[1%] sm:left-[2%]',
    sizeClass: 'text-[4.25rem] sm:text-[6.25rem] lg:text-[7.75rem]',
    gradientClass:
      'from-blue-600/15 via-indigo-500/11 to-violet-600/14 dark:from-blue-400/18 dark:via-indigo-400/13 dark:to-violet-400/16',
    animClass: 'animate-band-float-b',
    delay: '-7s',
    depthX: -18,
    depthY: 14,
  },
  {
    score: '8.0',
    positionClass: 'top-[54%] right-[4%] sm:right-[8%]',
    sizeClass: 'text-[4.25rem] sm:text-[6rem] lg:text-[7.5rem]',
    gradientClass:
      'from-purple-600/14 via-violet-500/10 to-blue-500/14 dark:from-purple-400/18 dark:via-violet-400/12 dark:to-blue-400/16',
    animClass: 'animate-band-float-c',
    delay: '-10s',
    depthX: 16,
    depthY: -18,
  },
  {
    score: '7.5',
    positionClass: 'bottom-[4%] left-[10%] sm:left-[18%]',
    sizeClass: 'text-[3.75rem] sm:text-[5.5rem] lg:text-[6.75rem]',
    gradientClass:
      'from-indigo-600/13 via-blue-500/10 to-purple-600/13 dark:from-indigo-400/16 dark:via-blue-400/12 dark:to-purple-400/16',
    animClass: 'animate-band-float-a',
    delay: '-14s',
    depthX: -14,
    depthY: -12,
  },
];

export function FloatingBandBackdrop({ variant }: FloatingBandBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let frameId = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;

    const applyTransformVars = () => {
      frameId = 0;
      el.style.setProperty('--parallax-x', `${targetX.toFixed(3)}`);
      el.style.setProperty('--parallax-y', `${(targetY + scrollFactor).toFixed(3)}`);
    };

    const scheduleFrame = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(applyTransformVars);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      targetX = nx;
      targetY = ny;
      scheduleFrame();
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = ((window.scrollY / maxScroll) - 0.5) * 1.1;
      scheduleFrame();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const bands = variant === 'intro' ? INTRO_BANDS : DASHBOARD_BANDS;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      style={{
        ['--parallax-x' as string]: '0',
        ['--parallax-y' as string]: '0',
      }}
    >
      {/* Subtle purple, violet & blue ambient radial glows */}
      <div
        className="animate-orb-drift absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-violet-500/12 dark:bg-violet-600/18 blur-3xl"
      />
      <div
        className="animate-orb-drift absolute top-[28%] -right-28 w-[30rem] h-[30rem] rounded-full bg-blue-500/10 dark:bg-blue-600/16 blur-3xl"
        style={{ animationDelay: '-8s' }}
      />
      <div
        className="animate-orb-drift absolute -bottom-24 left-[25%] w-[26rem] h-[26rem] rounded-full bg-purple-500/10 dark:bg-purple-600/14 blur-3xl"
        style={{ animationDelay: '-15s' }}
      />

      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 opacity-[0.32] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.14) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Floating animated IELTS band typography with parallax */}
      {bands.map((item) => (
        <div
          key={`${variant}-${item.score}`}
          className={`absolute ${item.positionClass} transition-transform duration-300 ease-out`}
          style={{
            transform: `translate3d(calc(var(--parallax-x, 0) * ${item.depthX}px), calc(var(--parallax-y, 0) * ${item.depthY}px), 0)`,
            willChange: 'transform',
          }}
        >
          <div
            className={`${item.animClass}`}
            style={{ animationDelay: item.delay }}
          >
            <span
              className={`block font-display font-bold tabular-nums tracking-tighter leading-none bg-gradient-to-br ${item.gradientClass} bg-clip-text text-transparent`}
              style={{
                fontSize: undefined,
                WebkitTextStroke: '1px rgba(139, 92, 246, 0.08)',
              }}
            >
              <span className={item.sizeClass}>{item.score}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
