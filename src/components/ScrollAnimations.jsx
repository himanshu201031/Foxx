import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollAnimations = () => {
    
    useGSAP(() => {
        
        // Enable smooth scrolling
        const lenis = {
            scrollTo: (target) => {
                const element = document.querySelector(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        };

        // Text Splitting Animation
        const splitTextElements = document.querySelectorAll('.split-text');
        splitTextElements.forEach(element => {
            const text = element.textContent;
            const chars = text.split('');
            element.innerHTML = '';
            
            chars.forEach((char, index) => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.display = 'inline-block';
                span.style.opacity = '0';
                span.style.transform = 'translateY(20px)';
                element.appendChild(span);
            });

            const charSpans = element.querySelectorAll('span');
            
            gsap.to(charSpans, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.03,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        });

        // Work Items Animation with Stagger
        const workItems = document.querySelectorAll('.work-item');
        workItems.forEach((item, index) => {
            gsap.fromTo(item,
                { 
                    opacity: 0, 
                    x: -100,
                    rotateX: -15
                },
                {
                    opacity: 1,
                    x: 0,
                    rotateX: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        end: "top 50%",
                        scrub: 1,
                        toggleActions: "play none none reverse"
                    }
                }
            );

            // Hover effect enhancement
            item.addEventListener('mouseenter', () => {
                gsap.to(item, {
                    scale: 1.02,
                    x: 20,
                    duration: 0.4,
                    ease: "power2.out"
                });
            });

            item.addEventListener('mouseleave', () => {
                gsap.to(item, {
                    scale: 1,
                    x: 0,
                    duration: 0.4,
                    ease: "power2.out"
                });
            });
        });

        // 1. Reveal Elements on Scroll (Standard Fade Up)
        const revealElements = document.querySelectorAll('.reveal-text');
        revealElements.forEach(el => {
            gsap.fromTo(el, 
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // 2. Story Telling Animation
        const storyTexts = document.querySelectorAll('.story-text');
        storyTexts.forEach(el => {
            gsap.fromTo(el, 
                { opacity: 0, x: -50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 70%",
                        end: "top 40%",
                        scrub: 1
                    }
                }
            );
        });

        // 3. Parallax Effects
        gsap.utils.toArray('.parallax').forEach(layer => {
            const depth = layer.getAttribute('data-depth') || 0.2;
            gsap.to(layer, {
                y: (i, target) => -ScrollTrigger.maxScroll(window) * depth,
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0
                }
            });
        });

    }, []);

    return null;
};

export default ScrollAnimations;
