import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';

const ThreeBackground = ({ shape, color, setHandStatus, registerCameraCallback }) => {
    const containerRef = useRef(null);

    // Mutable refs to be accessed in animation loop
    const shapeRef = useRef(shape);
    const colorRef = useRef(color);

    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const rendererRef = useRef(null);
    const particlesRef = useRef(null);
    const geometryRef = useRef(null);
    const materialRef = useRef(null);

    // Data refs
    const shapesRef = useRef({ sphere: [], heart: [], flower: [], saturn: [] });
    const currentPositionsRef = useRef(null);
    const transformPositionsRef = useRef([]);

    // Hand tracking state refs
    const isHandDetectedRef = useRef(false);
    const handOpennessRef = useRef(1.0);
    const smoothedOpennessRef = useRef(1.0);
    const mouseXRef = useRef(0);
    const mouseYRef = useRef(0);
    const windowHalfXRef = useRef(window.innerWidth / 2);
    const windowHalfYRef = useRef(window.innerHeight / 2);

    useEffect(() => {
        shapeRef.current = shape;
        // Update transform target immediately
        if (shapesRef.current[shape]) {
            transformPositionsRef.current = shapesRef.current[shape];
        }
    }, [shape]);

    useEffect(() => {
        colorRef.current = color;
        if (materialRef.current) {
            materialRef.current.color.set(color);
        }
    }, [color]);

    useEffect(() => {
        // --- CONFIG ---
        const PARTICLE_COUNT = 8000;
        const PARTICLE_SIZE = 3.5;
        const TRANSITION_SPEED = 0.05;

        // --- SCENE SETUP ---
        const scene = new THREE.Scene();
        sceneRef.current = scene;
        scene.fog = new THREE.FogExp2(0xFDFBF7, 0.001);

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 2000);
        camera.position.z = 600;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight);
        containerRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // --- SHAPE GENERATION ---
        const generateShapes = () => {
            // 1. Sphere
            const radius = 250;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
                const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
                shapesRef.current.sphere.push(
                    radius * Math.cos(theta) * Math.sin(phi),
                    radius * Math.sin(theta) * Math.sin(phi),
                    radius * Math.cos(phi)
                );
            }

            // 2. Heart
            const heartScale = 15;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const t = Math.random() * Math.PI * 2;
                let x = 16 * Math.pow(Math.sin(t), 3);
                let y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
                let z = (Math.random() - 0.5) * 10;
                shapesRef.current.heart.push(
                    (x * heartScale) + (Math.random() - 0.5) * 15,
                    (y * heartScale) + (Math.random() - 0.5) * 15,
                    (z * heartScale) + (Math.random() - 0.5) * 15
                );
            }

            // 3. Flower
            const flowerScale = 180;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.random() * Math.PI;
                const k = 4;
                const r = Math.cos(k * theta) * Math.sin(phi) * flowerScale + (Math.random() * 50);
                shapesRef.current.flower.push(
                    r * Math.cos(theta),
                    r * Math.sin(theta),
                    r * Math.cos(phi) * 0.5
                );
            }

            // 4. Saturn
            const planetRadius = 140;
            const ringInner = 180;
            const ringOuter = 340;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                if (i < PARTICLE_COUNT * 0.4) {
                    const phi = Math.acos(-1 + (2 * i) / (PARTICLE_COUNT * 0.4));
                    const theta = Math.sqrt((PARTICLE_COUNT * 0.4) * Math.PI) * phi;
                    shapesRef.current.saturn.push(
                        planetRadius * Math.cos(theta) * Math.sin(phi),
                        planetRadius * Math.sin(theta) * Math.sin(phi),
                        planetRadius * Math.cos(phi)
                    );
                } else {
                    const angle = Math.random() * Math.PI * 2;
                    const dist = ringInner + Math.random() * (ringOuter - ringInner);
                    shapesRef.current.saturn.push(
                        Math.cos(angle) * dist,
                        (Math.random() - 0.5) * 8,
                        Math.sin(angle) * dist
                    );
                }
            }
        };
        generateShapes();

        // --- PARTICLES INIT ---
        transformPositionsRef.current = shapesRef.current[shapeRef.current]; // Initial shape
        currentPositionsRef.current = new Float32Array(shapesRef.current[shapeRef.current]);

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(currentPositionsRef.current), 3));
        geometryRef.current = geometry;

        // --- TEXTURE GENERATION (No external deps) ---
        const getTexture = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 32;
            canvas.height = 32;
            const context = canvas.getContext('2d');
            const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
            gradient.addColorStop(0, 'rgba(255,255,255,1)');
            gradient.addColorStop(0.2, 'rgba(240,240,240,1)');
            gradient.addColorStop(0.4, 'rgba(128,128,128,1)');
            gradient.addColorStop(1, 'rgba(0,0,0,1)');
            context.fillStyle = gradient;
            context.fillRect(0, 0, 32, 32);
            const texture = new THREE.Texture(canvas);
            texture.needsUpdate = true;
            return texture;
        };

        const material = new THREE.PointsMaterial({
            size: PARTICLE_SIZE,
            color: new THREE.Color(colorRef.current),
            map: getTexture(), // Use generated texture
            alphaTest: 0.5,
            transparent: true,
            sizeAttenuation: true,
            blending: THREE.AdditiveBlending
        });
        materialRef.current = material;

        const particles = new THREE.Points(geometry, material);
        particlesRef.current = particles;
        scene.add(particles);


        // --- EVENTS ---
        const onPointerMove = (event) => {
            if (event.isPrimary === false) return;
            mouseXRef.current = event.clientX - windowHalfXRef.current;
            mouseYRef.current = event.clientY - windowHalfYRef.current;
        };

        const onWindowResize = () => {
            windowHalfXRef.current = window.innerWidth / 2;
            windowHalfYRef.current = window.innerHeight / 2;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        document.addEventListener('pointermove', onPointerMove);
        window.addEventListener('resize', onWindowResize);


        // --- ANIMATION LOOP ---
        let animationId;
        const animateThreeJS = () => {
            animationId = requestAnimationFrame(animateThreeJS);

            // 1. Hand Tracking Openness Logic
            let targetOpenness = 1.0;
            if (isHandDetectedRef.current) {
                targetOpenness = handOpennessRef.current;
            } else {
                const time = Date.now() * 0.001;
                targetOpenness = 0.8 + Math.sin(time) * 0.2;
            }
            smoothedOpennessRef.current += (targetOpenness - smoothedOpennessRef.current) * 0.1;

            // 2. Scale
            const scale = 0.4 + (smoothedOpennessRef.current * 1.4);
            particles.scale.setScalar(scale);

            // 3. Rotation
            particles.rotation.y += 0.001;
            camera.position.x += (mouseXRef.current * 0.5 - camera.position.x) * 0.05;
            camera.position.y += (-mouseYRef.current * 0.5 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            // 4. Morphing
            const positionsAttribute = geometry.attributes.position;
            const currentPos = positionsAttribute.array;
            const targetPos = transformPositionsRef.current;

            let needsUpdate = false;
            // Iterate all particles
            // NOTE: optimization - limit checks? No, we need to check all.
            // targetPos might be shorter/longer? No, fixed count.
            for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
                const target = targetPos[i];
                const diff = target - currentPos[i];
                if (Math.abs(diff) > 0.01) {
                    currentPos[i] += diff * TRANSITION_SPEED;
                    needsUpdate = true;
                }
            }

            if (needsUpdate) {
                positionsAttribute.needsUpdate = true;
            }

            renderer.render(scene, camera);
        };
        animateThreeJS();


        // --- MEDIAPIPE INIT FUNCTION ---
        const startCamera = async () => {
            console.log("Initializing Camera...");
            const videoElement = document.createElement('video');
            videoElement.style.display = 'none';
            // Important: Camera util requires the video element to be in DOM and playing?
            // Usually it handles it, but let's append to body to be safe.
            document.body.appendChild(videoElement);

            const hands = new Hands({
                locateFile: (file) => {
                    // Use specific version matching package.json to avoid mismatch
                    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`;
                }
            });

            hands.setOptions({
                maxNumHands: 1,
                modelComplexity: 1,
                minDetectionConfidence: 0.6,
                minTrackingConfidence: 0.6
            });

            hands.onResults((results) => {
                if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
                    isHandDetectedRef.current = true;
                    setHandStatus("Hand Detected");

                    const landmarks = results.multiHandLandmarks[0];
                    const wrist = landmarks[0];
                    const tips = [4, 8, 12, 16, 20];
                    let totalDist = 0;
                    tips.forEach(idx => {
                        const tip = landmarks[idx];
                        const d = Math.sqrt(Math.pow(tip.x - wrist.x, 2) + Math.pow(tip.y - wrist.y, 2));
                        totalDist += d;
                    });
                    const avgDist = totalDist / 5;
                    let normalized = (avgDist - 0.15) / (0.55 - 0.15);
                    handOpennessRef.current = Math.max(0, Math.min(1, normalized));
                } else {
                    isHandDetectedRef.current = false;
                    setHandStatus("Show Hand...");
                }
            });

            const camera = new Camera(videoElement, {
                onFrame: async () => {
                    await hands.send({ image: videoElement });
                },
                width: 640,
                height: 480
            });

            // Add a timeout race to prevent infinite hanging
            const cameraStartPromise = camera.start();
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Camera start timed out")), 10000)
            );

            return Promise.race([cameraStartPromise, timeoutPromise]).then(() => {
                console.log("Camera started successfully");
                setHandStatus("Camera Active");
            });
        };

        if (registerCameraCallback) {
            registerCameraCallback(() => startCamera);
        }

        // Cleanup
        return () => {
            cancelAnimationFrame(animationId);
            document.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('resize', onWindowResize);
            if (containerRef.current && renderer.domElement) {
                containerRef.current.removeChild(renderer.domElement);
            }
            // Dispose geometries/materials
            geometry.dispose();
            material.dispose();
            // Stop camera logic if easy... (Camera instance doesn't have simple stop? it does)
        };
    }, []);

    return <div ref={containerRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: -1, width: '100%', height: '100%', pointerEvents: 'none' }} />;
};
export default ThreeBackground;
