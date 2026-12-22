import React, { useEffect, useRef } from 'react';

const STREAM_LABELS = ['IAM-001', '0% RETENTION', 'EVIDENCE', 'SHA-256', 'VERIFIED'];

export default function HeroParticleStream() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let baseParticles = [];
    const comets = [];
    const halos = [];
    const beamPackets = [];
    const mouse = { x: -9999, y: -9999, radius: 34 };
    let apexGlow = 0;
    let packetCooldown = 0;
    let animId;

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || 680;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isDesktop = width >= 768;
      const cx = isDesktop ? width * 0.25 : width * 0.5;
      const cy = isDesktop ? height * 0.5 : height * 0.24;
      const circleRadius = isDesktop ? Math.min(155, width * 0.13) : 95;

      const off = document.createElement('canvas');
      off.width = Math.ceil(width);
      off.height = Math.ceil(height);
      const offCtx = off.getContext('2d');
      offCtx.fillStyle = '#000';
      offCtx.font = `800 ${Math.floor(circleRadius * 1.45)}px Inter, sans-serif`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillText('A', cx, cy + 6);

      const imgData = offCtx.getImageData(0, 0, off.width, off.height).data;
      baseParticles = [];
      const step = 4.8;

      for (let y = cy - circleRadius; y <= cy + circleRadius; y += step) {
        for (let x = cx - circleRadius; x <= cx + circleRadius; x += step) {
          const jx = x + (Math.random() - 0.5) * 3;
          const jy = y + (Math.random() - 0.5) * 3;
          const distFromCenter = Math.hypot(jx - cx, jy - cy);
          if (distFromCenter > circleRadius) continue;

          const px = Math.floor(jx);
          const py = Math.floor(jy);
          if (px < 0 || py < 0 || px >= off.width || py >= off.height) continue;

          const idx = (py * off.width + px) * 4;
          if (imgData[idx + 3] > 100) continue; // Negative-space "A"

          const edgeFade = 1 - Math.pow(distFromCenter / circleRadius, 2.3);
          if (Math.random() > edgeFade * 0.95 + 0.12) continue;

          const roll = Math.random();
          const colorType = roll > 0.72 ? 'emerald' : roll > 0.35 ? 'white' : 'slate';

          baseParticles.push({
            originX: jx,
            originY: jy,
            x: jx,
            y: jy,
            size: Math.random() * 1.25 + 0.85,
            alpha: (0.45 + Math.random() * 0.55) * (0.5 + 0.5 * edgeFade),
            colorType,
            detached: false,
            respawnTimer: 0,
            fadeIn: 1,
          });
        }
      }
    };

    buildParticles();

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', buildParticles);
    window.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 768;
      const cx = isDesktop ? width * 0.25 : width * 0.5;
      const cy = isDesktop ? height * 0.5 : height * 0.24;
      const apexX = width * 0.5;
      const apexY = isDesktop ? height * 0.5 : height * 0.48;

      // Subtle tactical radar ring around the "A" emblem
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.14)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, isDesktop ? Math.min(165, width * 0.14) : 102, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Volumetric light rays radiating from the focal apex
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const rayCount = 9;
      for (let r = 0; r < rayCount; r++) {
        const spread = ((r - (rayCount - 1) / 2) / rayCount) * 1.15;
        const rayLen = width * 0.42;
        const endX = apexX - Math.cos(spread) * rayLen;
        const endY = apexY - Math.sin(spread) * rayLen;
        const rayGrad = ctx.createLinearGradient(apexX, apexY, endX, endY);
        rayGrad.addColorStop(0, `rgba(52, 211, 153, ${0.06 + apexGlow * 0.08})`);
        rayGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.02)');
        rayGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(apexX, apexY);
        ctx.lineTo(endX, endY - 18);
        ctx.lineTo(endX, endY + 18);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Converging radial guide lines
      for (let i = -4; i <= 4; i++) {
        const startY = cy + i * 36;
        const lineGrad = ctx.createLinearGradient(cx * 0.4, startY, apexX, apexY);
        lineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        lineGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)');
        lineGrad.addColorStop(1, 'rgba(16, 185, 129, 0.16)');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx * 0.4, startY);
        ctx.quadraticCurveTo(apexX * 0.72, startY * 0.5 + apexY * 0.5, apexX, apexY);
        ctx.stroke();
      }

      // Horizontal beam extending rightward from apex
      if (isDesktop) {
        const beamGrad = ctx.createLinearGradient(apexX, apexY, width, apexY);
        beamGrad.addColorStop(0, 'rgba(52, 211, 153, 0.55)');
        beamGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
        beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(apexX, apexY);
        ctx.lineTo(width, apexY);
        ctx.stroke();
      }

      if (packetCooldown > 0) packetCooldown--;

      // Ambient idle dots gliding along radial paths
      if (Math.random() < 0.08 && comets.length < 40) {
        const laneY = cy + (Math.random() - 0.5) * 240;
        comets.push({
          startX: cx * 0.45,
          startY: laneY,
          x: cx * 0.45,
          y: laneY,
          tailX: cx * 0.45,
          tailY: laneY,
          t: 0,
          speed: 0.012 + Math.random() * 0.01,
          colorType: Math.random() > 0.5 ? 'emerald' : 'white',
        });
      }

      // 1. Local Brushing: detach dots into rightward radial comets
      for (let i = 0; i < baseParticles.length; i++) {
        const p = baseParticles[i];
        if (p.detached) {
          p.respawnTimer--;
          if (p.respawnTimer <= 0) {
            p.detached = false;
            p.fadeIn = 0;
          }
          continue;
        }

        if (p.fadeIn < 1) p.fadeIn = Math.min(1, p.fadeIn + 0.04);

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          p.detached = true;
          p.respawnTimer = 95 + Math.floor(Math.random() * 45); // ~1.5-2s elastic return
          comets.push({
            startX: p.x,
            startY: p.y,
            x: p.x,
            y: p.y,
            tailX: p.x,
            tailY: p.y,
            t: 0,
            speed: 0.028 + Math.random() * 0.018,
            colorType: p.colorType,
          });
          continue;
        } else if (dist < mouse.radius * 2.2) {
          // Subtle AI neural-synapse link to cursor
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / (mouse.radius * 2.2)) * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        const a = p.alpha * p.fadeIn;
        ctx.fillStyle =
          p.colorType === 'emerald'
            ? `rgba(52, 211, 153, ${a})`
            : p.colorType === 'white'
            ? `rgba(255, 255, 255, ${a})`
            : `rgba(148, 163, 184, ${a * 0.65})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Comet Trails: glowing head + fading tail toward apex
      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.t += c.speed;
        const ease = 1 - Math.pow(1 - Math.min(c.t, 1), 2);
        const tailEase = 1 - Math.pow(1 - Math.max(0, c.t - 0.14), 2);

        const ctrlX = c.startX + (apexX - c.startX) * 0.55;
        const ctrlY = c.startY * 0.45 + apexY * 0.55;

        c.x = (1 - ease) * (1 - ease) * c.startX + 2 * (1 - ease) * ease * ctrlX + ease * ease * apexX;
        c.y = (1 - ease) * (1 - ease) * c.startY + 2 * (1 - ease) * ease * ctrlY + ease * ease * apexY;

        c.tailX = (1 - tailEase) * (1 - tailEase) * c.startX + 2 * (1 - tailEase) * tailEase * ctrlX + tailEase * tailEase * apexX;
        c.tailY = (1 - tailEase) * (1 - tailEase) * c.startY + 2 * (1 - tailEase) * tailEase * ctrlY + tailEase * tailEase * apexY;

        const tailGrad = ctx.createLinearGradient(c.tailX, c.tailY, c.x, c.y);
        tailGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
        tailGrad.addColorStop(1, c.colorType === 'emerald' ? 'rgba(52, 211, 153, 0.9)' : 'rgba(255, 255, 255, 0.9)');
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.tailX, c.tailY);
        ctx.lineTo(c.x, c.y);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(c.x, c.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (c.t >= 1) {
          apexGlow = Math.min(1, apexGlow + 0.35);
          if (halos.length < 4) {
            halos.push({ r: 4, alpha: 0.75 });
          }
          if (packetCooldown === 0 && beamPackets.length < 3) {
            beamPackets.push({
              x: apexX + 6,
              y: apexY,
              label: STREAM_LABELS[Math.floor(Math.random() * STREAM_LABELS.length)],
              alpha: 1,
            });
            packetCooldown = 30;
          }
          comets.splice(i, 1);
        }
      }

      // 3. Apex Halo Pulse: expanding circular ripple ring
      for (let i = halos.length - 1; i >= 0; i--) {
        const h = halos[i];
        h.r += 1.2;
        h.alpha -= 0.028;
        if (h.alpha <= 0) {
          halos.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(52, 211, 153, ${h.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(apexX, apexY, h.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Focal apex bloom
      apexGlow *= 0.92;
      const glowRadius = 8 + apexGlow * 14;
      const grad = ctx.createRadialGradient(apexX, apexY, 1, apexX, apexY, glowRadius);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.4, 'rgba(16, 185, 129, 0.6)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(apexX, apexY, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // 4. Right Beam Packets: shimmering dot clusters + floating labels
      ctx.font = '500 10px "JetBrains Mono", monospace';
      for (let i = beamPackets.length - 1; i >= 0; i--) {
        const bp = beamPackets[i];
        bp.x += 1.6;
        if (bp.x > width - 120) bp.alpha -= 0.025;
        if (bp.alpha <= 0 || bp.x > width) {
          beamPackets.splice(i, 1);
          continue;
        }

        // Shimmering cluster on the beam
        for (let d = 0; d < 5; d++) {
          ctx.fillStyle = d % 2 === 0 ? `rgba(255, 255, 255, ${bp.alpha})` : `rgba(52, 211, 153, ${bp.alpha})`;
          ctx.beginPath();
          ctx.arc(bp.x - d * 5, bp.y + (Math.random() - 0.5) * 3, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(110, 231, 183, ${bp.alpha})`;
        ctx.fillText(bp.label, bp.x - 10, bp.y - 10);
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildParticles);
      window.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-auto cursor-crosshair select-none"
    />
  );
}
