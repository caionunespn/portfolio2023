import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { getKeys } from '@/languages';

const glyphs: Record<string, string> = {
  C: '01110 10001 10000 10000 10000 10001 01110',
  A: '01110 10001 10001 11111 10001 10001 10001',
  I: '111 010 010 010 010 010 111',
  O: '01110 10001 10001 10001 10001 10001 01110',
  N: '10001 11001 11101 10111 10011 10001 10001',
  U: '10001 10001 10001 10001 10001 10001 01110',
  E: '11111 10000 10000 11110 10000 10000 11111',
  S: '01111 10000 10000 01110 00001 00001 11110',
};

type RGB = [number, number, number];
const day = { skyA: [104, 190, 236], skyB: [222, 243, 246], hillA: [150, 212, 164], hillB: [98, 180, 120], grass: [38, 112, 70], block: [228, 72, 50], shade: [158, 38, 26], ball: [84, 96, 110] } satisfies Record<string, RGB>;
const night: typeof day = { skyA: [14, 24, 48], skyB: [44, 72, 104], hillA: [27, 50, 74], hillB: [28, 66, 68], grass: [24, 66, 48], block: [248, 194, 74], shade: [192, 124, 28], ball: [190, 200, 212] };

interface Block { hx: number; hy: number; x: number; y: number; vx: number; vy: number; a: number; va: number; col: string; row: number; free: boolean; fromX: number; fromY: number; fromA: number }

const GRAVITY = 1500;

// Mundo em unidades próprias; a tela só escala. No celular o nome quebra em duas linhas.
const createWorld = (narrow: boolean) => {
  const cell = narrow ? 10 : 16;
  const world = narrow
    ? { w: 420, h: 350, ground: 312, cat: { x: 58, s: 0.62 }, cell, lines: [['CAIO', 116, 148], ['NUNES', 116, 242]] as const }
    : { w: 1240, h: 430, ground: 372, cat: { x: 165, s: 1.15 }, cell, lines: [['CAIO NUNES', 350, 260]] as const };
  const blocks: Block[] = [];
  world.lines.forEach(([text, startX, top], line) => {
    let x = startX;
    text.split('').forEach((char, position) => {
      if (char === ' ') { x += cell * 2; return; }
      const rows = glyphs[char].split(' ');
      rows.forEach((bits, row) => bits.split('').forEach((bit, column) => {
        if (bit === '0') return;
        const hx = x + column * cell + cell / 2;
        const hy = top + row * cell + cell / 2;
        blocks.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, a: 0, va: 0, col: `${line}-${position}-${column}`, row, free: false, fromX: hx, fromY: hy, fromA: 0 });
      }));
      x += (rows[0].length + 1) * cell;
    });
  });
  return { ...world, blocks };
};

