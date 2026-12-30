import type { CSSProperties } from 'react';

type PixelBurstProps = {
  className?: string;
  count?: number;
};

export default function PixelBurst({ className = '', count = 16 }: PixelBurstProps) {
  return (
    <span className={`px-burst ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = (360 / count) * i;
        const reach = 48 + (i % 4) * 20;
        const delay = (i % 5) * 0.14;
        const size = i % 4 === 0 ? 6 : i % 4 === 1 ? 3 : 5;
        return (
          <i
            key={i}
            style={{
              '--a': `${angle}deg`,
              '--reach': `${reach}px`,
              '--d': `${delay}s`,
              '--sz': `${size}px`,
            } as CSSProperties}
          />
        );
      })}
    </span>
  );
}
