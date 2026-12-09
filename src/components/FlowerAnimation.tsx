import { useEffect, useState } from 'react';

interface Flower {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

export default function FlowerAnimation() {
  const [flowers, setFlowers] = useState<Flower[]>([]);

  useEffect(() => {
    const colors = ['#f97316', '#fb923c', '#fdba74', '#fb7185', '#f43f5e', '#fbbf24'];
    const newFlowers: Flower[] = [];

    for (let i = 0; i < 15; i++) {
      newFlowers.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 60 + 40,
        delay: Math.random() * 3,
        duration: Math.random() * 4 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    setFlowers(newFlowers);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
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
            className="opacity-30"
          >
            <g transform="translate(50, 50)">
              {[0, 72, 144, 216, 288].map((angle, index) => (
                <ellipse
                  key={index}
                  cx="0"
                  cy="-25"
                  rx="15"
                  ry="25"
                  fill={flower.color}
                  transform={`rotate(${angle})`}
                  className="animate-pulse"
                  style={{
                    animationDelay: `${index * 0.2}s`,
                    animationDuration: '3s',
                  }}
                />
              ))}
              <circle cx="0" cy="0" r="10" fill="#fbbf24" />
            </g>
          </svg>
        </div>
      ))}

      <style>{`
        @keyframes blossom {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            opacity: 0.4;
          }
          100% {
            transform: scale(1) rotate(360deg);
            opacity: 0.3;
          }
        }
        .animate-blossom {
          animation: blossom 4s ease-out infinite;
        }
      `}</style>
    </div>
  );
}
