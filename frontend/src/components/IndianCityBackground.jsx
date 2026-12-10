import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { useComicParallax } from '../animations/useComicParallax';
import { RangoliMotif } from './RangoliMotif';

/**
 * 3-Layer Traditional Indian Mural Theme Background + Scroll-Driven Folk Auto-Rickshaw
 * - Warm Golden Turmeric Ochre canvas
 * - Layer 1 (Far): Terracotta-crimson line-art monuments & slowly rotating Konark Sun Wheel
 * - Layer 2 (Mid): Kalamkari swirling spiral vines & scalloped upper fringe
 * - Layer 3 (Fore): Rotating traditional Sun Mandalas
 * - Scroll-Driven Rickshaw Track: High-visibility ornate folk auto-rickshaw driving forward
 *   left-to-right with spinning spoked wheels as the user scrolls down the page
 */
export function IndianCityBackground({ variant = 'home' }) {
  const containerRef = useRef(null);

  useComicParallax(containerRef, {
    layerSelectors: [
      { selector: '.city-layer-far', strengthX: -10, strengthY: -6 },
      { selector: '.city-layer-mid', strengthX: -18, strengthY: -10 },
      { selector: '.city-layer-fore', strengthX: 20, strengthY: 12 },
    ],
    repelSelector: '.city-repel-item',
  });

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.city-layer-far', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });

      gsap.to('.city-layer-mid', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
        },
      });

      // Slowly rotating Konark-style Sun Wheel behind monuments
      gsap.to('.mural-sun-wheel', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 85,
        repeat: -1,
        ease: 'none',
      });

      // Subtle floating drift on swirling folk flourishes
      gsap.to('.mural-curl-sway', {
        y: -7,
        rotation: 2.5,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-driven forward drive for the ornate folk auto-rickshaw
      gsap.fromTo(
        '.scroll-rickshaw-mover',
        { x: '3vw' },
        {
          x: '72vw',
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
          },
        }
      );

      // Spoked wheels spin forward synced with page scroll
      gsap.to('.rickshaw-wheel-spin', {
        rotation: 1080,
        transformOrigin: '50% 50%',
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
        },
      });

      // Gentle suspension bounce on the rickshaw chassis
      gsap.to('.rickshaw-chassis-bob', {
        y: -2.5,
        duration: 0.42,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Warm heritage streetlight lantern glow pulse
      gsap.to('.streetlight-glow', {
        opacity: 0.72,
        scale: 1.08,
        transformOrigin: '50% 50%',
        duration: 2.2,
        stagger: 0.45,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Warm Sunlit Turmeric & Saffron Radiance */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '15%',
          width: '65vw',
          height: '55vw',
          borderRadius: '50%',
          background:
            variant === 'contact'
              ? 'radial-gradient(circle, rgba(255,244,196,0.55) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(255,246,204,0.6) 0%, transparent 72%)',
        }}
      />

      {/* LAYER 1: Terracotta-Crimson Line-Art Architectural Skyline + Sun Wheel */}
      <div
        className="city-layer-far"
        style={{ position: 'absolute', inset: '-4%', opacity: 0.36 }}
      >
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" fill="none">
          <g className="mural-sun-wheel" stroke="#B83C26" strokeWidth="2.4">
            <circle cx="980" cy="215" r="185" strokeDasharray="10 6" />
            <circle cx="980" cy="215" r="158" />
            <circle cx="980" cy="215" r="46" fill="#F5D35C" fillOpacity="0.4" />
            <circle cx="980" cy="215" r="18" fill="#C94B2B" fillOpacity="0.45" />
            {Array.from({ length: 16 }, (_, idx) => {
              const deg = idx * 22.5;
              return (
                <g key={deg} transform={`rotate(${deg} 980 215)`}>
                  <line x1="980" y1="57" x2="980" y2="169" strokeWidth="2.2" />
                  <circle cx="980" cy="45" r="4.5" fill="#B83C26" />
                </g>
              );
            })}
          </g>

          <g stroke="#B83C26" strokeWidth="2.2" strokeLinejoin="round">
            <path d="M55 860 L72 180 L122 180 L138 860 Z" fill="#F7D554" fillOpacity="0.32" />
            <line x1="70" y1="280" x2="124" y2="280" />
            <line x1="66" y1="410" x2="128" y2="410" />
            <line x1="62" y1="540" x2="132" y2="540" />
            <path d="M72 180 Q97 145 122 180" fill="#E89B2D" fillOpacity="0.4" />

            <path
              d="M170 860 L195 560 L215 560 L225 460 L245 460 L255 360 L275 360 L285 270 L325 230 L365 270 L375 360 L395 360 L405 460 L425 460 L435 560 L455 560 L480 860 Z"
              fill="#F5C969"
              fillOpacity="0.38"
            />
            {[290, 355, 420, 485, 550, 620].map((y) => (
              <line key={y} x1="220" y1={y} x2="430" y2={y} strokeWidth="1.6" />
            ))}

            <path
              d="M500 860 L500 390 L570 390 Q665 180 760 390 L840 390 L840 860 Z"
              fill="#FCE6A4"
              fillOpacity="0.45"
            />
            <line x1="665" y1="210" x2="665" y2="265" strokeWidth="2.5" />
            <path d="M555 860 L555 520 Q665 430 775 520 L775 860" strokeWidth="2.2" />

            <path
              d="M880 860 L880 350 L960 280 L1180 280 L1260 350 L1260 860 Z"
              fill="#F7D554"
              fillOpacity="0.34"
            />
            {[360, 440, 520, 600].map((y) => (
              <g key={`arch-row-${y}`}>
                <line x1="910" y1={y} x2="1230" y2={y} strokeWidth="1.5" />
                {[935, 995, 1055, 1115, 1175].map((x) => (
                  <path
                    key={`${x}-${y}`}
                    d={`M${x} ${y + 62} L${x} ${y + 24} Q${x + 18} ${y + 6} ${x + 36} ${y + 24} L${x + 36} ${y + 62}`}
                    strokeWidth="1.6"
                  />
                ))}
              </g>
            ))}

            <path
              d="M1300 860 L1325 460 L1365 310 L1410 245 L1455 310 L1495 460 L1520 860 Z"
              fill="#E89B2D"
              fillOpacity="0.3"
            />
            {[340, 410, 480, 560].map((y) => (
              <line key={`rt-${y}`} x1="1335" y1={y} x2="1485" y2={y} strokeWidth="1.5" />
            ))}
          </g>
        </svg>
      </div>

      {/* LAYER 2: Kalamkari Swirling Scrolls & Ornamental Border Pattern */}
      <div
        className="city-layer-mid"
        style={{ position: 'absolute', inset: '-4%', opacity: 0.34 }}
      >
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" fill="none">
          <path
            d="M0 24 Q40 50 80 24 Q120 50 160 24 Q200 50 240 24 Q280 50 320 24 Q360 50 400 24"
            stroke="#8F2817"
            strokeWidth="2.4"
          />
          <path
            d="M1200 24 Q1240 50 1280 24 Q1320 50 1360 24 Q1400 50 1440 24 Q1480 50 1520 24 Q1560 50 1600 24"
            stroke="#8F2817"
            strokeWidth="2.4"
          />

          <g className="mural-curl-sway" stroke="#2B160B" strokeWidth="2.4" strokeLinecap="round">
            <path d="M22 650 C75 615, 110 660, 75 695 C48 720, 18 690, 42 668" />
            <path d="M55 615 C98 560, 145 595, 112 632 C92 654, 68 632, 86 614" />
            <path d="M84 560 C115 510, 160 528, 136 560" />
            <circle cx="95" cy="600" r="6" fill="#C94B2B" />
            <circle cx="68" cy="672" r="5" fill="#F5D35C" />
          </g>
        </svg>
      </div>

      {/* LAYER 3: Traditional Rotating Sun Mandalas */}
      <div className="city-layer-fore" style={{ position: 'absolute', inset: 0 }}>
        <div className="city-repel-item" style={{ position: 'absolute', top: '9%', left: '2%', opacity: 0.34 }}>
          <RangoliMotif
            variant="lotus"
            size={135}
            primaryColor="#B83C26"
            secondaryColor="#5B2C16"
            accentColor="#F7D554"
            inkColor="#2B160B"
            drawOnScroll={false}
            rotateSpeed={66}
          />
        </div>
        <div className="city-repel-item" style={{ position: 'absolute', bottom: '18%', right: '2.5%', opacity: 0.3 }}>
          <RangoliMotif
            variant="mandala"
            size={120}
            primaryColor="#C94B2B"
            secondaryColor="#D99B38"
            accentColor="#FCE6A4"
            inkColor="#2B160B"
            drawOnScroll={false}
            rotateSpeed={76}
          />
        </div>
      </div>

      {/* MIDDLE-SCREEN TRANSPARENT ROAD TRAIL, HERITAGE STREETLIGHTS & SCROLL-DRIVEN RICKSHAW */}
      <div
        className="middle-road-stage"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '54%',
          transform: 'translateY(-50%)',
          height: '230px',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        {/* Heritage Indian Streetlights along the road */}
        {[
          { left: '8%', hideMobile: false },
          { left: '34%', hideMobile: true },
          { left: '62%', hideMobile: false },
          { left: '88%', hideMobile: true },
        ].map((lamp, idx) => (
          <div
            key={lamp.left}
            className={lamp.hideMobile ? 'road-lamp-desktop-only' : ''}
            style={{
              position: 'absolute',
              left: lamp.left,
              bottom: '46px',
              opacity: 0.68,
            }}
          >
            <svg width="68" height="162" viewBox="0 0 68 162" fill="none" style={{ overflow: 'visible' }}>
              {/* Warm lantern light cone onto road */}
              <polygon
                className="streetlight-glow"
                points="48,32 16,162 82,162"
                fill="#FFF4B8"
                fillOpacity="0.22"
              />
              {/* Soft halo around lantern */}
              <circle className="streetlight-glow" cx="48" cy="30" r="18" fill="#F7D554" fillOpacity="0.35" />

              {/* Ornate curved iron lamppost */}
              <path
                d="M16 162 L16 32 Q16 10 36 10 Q48 10 48 22"
                stroke="#2B160B"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Decorative scroll bracket */}
              <path d="M16 42 Q28 32 24 22" stroke="#B83C26" strokeWidth="2" strokeLinecap="round" />
              {/* Pedestal base */}
              <path d="M9 162 L12 146 L20 146 L23 162 Z" fill="#5B2C16" stroke="#1E0F07" strokeWidth="1.6" />

              {/* Traditional hexagonal hanging lantern */}
              <path d="M40 22 L56 22 L54 38 L42 38 Z" fill="#F7D554" stroke="#1E0F07" strokeWidth="2" />
              <path d="M38 22 Q48 14 58 22 Z" fill="#C94B2B" stroke="#1E0F07" strokeWidth="1.6" />
              <circle cx="48" cy="30" r="3" fill="#FFF9EB" key={`bulb-${idx}`} />
            </svg>
          </div>
        ))}

        {/* Transparent Road Trail Surface */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '52px',
            background:
              'linear-gradient(180deg, rgba(43, 22, 11, 0.13) 0%, rgba(43, 22, 11, 0.2) 55%, rgba(43, 22, 11, 0.11) 100%)',
            borderTop: '2px solid rgba(91, 44, 22, 0.42)',
            borderBottom: '2.5px solid rgba(30, 15, 7, 0.45)',
          }}
        >
          {/* Dashed center lane markings */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              height: '3px',
              background:
                'repeating-linear-gradient(90deg, rgba(255, 249, 235, 0.65) 0 28px, transparent 28px 50px)',
            }}
          />
        </div>

        {/* Moving Rickshaw Container (wheels sit directly on the transparent road lane) */}
        <div
          className="scroll-rickshaw-mover rickshaw-svg-wrap"
          style={{
            position: 'absolute',
            bottom: '16px',
            left: 0,
            opacity: 0.88,
            willChange: 'transform',
          }}
        >
          <svg
            viewBox="0 0 340 245"
            width="245"
            height="176"
            fill="none"
            className="rickshaw-chassis-bob"
          >
            {/* Comic Speed & Paisley Swirl Trails Behind Rear */}
            <path d="M12 182 L44 182 M4 198 L36 198" stroke="#B83C26" strokeWidth="2.8" strokeLinecap="round" />
            <path
              d="M52 145 C18 120, -6 154, 24 176 C42 188, 60 168, 44 154"
              stroke="#2B160B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M72 62 C36 22, -4 62, 32 96 C52 114, 72 90, 54 74"
              stroke="#2B160B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Swirling Kalamkari Curls Above Canopy & Front */}
            <path
              d="M110 42 C128 12, 166 20, 152 46"
              stroke="#2B160B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M242 54 C272 24, 306 52, 278 82 C262 98, 242 78, 258 64"
              stroke="#2B160B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Ornate Canopy Roof (facing RIGHT!) */}
            <path
              d="M64 134 L76 48 Q168 22 256 54 L274 128 L244 128 L234 74 L172 68 L164 134 Z"
              fill="#F5D35C"
              stroke="#1E0F07"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Decorative Canopy Rim Beads */}
            {[86, 108, 130, 152, 174, 196, 218, 240].map((cx) => (
              <circle key={cx} cx={cx} cy="52" r="3.6" fill="#C94B2B" stroke="#1E0F07" strokeWidth="1.2" />
            ))}

            {/* Curved Front Windshield (right side) */}
            <path
              d="M234 74 L256 54 L274 128 L244 128 Z"
              fill="#FFF9EB"
              fillOpacity="0.9"
              stroke="#1E0F07"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Driver Cabin & Rear Decorative Side Panel */}
            <rect
              x="82"
              y="70"
              width="72"
              height="64"
              rx="6"
              fill="#C94B2B"
              stroke="#1E0F07"
              strokeWidth="2.8"
            />
            {/* Folk Paisley / Diamond Motifs on Side Canopy */}
            <path d="M98 102 L118 82 L138 102 L118 122 Z" fill="#F5D35C" stroke="#1E0F07" strokeWidth="2" />
            <circle cx="118" cy="102" r="5.5" fill="#FFF9EB" stroke="#1E0F07" strokeWidth="1.6" />

            {/* Lower Body & Front Mudguard */}
            <path
              d="M58 134 L274 128 L294 176 L262 192 L62 192 Z"
              fill="#C94B2B"
              stroke="#1E0F07"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Golden Decorative Body Stripe & Medallion */}
            <path d="M68 156 L278 152" stroke="#F5D35C" strokeWidth="5" strokeLinecap="round" />
            <circle cx="132" cy="162" r="17" fill="#F5D35C" stroke="#1E0F07" strokeWidth="2.4" />
            <circle cx="132" cy="162" r="7" fill="#C94B2B" stroke="#1E0F07" strokeWidth="1.8" />
            <rect x="172" y="146" width="44" height="20" rx="5" fill="#FFF9EB" stroke="#1E0F07" strokeWidth="2.2" />

            {/* Front Headlamp + Warm Light Cone */}
            <polygon points="292,146 338,132 338,170 292,160" fill="#FFF9EB" fillOpacity="0.45" />
            <circle cx="290" cy="153" r="8" fill="#F7D554" stroke="#1E0F07" strokeWidth="2.4" />

            {/* Rear Wheel (left) */}
            <g transform="translate(96, 198)">
              <g className="rickshaw-wheel-spin">
                <circle cx="0" cy="0" r="30" fill="#2B160B" stroke="#1E0F07" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="22" fill="#F5D35C" stroke="#1E0F07" strokeWidth="2.2" />
                <line x1="-22" y1="0" x2="22" y2="0" stroke="#1E0F07" strokeWidth="2.2" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke="#1E0F07" strokeWidth="2.2" />
                <line x1="-15" y1="-15" x2="15" y2="15" stroke="#C94B2B" strokeWidth="2" />
                <line x1="15" y1="-15" x2="-15" y2="15" stroke="#C94B2B" strokeWidth="2" />
                <circle cx="0" cy="0" r="7" fill="#C94B2B" stroke="#1E0F07" strokeWidth="2" />
              </g>
            </g>

            {/* Front Wheel (right) */}
            <g transform="translate(248, 198)">
              <g className="rickshaw-wheel-spin">
                <circle cx="0" cy="0" r="28" fill="#2B160B" stroke="#1E0F07" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="20" fill="#F5D35C" stroke="#1E0F07" strokeWidth="2.2" />
                <line x1="-20" y1="0" x2="20" y2="0" stroke="#1E0F07" strokeWidth="2.2" />
                <line x1="0" y1="-20" x2="0" y2="20" stroke="#1E0F07" strokeWidth="2.2" />
                <line x1="-14" y1="-14" x2="14" y2="14" stroke="#C94B2B" strokeWidth="2" />
                <line x1="14" y1="-14" x2="-14" y2="15" stroke="#C94B2B" strokeWidth="2" />
                <circle cx="0" cy="0" r="6.5" fill="#C94B2B" stroke="#1E0F07" strokeWidth="2" />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .road-lamp-desktop-only {
            display: none !important;
          }
          .rickshaw-svg-wrap svg {
            width: 175px;
            height: 126px;
          }
        }
      `}</style>
    </div>
  );
}
