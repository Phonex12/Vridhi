import { useEffect } from 'react';
import { gsap, prefersReducedMotion, isTouchViewport } from './gsapSetup';

/**
 * Smooth pointer parallax & gentle cursor repulsion hook powered by GSAP quickTo.
 * Automatically disables on touch devices and when prefers-reduced-motion is enabled.
 */
export function useComicParallax(containerRef, { layerSelectors, repelSelector } = {}) {
  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion() || isTouchViewport()) {
      return undefined;
    }

    const root = containerRef.current;
    const layers = (layerSelectors || []).map(({ selector, strengthX, strengthY }) => {
      const el = root.querySelector(selector);
      if (!el) return null;
      return {
        strengthX,
        strengthY,
        xTo: gsap.quickTo(el, 'x', { duration: 0.85, ease: 'power3.out' }),
        yTo: gsap.quickTo(el, 'y', { duration: 0.85, ease: 'power3.out' }),
      };
    }).filter(Boolean);

    const repelNodes = repelSelector
      ? Array.from(root.querySelectorAll(repelSelector)).map((el) => ({
          el,
          xTo: gsap.quickTo(el, 'x', { duration: 0.65, ease: 'power2.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.65, ease: 'power2.out' }),
        }))
      : [];

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      layers.forEach((layer) => {
        layer.xTo(nx * layer.strengthX);
        layer.yTo(ny * layer.strengthY);
      });

      repelNodes.forEach((item) => {
        const rect = item.el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        const radius = 190;

        if (dist < radius && dist > 1) {
          const force = ((radius - dist) / radius) * 26;
          item.xTo((dx / dist) * force);
          item.yTo((dy / dist) * force);
        } else {
          item.xTo(0);
          item.yTo(0);
        }
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [containerRef, layerSelectors, repelSelector]);
}
