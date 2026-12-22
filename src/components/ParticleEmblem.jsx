import React, { useEffect, useRef } from 'react';

export default function ParticleEmblem({
  letter = 'A',
  width = 340,
  height = 340,
  dotColor = 'rgba(255, 255, 255, 0.9)',
  accentColor = 'rgba(16, 185, 129, 0.95)',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Draw letter onto offscreen canvas to sample dot positions
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const offCtx = off.getContext('2d');
    offCtx.fillStyle = '#000';
    offCtx.font = `700 ${Math.floor(height * 0.78)}px Inter, sans-serif`;
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText(letter, width / 2, height / 2 + height * 0.04);

    const imgData = offCtx.getImageData(0, 0, width, height).data;
    const gap = 7;
    const particles = [];

    for (let y = 0; y < height; y += gap) {
      for (let x = 0; x < width; x += gap) {
        const idx = (y * width + x) * 4;
        if (imgData[idx + 3] > 128) {
          particles.push({
            originX: x,
            originY: y,
            x: x + (Math.random() - 0.5) * 30,
            y: y + (Math.random() - 0.5) * 30,
            vx: 0,
            vy: 0,
            size: Math.random() * 1.3 + 1.4,
            isAccent: Math.random() > 0.72,
          });
        }
      }
    }

    const mouse = { x: -9999, y: -9999, radius: 75 };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * width;
      mouse.y = ((e.clientY - rect.top) / rect.height) * height;
    };

    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          p.vx -= Math.cos(angle) * force * 6.5;
          p.vy -= Math.sin(angle) * force * 6.5;
        }

        // Spring back to origin
        p.vx += (p.originX - p.x) * 0.08;
        p.vy += (p.originY - p.y) * 0.08;
        p.vx *= 0.82;
        p.vy *= 0.82;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.isAccent ? accentColor : dotColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, [letter, width, height, dotColor, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: `${width}px`, height: `${height}px` }}
      className={`max-w-full cursor-crosshair select-none ${className}`}
    />
  );
}