const Scene = () => {
  const { locale } = useRouter();
  const texts = getKeys("scene", locale) as any;
  const { resolvedTheme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(resolvedTheme);
  const fireRef = useRef<(x?: number, y?: number) => void>(() => {});
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    themeRef.current = resolvedTheme;
    wakeRef.current();
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let world = createWorld(false);
    let width = 0, height = 0, scale = 1, offset = 0, dpr = 1;
    let frame = 0, last = 0, time = 0, onScreen = true;
    let dark = document.documentElement.classList.contains('dark') ? 1 : 0;
    let arm = -70;
    let shotAt = -1;
    let ball: { x: number; y: number; vx: number; vy: number; hit: boolean; tx: number; left: number } | null = null;
    let target = { x: 0, y: 0 };
    let hitAt = -1, returning = -1;

    const pivot = () => ({ x: world.cat.x, y: world.ground - 55 * world.cat.s });
    const tip = (degrees: number) => {
      const angle = degrees * Math.PI / 180, length = 110 * world.cat.s, p = pivot();
      return { x: p.x + Math.sin(angle) * length, y: p.y - Math.cos(angle) * length };
    };
    const busy = () => shotAt >= 0 || ball !== null || hitAt >= 0 || returning >= 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      const narrow = width < 640;
      if ((world.w === 420) !== narrow) {
        world = createWorld(narrow);
        ball = null; shotAt = hitAt = returning = -1; arm = -70;
      }
      scale = Math.min(width / world.w, 1.3);
      offset = (width - world.w * scale) / 2;
      height = Math.round(world.h * scale);
      canvas.style.height = `${height}px`;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      wake();
    };

    const mix = (key: keyof typeof day, light = 1) => {
      const c = day[key].map((v, i) => Math.round((v + (night[key][i] - v) * dark) * light));
      return `rgb(${c.join(' ')})`;
    };

    const hill = (color: string, base: number, size: number, wave: number, phase: number) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + 12; x += 12) {
        const u = (x - offset) / scale;
        ctx.lineTo(x, (base - Math.sin(u / wave + phase) * size - Math.sin(u / wave * 2.3) * size * 0.25) * scale);
      }
      ctx.lineTo(width, height);
      ctx.fill();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, mix('skyA'));
      sky.addColorStop(1, mix('skyB'));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      if (dark > 0.02) {
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 70; i++) {
          ctx.globalAlpha = dark * (0.45 + 0.4 * Math.sin(time * 1.4 + i * 2.1));
          const r = 0.7 + (i % 3) * 0.5;
          ctx.beginPath();
          ctx.arc((i * 137.5 * 7.3) % width, (i * 61.8) % (height * 0.55), r, 0, 7);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      const size = 40 * Math.max(scale, 0.75);
      const sx = width - Math.max(width * 0.1, 56);
      const orb = (visible: number, color: string) => {
        if (visible <= 0.01) return;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(sx, size * 1.9 + (1 - visible) * height * 0.8, size, 0, 7);
        ctx.fill();
      };
      orb(1 - dark, '#ffd84f');
      if (dark > 0.01) {
        const y = size * 1.9 + (1 - dark) * height * 0.8;
        ctx.fillStyle = '#fbeecb';
        ctx.beginPath();
        ctx.arc(sx, y, size, -0.9, 2.25);
        ctx.arc(sx - size * 0.42, y - size * 0.33, size * 0.86, 1.95, -0.58, true);
        ctx.fill();
      }

      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.9 - dark * 0.82;
      [[0.12, 0.2, 1], [0.44, 0.13, 0.8], [0.7, 0.28, 0.65]].forEach(([cx, cy, cs]) => {
        const k = cs * Math.max(scale, 0.6), span = width + 260;
        const x = ((cx * width + time * 7 * cs) % span) - 130, y = cy * height + 10;
        ctx.beginPath();
        ctx.roundRect(x, y, 110 * k, 26 * k, 13 * k);
        ctx.closePath(); ctx.moveTo(x + 60 * k, y + 4 * k);
        ctx.arc(x + 38 * k, y + 4 * k, 22 * k, 0, 7);
        ctx.closePath(); ctx.moveTo(x + 96 * k, y - 2 * k);
        ctx.arc(x + 68 * k, y - 2 * k, 28 * k, 0, 7);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      hill(mix('hillA'), world.ground - 60, 34, 190, 0.6);
      hill(mix('hillB'), world.ground - 22, 22, 150, 2.4);
      ctx.fillStyle = mix('grass');
      ctx.fillRect(0, world.ground * scale, width, height);

      ctx.save();
      ctx.translate(offset, 0);
      ctx.scale(scale, scale);

      const { cell } = world;
      const face = mix('block'), shade = mix('shade');
      for (const block of world.blocks) {
        ctx.save();
        ctx.translate(block.x, block.y);
        if (block.a) ctx.rotate(block.a);
        ctx.fillStyle = shade;
        ctx.fillRect(-cell / 2, -cell / 2, cell, cell);
        ctx.fillStyle = face;
        ctx.fillRect(-cell / 2 + 0.6, -cell / 2 + 0.6, cell - 1.2, cell * 0.74);
        ctx.restore();
      }

      const p = pivot(), s = world.cat.s;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(s, s);
      ctx.save();
      ctx.rotate(arm * Math.PI / 180);
      ctx.fillStyle = '#a8683a';
      ctx.fillRect(-5, -98, 10, 98);
      ctx.fillStyle = '#6e3f22';
      ctx.beginPath();
      ctx.moveTo(-20, -106); ctx.lineTo(20, -106); ctx.lineTo(13, -88); ctx.lineTo(-13, -88);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#6e3f22';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(-48, 38); ctx.lineTo(0, -4); ctx.lineTo(48, 38);
      ctx.stroke();
      ctx.fillStyle = '#a8683a';
      ctx.beginPath(); ctx.roundRect(-76, 26, 152, 14, 4); ctx.fill();
      ctx.fillStyle = '#e9b04a';
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.fill();
      for (const wx of [-50, 50]) {
        for (const [r, color] of [[18, '#6e3f22'], [11, '#a8683a'], [4, '#6e3f22']] as const) {
          ctx.fillStyle = color;
          ctx.beginPath(); ctx.arc(wx, 38, r, 0, 7); ctx.fill();
        }
      }
      ctx.restore();

      const stone = ball ?? (shotAt < 0 && arm < -60 ? tip(arm) : shotAt >= 0 ? tip(arm) : null);
      if (stone) {
        const r = 14 * s;
        ctx.fillStyle = mix('ball');
        ctx.beginPath(); ctx.arc(stone.x, stone.y, r, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgb(255 255 255 / .35)';
        ctx.beginPath(); ctx.arc(stone.x - r * 0.3, stone.y - r * 0.3, r * 0.3, 0, 7); ctx.fill();
      }
      ctx.restore();
    };

    const explode = () => {
      const radius = world.cell * 6.2;
      const freed = new Map<string, number>();
      for (const block of world.blocks) {
        const dx = block.x - ball!.x, dy = block.y - ball!.y, distance = Math.hypot(dx, dy);
        if (distance > radius) continue;
        const force = (1 - distance / radius) * 34 * world.cell + 60;
        block.vx += dx / (distance || 1) * force + ball!.vx * 0.35;
        block.vy += dy / (distance || 1) * force - 14 * world.cell;
        block.va = (Math.random() - 0.5) * 16;
        block.free = true;
        freed.set(block.col, Math.max(freed.get(block.col) ?? -1, block.row));
      }
      // o que perdeu o apoio cai junto
      for (const block of world.blocks) {
        if (!block.free && block.row < (freed.get(block.col) ?? -1)) {
          block.free = true;
          block.vx = (Math.random() - 0.3) * 60;
          block.va = (Math.random() - 0.5) * 6;
        }
      }
    };

    const step = (dt: number) => {
      time += dt;
      const goal = themeRef.current === 'dark' ? 1 : 0;
      dark = reduced.matches ? goal : dark + Math.sign(goal - dark) * Math.min(Math.abs(goal - dark), dt * 1.6);

      if (shotAt >= 0) {
        shotAt += dt;
        arm = -70 + 84 * Math.min(shotAt / 0.16, 1) ** 2;
        if (shotAt >= 0.16) {
          const from = tip(arm);
          const flight = 0.5 + Math.hypot(target.x - from.x, target.y - from.y) / 1500;
          ball = { ...from, vx: (target.x - from.x) / flight, vy: (target.y - from.y - 0.5 * GRAVITY * flight * flight) / flight, hit: false, tx: target.x, left: flight };
          shotAt = -1;
        }
      } else if (arm > -70 && !(ball && !ball.hit)) {
        arm = Math.max(-70, arm - dt * 60);
      }

      if (ball) {
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt + 0.5 * GRAVITY * dt * dt;
        ball.vy += GRAVITY * dt;
        ball.left -= dt;
        if (!ball.hit && ball.left <= 0) {
          ball.hit = true;
          explode();
          hitAt = 0;
          ball.vx *= 0.35;
          ball.vy = -Math.abs(ball.vy) * 0.3;
        }
        if (ball.y > world.ground - 14 * world.cat.s && ball.vy > 0) {
          ball.y = world.ground - 14 * world.cat.s;
          ball.vy *= -0.4;
        }
        if (ball.x > world.w + offset / scale + 60 || (ball.hit && hitAt < 0)) ball = null;
      }

      if (hitAt >= 0) {
        hitAt += dt;
        for (const block of world.blocks) {
          if (!block.free) continue;
          block.vy += GRAVITY * dt;
          block.x += block.vx * dt;
          block.y += block.vy * dt;
          block.a += block.va * dt;
          const floor = world.ground - world.cell / 2;
          if (block.y > floor) {
            block.y = floor;
            block.vy *= -0.32;
            block.vx *= 0.72;
            block.va *= 0.6;
          }
        }
        if (hitAt > 2) {
          hitAt = -1;
          returning = 0;
          for (const block of world.blocks) { block.fromX = block.x; block.fromY = block.y; block.fromA = block.a % (Math.PI * 2); }
        }
      }

      if (returning >= 0) {
        returning += dt;
        let done = true;
        for (const block of world.blocks) {
          if (!block.free) continue;
          const t = Math.min(Math.max((returning - (6 - block.row) * 0.07) / 0.55, 0), 1);
          const k = 1 - (1 - t) ** 4;
          block.x = block.fromX + (block.hx - block.fromX) * k;
          block.y = block.fromY + (block.hy - block.fromY) * k;
          block.a = block.fromA * (1 - k);
          if (t < 1) { done = false; continue; }
          block.x = block.hx; block.y = block.hy; block.a = block.vx = block.vy = block.va = 0;
          block.free = false;
        }
        if (done) returning = -1;
      }
    };

    const loop = (now: number) => {
      frame = 0;
      step(Math.min((now - last) / 1000, 1 / 30));
      last = now;
      draw();
      const settled = !busy() && arm <= -70 && dark === (themeRef.current === 'dark' ? 1 : 0);
      if (onScreen && !(reduced.matches && settled)) frame = requestAnimationFrame(loop);
    };
    function wake() {
      if (frame || !onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }

    fireRef.current = (x, y) => {
      if (busy() || arm > -60) return;
      const aim = world.blocks[Math.floor(Math.random() * world.blocks.length)];
      target = {
        x: Math.max(x === undefined ? aim.hx : (x - offset) / scale, world.cat.x + 60),
        y: Math.min(y === undefined ? aim.hy : y / scale, world.ground - world.cell),
      };
      shotAt = 0;
      wake();
    };
    wakeRef.current = wake;

    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; wake(); });
    observer.observe(canvas);
    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas.parentElement!);
    resize();
    const intro = reduced.matches ? 0 : window.setTimeout(() => fireRef.current(), 1100);

    return () => {
      window.clearTimeout(intro);
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizer.disconnect();
    };
  }, []);

  return (
    <div className="relative bg-grass">
      <canvas
        ref={canvasRef}
        aria-hidden
        className="block h-[83vw] w-full cursor-crosshair sm:h-[35vw]"
        onClick={(e) => { const box = e.currentTarget.getBoundingClientRect(); fireRef.current(e.clientX - box.left, e.clientY - box.top); }}
      />
      <div className="shell pointer-events-none absolute inset-x-0 top-4 sm:top-6">
        <button type="button" onClick={() => fireRef.current()} className="button pointer-events-auto bg-paper text-coal shadow-lg shadow-black/15 hover:bg-sun">
          {texts.fire}
        </button>
        <span className="ml-4 hidden font-semibold text-ink md:inline">{texts.hint}</span>
      </div>
    </div>
  );
};

export default Scene;
