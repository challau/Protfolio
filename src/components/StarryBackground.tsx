import React, { useMemo } from 'react';

interface Star {
  id: number;
  top: number; // percentage
  left: number; // percentage
  size: number; // px
  duration: number; // seconds
  delay: number; // seconds
  opacity: number;
  color: string;
  isSparkle?: boolean;
}

export const StarryBackground: React.FC = () => {
  // Generate a fixed set of random stars on initial mount
  const stars = useMemo<Star[]>(() => {
    const starCount = 85;
    const colors = [
      '#ffffff',
      '#cbd5e1',
      '#818cf8',
      '#c084fc',
      '#38bdf8',
      '#a855f7'
    ];

    return Array.from({ length: starCount }, (_, i) => {
      const isSparkle = i % 9 === 0; // ~10% micro-stars
      return {
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: isSparkle ? Math.random() * 4 + 8 : Math.random() * 2 + 1,
        duration: Math.random() * 4 + 3, // 3s - 7s cycle
        delay: Math.random() * 5,
        opacity: Math.random() * 0.6 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        isSparkle
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full transition-opacity"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.isSparkle ? `${star.size * 1.5}px` : `${star.size}px`,
            height: star.isSparkle ? `${star.size * 1.5}px` : `${star.size}px`,
            backgroundColor: star.isSparkle ? 'transparent' : star.color,
            boxShadow: star.size > 2 && !star.isSparkle ? `0 0 ${star.size * 2}px ${star.color}` : 'none',
            animation: `twinkle ${star.duration}s ease-in-out infinite alternate ${star.delay}s, floatSlow ${star.duration * 2}s ease-in-out infinite alternate ${star.delay}s`,
            willChange: 'transform, opacity'
          }}
        >
          {star.isSparkle && (
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full text-indigo-400 dark:text-indigo-300 opacity-75"
              fill="currentColor"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
