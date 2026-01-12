import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const PageTransition = ({ children }) => {
    const transitionRef = useRef(null);
    const [displayChildren, setDisplayChildren] = useState(children);

    useGSAP(() => {
        // Animation for page enter
        const tl = gsap.timeline();
        
        tl.to(transitionRef.current, {
            scaleY: 0,
            transformOrigin: "top",
            duration: 1,
            ease: "power4.inOut",
            delay: 0.2
        });

    }, { scope: transitionRef });

    // This is a simplified transition for now. 
    // In a real router setup (like react-router-dom), we would trigger this on location change.
    // For this single-page app, we will use it as an overlay reveal on mount.

    return (
        <>
            <div ref={transitionRef} style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: '#1a1a1a', 
                zIndex: 9998,
                transformOrigin: 'bottom'
            }} />
            {children}
        </>
    );
};

export default PageTransition;
