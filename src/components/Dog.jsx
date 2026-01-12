import React, { useEffect, useRef, useMemo, useState } from 'react'
import * as THREE from "three"
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture, useAnimations } from '@react-three/drei'
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isLowEndDevice } from '../utils/performance';

// Register only GSAP plugins (useGSAP is a React hook, not a GSAP plugin)
gsap.registerPlugin(ScrollTrigger);

const Dog = React.memo(() => {
    const [texturesLoaded, setTexturesLoaded] = useState(false);
    const model = useGLTF("/models/dog.drc.glb")

    useThree(({ camera, scene, gl }) => {
        camera.position.z = 0.55
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })

    const { actions } = useAnimations(model.animations, model.scene)

    useEffect(() => {
        if (actions["Take 001"]) {
            actions["Take 001"].play()
        }
    }, [actions])

    // Lazy load textures with useMemo for optimization
    // Load single normal map texture
    const normalMap = useTexture('/dog_normals.jpg');
    if (normalMap) {
        normalMap.flipY = false;
        normalMap.colorSpace = THREE.SRGBColorSpace;
    }

    const [branchMap, branchNormalMap] = useTexture(["/branches_diffuse.jpeg", "/branches_normals.jpeg"]);
    if (branchMap) branchMap.colorSpace = THREE.SRGBColorSpace;
    if (branchNormalMap) branchNormalMap.colorSpace = THREE.SRGBColorSpace;

    // Load matcap textures - reduce count on low-end devices
    // Build matcap texture paths based on device capability then load via useTexture
    const isLowEnd = isLowEndDevice();
    const textureCount = isLowEnd ? 10 : 20;
    const texturePaths = [];
    for (let i = 1; i <= textureCount; i++) texturePaths.push(`/matcap/mat-${i}.png`);
    const matcapTextures = useTexture(texturePaths);
    matcapTextures.forEach(t => { if (t) t.colorSpace = THREE.SRGBColorSpace });

    // Helper to safely access matcap textures with fallback
    const getMatcap = (index) => matcapTextures && matcapTextures[index] ? matcapTextures[index] : (matcapTextures && matcapTextures[0]) || null;

    const material = useRef({
        uMatcap1: { value: getMatcap(18) },
        uMatcap2: { value: getMatcap(1) },
        uProgress: { value: 1.0 }
    })

    // Memoize materials to prevent recreation
    const dogMaterial = useMemo(() => {
        const m = new THREE.MeshMatcapMaterial({
            normalMap: normalMap || null,
            matcap: getMatcap(1),
            flatShading: false
        });
        if (m.normalScale && normalMap) m.normalScale = new THREE.Vector2(1.2, 1.2);
        return m;
    }, [normalMap, matcapTextures])

    const branchMaterial = useMemo(() => {
        const m = new THREE.MeshMatcapMaterial({
            normalMap: branchNormalMap || null,
            map: branchMap || null,
            color: "#2b3a45",
            transparent: true,
            opacity: 0.92
        });
        if (m.normalScale && branchNormalMap) m.normalScale = new THREE.Vector2(1.0, 1.0);
        return m;
    }, [branchNormalMap, branchMap])

    function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }

    dogMaterial.onBeforeCompile = onBeforeCompile

    model.scene.traverse((child) => {
        if (child.isMesh) {
            if (child.name && child.name.toUpperCase().includes("DOG")) {
                child.material = dogMaterial.clone();
            } else {
                child.material = branchMaterial.clone();
            }
            child.castShadow = true;
            child.receiveShadow = true;
        }
    })

    const dogModel = useRef(model)


    useGSAP(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#section-1",
                endTrigger: "#section-footer", // Extended trigger area
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                // markers: true
            }
        })

        // Rotation and Position Animation (Scrubbed)
        tl
            .to(dogModel.current.scene.position, {
                z: "-=0.75",
                y: "+=0.1"
            })
            .to(dogModel.current.scene.rotation, {
                x: `+=${Math.PI / 15}`
            })
            .to(dogModel.current.scene.rotation, {
                y: `-=${Math.PI}`,

            }, "third")
            .to(dogModel.current.scene.position, {
                x: "-=0.5",
                z: "+=0.6",
                y: "-=0.05"
            }, "third")

        // Helper for independent color triggers
        const setMatcap = (newMatcap) => {
             material.current.uMatcap1.value = newMatcap;
             
             // Animate uProgress
             gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 1, 
                overwrite: true,
                ease: "power2.inOut",
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        }

        // Background color change helper - Fox themed colors
        const setBackgroundColor = (color) => {
            const canvas = document.querySelector('#canvas-elem');
            if (canvas) {
                gsap.to(canvas, {
                    backgroundColor: color,
                    duration: 1.5,
                    ease: "power2.inOut"
                });
            }
        }

        // Color Change Triggers (Not Scrubbed, triggered on enter)
        
        // Hero Section -> Dark with subtle orange tint (mat19)
        ScrollTrigger.create({
            trigger: "#section-1",
            start: "top top",
            onEnter: () => {
                setBackgroundColor('#061028'); // Dark navy
            }
        });

        // About Section -> Deep amber with mat8
        ScrollTrigger.create({
            trigger: "#section-about",
            start: "top 60%",
            onEnter: () => {
                setMatcap(getMatcap(7));
                setBackgroundColor('#08183a'); // Deep indigo
            },
            onLeaveBack: () => {
                setMatcap(getMatcap(18));
                setBackgroundColor('#061028');
            }
        });

        // Services Section -> Warm orange glow with mat12
        ScrollTrigger.create({
            trigger: "#section-services",
            start: "top 60%",
            onEnter: () => {
                setMatcap(getMatcap(11));
                setBackgroundColor('#0b2442'); // Rich navy
            },
            onLeaveBack: () => {
                setMatcap(getMatcap(7));
                setBackgroundColor('#08183a');
            }
        });

        // Work Section -> Bright fox orange with mat10
        ScrollTrigger.create({
            trigger: "#section-work",
            start: "top 60%",
            onEnter: () => {
                setMatcap(getMatcap(9));
                setBackgroundColor('#0d2b4a'); // Vibrant deep blue
            },
            onLeaveBack: () => {
                setMatcap(getMatcap(11));
                setBackgroundColor('#0b2442');
            }
        });

        // Contact Section -> Sunset orange with mat13
        ScrollTrigger.create({
            trigger: "#section-contact",
            start: "top 60%",
            onEnter: () => {
                setMatcap(getMatcap(12));
                setBackgroundColor('#071a34'); // Deep midnight
            },
            onLeaveBack: () => {
                setMatcap(getMatcap(9));
                setBackgroundColor('#0d2b4a');
            }
        });


    }, [])

    useEffect(() => {
    }, [])


    return (
        <>
            <primitive object={model.scene} position={[ 0.25, -0.55, 0 ]} rotation={[ 0, Math.PI / 3.9, 0 ]} />
            <directionalLight position={[ 0, 5, 5 ]} color={0xFFFFFF} intensity={10} />
        </>
    )
})

export default Dog