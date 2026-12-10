import { useMemo, type CSSProperties } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  driftX: number;
  color: string;
}

const PARTICLE_COLORS = ['#10b981', '#22c55e', '#34d399', '#14b8a6', '#059669'];

export default function ParticleSystem() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: (i * 4.7 + 2) % 98,
      size: 5 + (i % 4) * 2.5,
      delay: -(i * 0.9),
      duration: 11 + (i % 5) * 2.5,
      driftX: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => {
        const style: CSSProperties & Record<string, string> = {
          left: `${particle.x}%`,
          bottom: '-16px',
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          backgroundColor: particle.color,
          boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
          animationDelay: `${particle.delay}s`,
          '--duration': `${particle.duration}s`,
          '--drift-x': `${particle.driftX}px`,
        };

        return (
          <div
            key={particle.id}
            className="absolute rounded-full animate-float-particle"
            style={style}
          />
        );
      })}
    </div>
  );
}
