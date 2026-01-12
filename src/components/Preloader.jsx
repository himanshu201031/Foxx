import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Preloader = ({ onLoadComplete }) => {
    const containerRef = useRef(null);
    const logoRef = useRef(null);
    const ringRef = useRef(null);
    const counterRef = useRef(null);
    const loadingTextRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const letters = logoRef.current ? logoRef.current.querySelectorAll('.logo-letter') : [];
        const circle = ringRef.current ? ringRef.current.querySelector('.ring-circle') : null;

        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

        if (letters.length) gsap.set(letters, { y: 30, opacity: 0, rotateX: -10 });
        if (circle) {
            const r = circle.r.baseVal.value;
            const circumference = 2 * Math.PI * r;
            circle.style.strokeDasharray = `${circumference} ${circumference}`;
            circle.style.strokeDashoffset = circumference;
        }
        if (counterRef.current) counterRef.current.textContent = '0%';

        tl.to(letters, { y: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.06 })
          .to({}, {
              duration: 2.2,
              onUpdate: function () {
                  const p = this.progress();
                  if (circle) {
                      const r = circle.r.baseVal.value;
                      const circumference = 2 * Math.PI * r;
                      const offset = circumference * (1 - p);
                      circle.style.strokeDashoffset = offset;
                  }
                  if (counterRef.current) counterRef.current.textContent = Math.ceil(p * 100) + '%';
                  if (loadingTextRef.current) {
                      if (p < 0.25) loadingTextRef.current.textContent = 'AWAKENING THE FOX';
                      else if (p < 0.55) loadingTextRef.current.textContent = 'LOADING 3D ASSETS';
                      else if (p < 0.85) loadingTextRef.current.textContent = 'INITIALIZING RENDERER';
                      else loadingTextRef.current.textContent = 'READY';
                  }
              }
          })
          .to([logoRef.current, ringRef.current, counterRef.current, loadingTextRef.current], { y: -30, opacity: 0, duration: 0.6, stagger: 0.05 })
          .to(container, { yPercent: -100, duration: 1, ease: 'power4.inOut', onComplete: () => { if (onLoadComplete) onLoadComplete(); } });

        return () => tl.kill();
    }, [onLoadComplete]);

    return (
        <div ref={containerRef} role="status" aria-busy="true" style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            background: 'linear-gradient(135deg, #02031a 0%, #041235 50%, #001026 100%)',
            color: 'white',
            overflow: 'hidden'
        }}>
            <div style={{ textAlign: 'center', zIndex: 2 }}>
                <div ref={logoRef} aria-hidden style={{ fontSize: '4rem', fontWeight: 800, fontFamily: 'Satoshi, Poppins, sans-serif', letterSpacing: '6px', marginBottom: '0.6rem' }}>
                    {"FOXXSTUDIO".split("").map((ch, i) => (
                        <span key={i} className="logo-letter" style={{ display: 'inline-block', margin: '0 2px' }}>{ch}</span>
                    ))}
                </div>

                <div ref={ringRef} style={{ width: 72, height: 72, margin: '0 auto', marginBottom: '0.6rem' }} aria-hidden>
                    <svg viewBox="0 0 48 48" width="72" height="72">
                        <circle cx="24" cy="24" r="20" stroke="#2a130a" strokeWidth="4" fill="none" />
                        <circle className="ring-circle" cx="24" cy="24" r="20" stroke="#ff8c42" strokeWidth="4" fill="none" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }} />
                    </svg>
                </div>

                <div ref={counterRef} style={{ fontFamily: 'Space Grotesk, monospace', fontSize: '0.95rem', color: '#ffb07a', fontWeight: 700 }}>0%</div>

                <div ref={loadingTextRef} style={{ marginTop: '0.6rem', fontSize: '0.85rem', color: '#ff8c42', fontFamily: 'Space Grotesk, monospace' }}>AWAKENING THE FOX</div>
            </div>

            <style>{`@keyframes shimmer { 0% { background-position: 200% 0 } 100% { background-position: -200% 0 } } .logo-letter { display:inline-block; margin:0 2px }`}</style>
        </div>
    );
};

export default Preloader;
