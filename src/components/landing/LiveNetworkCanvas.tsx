import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Activity, Layers } from 'lucide-react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  type: 'hub' | 'alumni' | 'faculty' | 'student';
  label: string;
  sublabel?: string;
  color: string;
  glowColor: string;
  phase: number;
  connections: number[];
}

interface Photon {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
  size: number;
  tailLength: number;
}

interface WaveRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

export const LiveNetworkCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [animationTheme, setAnimationTheme] = useState<'constellation' | 'aurora' | 'cyberGrid'>('constellation');

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let dpr = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;

    const updateSize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    updateSize();

    const isDarkMode = () => document.documentElement.classList.contains('dark');

    // DIU Academic & Industry Ecosystem Nodes
    const hubPresets = [
      { label: 'Daffodil Smart City', sublabel: 'DIU Main Campus', type: 'hub' as const, color: '#6366f1', glow: 'rgba(99, 102, 241, 0.5)' },
      { label: 'bKash FinTech Hub', sublabel: 'Alumni Core Eng', type: 'alumni' as const, color: '#ec4899', glow: 'rgba(236, 72, 153, 0.5)' },
      { label: 'Brain Station 23', sublabel: 'AI & Enterprise Lab', type: 'alumni' as const, color: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.5)' },
      { label: 'Pathao Tech', sublabel: 'Logistics & Scalability', type: 'alumni' as const, color: '#f97316', glow: 'rgba(249, 115, 22, 0.5)' },
      { label: 'Therap (BD) Cloud', sublabel: 'HIPAA Health Tech', type: 'alumni' as const, color: '#10b981', glow: 'rgba(16, 185, 129, 0.5)' },
      { label: 'Dept. of CSE & SWE', sublabel: 'FSIT Innovation Hub', type: 'faculty' as const, color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.5)' },
      { label: 'Optimizely Dhaka', sublabel: 'Staff Frontend Team', type: 'alumni' as const, color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.5)' },
      { label: 'Bengali NLP Lab', sublabel: 'Prof. Syed Research', type: 'faculty' as const, color: '#eab308', glow: 'rgba(234, 179, 8, 0.5)' },
      { label: 'Cyber Security Lab', sublabel: 'Prof. Touhid SWE', type: 'faculty' as const, color: '#14b8a6', glow: 'rgba(20, 184, 166, 0.5)' },
      { label: 'ACM ICPC & Devs', sublabel: 'Competitive Coders', type: 'student' as const, color: '#a855f7', glow: 'rgba(168, 85, 247, 0.5)' },
      { label: 'Samsung R&D Institute', sublabel: 'Core OS & AI Lab', type: 'alumni' as const, color: '#2563eb', glow: 'rgba(37, 99, 235, 0.5)' },
      { label: 'TigerIT Biometrics', sublabel: 'Identity Security', type: 'alumni' as const, color: '#059669', glow: 'rgba(5, 150, 105, 0.5)' },
    ];

    // Build interactive node graph
    const nodes: Node[] = [];
    const nodeCount = Math.max(14, Math.min(Math.floor(width / 50), 28));

    for (let i = 0; i < nodeCount; i++) {
      const preset = hubPresets[i % hubPresets.length];
      const isMajor = i < hubPresets.length;
      const baseRadius = preset.type === 'hub' ? 7 : preset.type === 'faculty' ? 5.5 : preset.type === 'alumni' ? 5 : 4;

      nodes.push({
        x: Math.random() * (width - 100) + 50,
        y: Math.random() * (height - 80) + 40,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        baseRadius,
        radius: baseRadius,
        type: preset.type,
        label: isMajor ? preset.label : `${preset.label.split(' ')[0]} Hub`,
        sublabel: isMajor ? preset.sublabel : undefined,
        color: preset.color,
        glowColor: preset.glow,
        phase: Math.random() * Math.PI * 2,
        connections: []
      });
    }

    // Connect nodes by proximity
    const updateConnections = () => {
      const maxConnectDist = Math.min(width * 0.22, 170);
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].connections = [];
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxConnectDist) {
            nodes[i].connections.push(j);
          }
        }
      }
    };

    updateConnections();

    // Data Photons
    const photons: Photon[] = [];
    const spawnPhoton = () => {
      if (photons.length > 18 || nodes.length < 2) return;
      const fromIdx = Math.floor(Math.random() * nodes.length);
      const conn = nodes[fromIdx].connections;
      if (conn.length > 0) {
        const toIdx = conn[Math.floor(Math.random() * conn.length)];
        photons.push({
          fromNode: fromIdx,
          toNode: toIdx,
          progress: 0,
          speed: 0.006 + Math.random() * 0.012,
          color: nodes[fromIdx].color,
          size: 2.5 + Math.random() * 2,
          tailLength: 12 + Math.random() * 15
        });
      }
    };

    const photonInterval = setInterval(spawnPhoton, 400);

    // Dynamic Wave Ripples on Click & Periodic Ambient Pulses
    const ripples: WaveRipple[] = [];

    // Mouse Interaction
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 170,
      active: false
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      ripples.push({
        x: clickX,
        y: clickY,
        radius: 5,
        maxRadius: 180,
        alpha: 0.8,
        color: isDarkMode() ? '#818cf8' : '#6366f1'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      updateConnections();
    });
    resizeObserver.observe(container);

    // Stardust floating particles
    const stardustCount = 35;
    const stardust = Array.from({ length: stardustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.6 + 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      vx: (Math.random() - 0.5) * 0.2,
      twinkle: Math.random() * Math.PI * 2
    }));

    // Animation Loop
    let time = 0;
    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkMode();

      // ==========================================
      // 1. SUBTLE PERSPECTIVE CYBER GRID (Wave Harmonics)
      // ==========================================
      const gridSpacing = 48;
      ctx.save();
      ctx.lineWidth = 0.5;
      const gridAlpha = dark ? 0.04 : 0.035;

      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.strokeStyle = dark ? `rgba(165, 180, 252, ${gridAlpha})` : `rgba(99, 102, 241, ${gridAlpha})`;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.strokeStyle = dark ? `rgba(165, 180, 252, ${gridAlpha})` : `rgba(99, 102, 241, ${gridAlpha})`;
        const waveOffset = Math.sin(time + y * 0.02) * 2;
        ctx.moveTo(0, y + waveOffset);
        ctx.lineTo(width, y + waveOffset);
        ctx.stroke();
      }
      ctx.restore();

      // ==========================================
      // 2. BACKGROUND STARDUST PARTICLES
      // ==========================================
      for (const star of stardust) {
        star.x += star.vx;
        star.y += star.vy;
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        const twinkle = Math.sin(time * 2 + star.twinkle) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(224, 231, 255, ${star.alpha * twinkle * 0.4})`
          : `rgba(99, 102, 241, ${star.alpha * twinkle * 0.25})`;
        ctx.fill();
      }

      // ==========================================
      // 3. RIPPLE PROPAGATION
      // ==========================================
      for (let r = ripples.length - 1; r >= 0; r--) {
        const ripple = ripples[r];
        ripple.radius += 2.5;
        ripple.alpha *= 0.96;

        ctx.save();
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${ripple.color}${Math.floor(ripple.alpha * 255).toString(16).padStart(2, '0')}`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        if (ripple.alpha < 0.02 || ripple.radius >= ripple.maxRadius) {
          ripples.splice(r, 1);
        }
      }

      // ==========================================
      // 4. NODE PHYSICS & CONSTELLATION NETWORK LINES
      // ==========================================
      const maxConnectDist = Math.min(width * 0.22, 170);

      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];

        // Move
        nodeA.x += nodeA.vx;
        nodeA.y += nodeA.vy;

        // Soft screen bounds bounce
        if (nodeA.x < 30) { nodeA.x = 30; nodeA.vx *= -1; }
        if (nodeA.x > width - 30) { nodeA.x = width - 30; nodeA.vx *= -1; }
        if (nodeA.y < 30) { nodeA.y = 30; nodeA.vy *= -1; }
        if (nodeA.y > height - 30) { nodeA.y = height - 30; nodeA.vy *= -1; }

        // Mouse Gravitational Interaction
        if (mouse.active) {
          const dxM = mouse.x - nodeA.x;
          const dyM = mouse.y - nodeA.y;
          const distM = Math.sqrt(dxM * dxM + dyM * dyM);

          if (distM < mouse.radius) {
            const force = (1 - distM / mouse.radius);
            nodeA.x += dxM * force * 0.03;
            nodeA.y += dyM * force * 0.03;

            // Draw magnetic beam to cursor
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = dark
              ? `rgba(165, 180, 252, ${force * 0.35})`
              : `rgba(99, 102, 241, ${force * 0.25})`;
            ctx.lineWidth = force * 1.5;
            ctx.stroke();
          }
        }

        // Draw Interconnecting Constellation Beams
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnectDist) {
            const alphaRatio = 1 - dist / maxConnectDist;
            const lineAlpha = alphaRatio * (dark ? 0.28 : 0.16);

            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);

            // Shimmer effect
            const shimmer = Math.sin(time * 3 + i + j) * 0.2 + 0.8;
            ctx.strokeStyle = dark
              ? `rgba(165, 180, 252, ${lineAlpha * shimmer})`
              : `rgba(99, 102, 241, ${lineAlpha * shimmer})`;
            ctx.lineWidth = dist < 70 ? 1.2 : 0.8;
            ctx.stroke();
          }
        }
      }

      // ==========================================
      // 5. PHOTON DATA PULSES (Streaming Information)
      // ==========================================
      for (let p = photons.length - 1; p >= 0; p--) {
        const pkt = photons[p];
        const n1 = nodes[pkt.fromNode];
        const n2 = nodes[pkt.toNode];

        if (!n1 || !n2) {
          photons.splice(p, 1);
          continue;
        }

        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          // Trigger small arrival ripple on receiving node
          ripples.push({
            x: n2.x,
            y: n2.y,
            radius: 3,
            maxRadius: 24,
            alpha: 0.6,
            color: n2.color
          });
          photons.splice(p, 1);
          continue;
        }

        const curX = n1.x + (n2.x - n1.x) * pkt.progress;
        const curY = n1.y + (n2.y - n1.y) * pkt.progress;

        // Photon glow head & tail
        ctx.save();
        ctx.beginPath();
        ctx.arc(curX, curY, pkt.size, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 10;
        ctx.fill();

        // Trail
        const trailProgress = Math.max(0, pkt.progress - 0.05);
        const trailX = n1.x + (n2.x - n1.x) * trailProgress;
        const trailY = n1.y + (n2.y - n1.y) * trailProgress;
        ctx.beginPath();
        ctx.moveTo(trailX, trailY);
        ctx.lineTo(curX, curY);
        ctx.strokeStyle = pkt.color;
        ctx.lineWidth = pkt.size * 0.8;
        ctx.stroke();
        ctx.restore();
      }

      // ==========================================
      // 6. LUMINOUS NODES & DIU BADGES
      // ==========================================
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const pulse = Math.sin(time * 2.5 + node.phase);
        const currentRadius = node.baseRadius + pulse * 0.8;

        // A. Pulsing Atmospheric Orbit Ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius + 6 + pulse * 2, 0, Math.PI * 2);
        ctx.strokeStyle = node.glowColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        // B. Ambient Soft Halo
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius + 4, 0, Math.PI * 2);
        ctx.fillStyle = node.glowColor;
        ctx.fill();

        // C. Core Planet Node
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 12;
        ctx.fill();

        // D. Specular Spec Dot
        ctx.beginPath();
        ctx.arc(node.x - currentRadius * 0.3, node.y - currentRadius * 0.3, currentRadius * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fill();
        ctx.restore();

        // E. Hub Typography Badge
        if (node.type === 'hub' || node.type === 'faculty' || (node.type === 'alumni' && i % 2 === 0)) {
          ctx.save();
          ctx.font = '600 11px system-ui, -apple-system, sans-serif';
          ctx.textAlign = 'center';
          
          // Badge background pill
          const textMetrics = ctx.measureText(node.label);
          const bgWidth = textMetrics.width + 12;
          const bgHeight = 16;
          const bgX = node.x - bgWidth / 2;
          const bgY = node.y + currentRadius + 6;

          ctx.fillStyle = dark ? 'rgba(15, 23, 42, 0.75)' : 'rgba(255, 255, 255, 0.85)';
          ctx.strokeStyle = dark ? 'rgba(51, 65, 85, 0.6)' : 'rgba(226, 232, 240, 0.8)';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.roundRect(bgX, bgY, bgWidth, bgHeight, 6);
          ctx.fill();
          ctx.stroke();

          // Text label
          ctx.fillStyle = dark ? 'rgba(241, 245, 249, 0.95)' : 'rgba(30, 41, 59, 0.9)';
          ctx.fillText(node.label, node.x, bgY + 12);
          ctx.restore();
        }
      }

      // 7. Interactive Cursor Radar Field
      if (mouse.active) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = dark ? 'rgba(129, 140, 248, 0.6)' : 'rgba(99, 102, 241, 0.5)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 22 + Math.sin(time * 4) * 4, 0, Math.PI * 2);
        ctx.strokeStyle = dark ? 'rgba(129, 140, 248, 0.3)' : 'rgba(99, 102, 241, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(photonInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
      resizeObserver.disconnect();
    };
  }, [animationTheme]);

  return (
    <div ref={containerRef} className={`absolute inset-0 pointer-events-auto overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />
    </div>
  );
};
