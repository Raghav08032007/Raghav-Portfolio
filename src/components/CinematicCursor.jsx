import React, { useEffect, useRef, useState } from 'react';

// A cinematic "director's viewfinder" cursor: a small dot, a trailing ring,
// and a soft gold spotlight glow that drags slightly behind the pointer.
// Hovering an interactive element expands the ring into a viewfinder frame
// and shows a contextual label (VIEW / OPEN / PLAY).
const CinematicCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const labelRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on devices with a real mouse (skip touch/tablet)
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;
    setEnabled(true);
    document.documentElement.classList.add('cinematic-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;
    let glowX = mouseX, glowY = mouseY;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onDown = () => {
      ringRef.current?.classList.add('scale-75');
    };
    const onUp = () => {
      ringRef.current?.classList.remove('scale-75');
    };

    let raf;
    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const hoverables = () => document.querySelectorAll('a, button, [data-cursor]');

    const attachHoverListeners = () => {
      hoverables().forEach((el) => {
        el.addEventListener('mouseenter', onEnterTarget);
        el.addEventListener('mouseleave', onLeaveTarget);
      });
    };

    const onEnterTarget = (e) => {
      const label = e.currentTarget.getAttribute('data-cursor-text') || 'VIEW';
      ringRef.current?.classList.add('w-20', 'h-20', 'border-accent', 'bg-accent/10');
      ringRef.current?.classList.remove('w-8', 'h-8');
      if (labelRef.current) {
        labelRef.current.textContent = label;
        labelRef.current.style.opacity = '1';
      }
    };
    const onLeaveTarget = () => {
      ringRef.current?.classList.remove('w-20', 'h-20', 'border-accent', 'bg-accent/10');
      ringRef.current?.classList.add('w-8', 'h-8');
      if (labelRef.current) {
        labelRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    attachHoverListeners();

    // Re-attach when DOM changes (new sections mount, lists render, etc.)
    const observer = new MutationObserver(() => attachHoverListeners());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      observer.disconnect();
      document.documentElement.classList.remove('cinematic-cursor-active');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Soft trailing spotlight glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[420px] h-[420px] rounded-full pointer-events-none z-[9995] mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(212,175,55,0.05) 35%, transparent 70%)',
        }}
      />
      {/* Trailing ring / viewfinder frame */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent/70 pointer-events-none z-[9997] flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ease-out"
      >
        <span
          ref={labelRef}
          className="scene-label text-[9px] text-accent opacity-0 transition-opacity duration-200 whitespace-nowrap"
        >
          VIEW
        </span>
      </div>
      {/* Precise center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent pointer-events-none z-[9998]"
      />
    </>
  );
};

export default CinematicCursor;
