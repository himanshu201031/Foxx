import React, { useRef, useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { throttleRAF } from '../utils/performance';

const CustomCursor = React.memo(() => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const moveHandlerRef = useRef(null);

    useGSAP(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        // Throttle with requestAnimationFrame for better performance
        const moveCursor = throttleRAF((e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        moveHandlerRef.current = moveCursor;
        window.addEventListener('mousemove', moveCursor, { passive: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            moveCursor.cancel(); // Cancel any pending RAF
        };
    }, []);

    useGSAP(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        if (isHovering) {
            gsap.to(cursor, { scale: 0.5, duration: 0.2 });
            gsap.to(follower, { scale: 2, opacity: 0.5, mixBlendMode: 'difference', offset: 20, duration: 0.2 });
        } else {
            gsap.to(cursor, { scale: 1, duration: 0.2 });
            gsap.to(follower, { scale: 1, opacity: 1, mixBlendMode: 'normal', duration: 0.2 });
        }
    }, [isHovering]);

    // Use event delegation for better performance
    useEffect(() => {
        const onMouseEnter = (e) => {
            const target = e.target;
            if (target.matches('a, button, .title, .nav-elem, .work-item')) {
                setIsHovering(true);
            }
        };
        
        const onMouseLeave = (e) => {
            const target = e.target;
            if (target.matches('a, button, .title, .nav-elem, .work-item')) {
                setIsHovering(false);
            }
        };

        // Use event delegation on document for better performance
        document.addEventListener('mouseover', onMouseEnter, { passive: true });
        document.addEventListener('mouseout', onMouseLeave, { passive: true });

        return () => {
            document.removeEventListener('mouseover', onMouseEnter);
            document.removeEventListener('mouseout', onMouseLeave);
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '10px',
                height: '10px',
                backgroundColor: 'white',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: 9999,
                transform: 'translate(-50%, -50%)',
                mixBlendMode: 'difference'
            }} />
            <div ref={followerRef} style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '40px',
                height: '40px',
                border: '1px solid white',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: 9998,
                transform: 'translate(-50%, -50%)',
                transition: 'border-color 0.2s ease'
            }} />
        </>
    );
});

export default CustomCursor;
