import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  accent?: string;
  className?: string;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  accent = 'rgba(56, 189, 248, 0.22)',
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -5;
    const ry = ((px - 50) / 50) * 5;
    setCoords({ x: px, y: py });
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${hovered ? 'is-hovered' : ''} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hovered
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
    >
      <div
        className="spotlight-glow"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, ${accent}, transparent 65%)`,
        }}
      />
      <div className="spotlight-inner">{children}</div>
    </div>
  );
};

export default SpotlightCard;
