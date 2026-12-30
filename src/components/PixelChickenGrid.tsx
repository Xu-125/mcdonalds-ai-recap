import type { CSSProperties } from 'react';

const DRUMSTICK_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' shape-rendering='crispEdges'%3E%3Crect x='0' y='8' width='2' height='2' fill='%23fff2dc'/%3E%3Crect x='1' y='7' width='2' height='2' fill='%23fff2dc'/%3E%3Crect x='2' y='8' width='2' height='2' fill='%23ffe1a0'/%3E%3Crect x='3' y='7' width='2' height='2' fill='%23e0a04c'/%3E%3Crect x='4' y='5' width='3' height='3' fill='%23d98a3c'/%3E%3Crect x='5' y='3' width='3' height='3' fill='%23f0ad54'/%3E%3Crect x='6' y='2' width='3' height='2' fill='%23e59a45'/%3E%3Crect x='8' y='3' width='2' height='3' fill='%23c9752e'/%3E%3Crect x='7' y='5' width='3' height='3' fill='%23e3a04c'/%3E%3Crect x='5' y='7' width='4' height='2' fill='%23c9752e'/%3E%3Crect x='6' y='4' width='2' height='1' fill='%23ffd27d'/%3E%3Crect x='7' y='6' width='2' height='1' fill='%23f5bd6d'/%3E%3C/svg%3E";

export default function PixelChickenGrid() {
  return (
    <div className="px-chicken-grid" aria-hidden="true">
      {Array.from({ length: 500 }, (_, i) => {
        const col = i % 50;
        const row = Math.floor(i / 50);
        return (
          <i
            key={i}
            className="px-drumstick"
            style={{
              '--d': `${(col + row) * 0.035}s`,
              backgroundImage: `url("${DRUMSTICK_SVG}")`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
