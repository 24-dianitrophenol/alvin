import { useMemo } from 'react';

interface Flower {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const FLOWER_COLORS = ['#10b981', '#22c55e', '#34d399', '#14b8a6', '#059669', '#6ee7b7'];

export default function FlowerAnimation() {
  const flowers = useMemo<Flower[]>(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: (i * 8.7 + 4) % 94,
      y: (i * 17.3 + 8) % 90,
      size: 36 + (i % 4) * 14,
      delay: (i * 0.65) % 4.5,
      duration: 6 + (i % 4) * 1.5,
      color: FLOWER_COLORS[i % FLOWER_COLORS.length],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {flowers.map((flower) => (
        <div
          key={flower.id}
          className="absolute animate-blossom"
          style={{
            left: `${flower.x}%`,
            top: `${flower.y}%`,
            animationDelay: `${flower.delay}s`,
            animationDuration: `${flower.duration}s`,
          }}
        >
          <svg
            width={flower.size}
            height={flower.size}
            viewBox="0 0 100 100"
            className="opacity-25"
          >
            <g transform="translate(50, 50)">
              {[0, 72, 144, 216, 288].map((angle, index) => (
                <ellipse
                  key={index}
                  cx="0"
                  cy="-24"
                  rx="13"
                  ry="22"
                  fill={flower.color}
                  transform={`rotate(${angle})`}
                />
              ))}
              <circle cx="0" cy="0" r="9" fill="#a7f3d0" />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}
