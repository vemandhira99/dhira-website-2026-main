"use client";

import { useEffect, useRef } from 'react';

interface ParticleSwarmProps {
    targets: {
        elementId: string;
        triggered: boolean;
    }[];
}

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseX?: number;
    baseY?: number;
    color: string;
    size: number;
    isTextParticle: boolean;
    alpha: number; // Individual alpha for smooth fade-in
    targetId?: string; // Track which target this particle belongs to
}

export function ParticleSwarm({ targets }: ParticleSwarmProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const targetsRef = useRef(targets);
    const animationRef = useRef<number>();

    useEffect(() => {
        targetsRef.current = targets;
    }, [targets]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        let particles: Particle[] = [];
        // let textPoints: { x: number, y: number }[] = []; // Removed

        const palette = ['#93c5fd', '#60a5fa', '#3b82f6']; // Blue tones for background
        const textColors = ['#2563eb', '#3b82f6', '#60a5fa']; // Vibrant blues

        // ----------------------------------------------------
        // 1. TEXT SAMPLING (Ultra-Sharp) - Multi-Target
        // ----------------------------------------------------
        function sampleText() {
            let hasPoints = false;

            // Iterate through all targets
            targetsRef.current.forEach(target => {
                const marker = document.getElementById(target.elementId);
                if (!marker) return;

                const rect = marker.getBoundingClientRect();
                const computedStyle = window.getComputedStyle(marker);

                // Capture exact typography
                const fontSize = computedStyle.fontSize;
                const fontFamily = computedStyle.fontFamily;
                const fontWeight = computedStyle.fontWeight;
                const letterSpacing = computedStyle.letterSpacing;

                // Calculate center
                const baseX = rect.left + (rect.width / 2);
                const baseY = rect.top + (rect.height / 2);

                const offscreen = document.createElement('canvas');
                offscreen.width = width;
                offscreen.height = height;
                const offCtx = offscreen.getContext('2d');
                if (!offCtx) return;

                offCtx.fillStyle = 'white';

                // Match exactly
                offCtx.font = `${fontWeight} ${fontSize} ${fontFamily}`;
                offCtx.textAlign = 'center';
                offCtx.textBaseline = 'middle';
                offCtx.letterSpacing = letterSpacing;

                offCtx.fillText(marker.innerText, baseX, baseY);

                const imageData = offCtx.getImageData(0, 0, width, height);
                const data = imageData.data;

                // Density: Match "Complexity" (assuming standard density)
                // Using step = 2 (dense) as before, but checking bounds
                const step = 2; // Keep it dense for premium look

                for (let y = 0; y < height; y += step) {
                    for (let x = 0; x < width; x += step) {
                        if (data[(y * 4 * width) + (x * 4) + 3] > 128) {
                            particles.push({
                                x: Math.random() * width,
                                y: Math.random() * height,
                                vx: 0, vy: 0,
                                baseX: x,
                                baseY: y,
                                color: textColors[Math.floor(Math.random() * textColors.length)],
                                size: Math.random() * 0.8 + 0.4, // Smaller: 0.4-1.2px
                                isTextParticle: true,
                                alpha: 0, // Start invisible
                                targetId: target.elementId
                            });
                            hasPoints = true;
                        }
                    }
                }
            });

            return hasPoints;
        }

        // ----------------------------------------------------
        // 2. BACKGROUND SHAPES (Premium Detail)
        // ----------------------------------------------------
        const bgShapes = [
            (i: number, total: number) => { // 0. WAVE
                const x = (i / total) * width;
                const normalize = (i / total) * Math.PI * 6; // More waves
                const amplitude = 180;
                return { x, y: height / 2 + Math.sin(normalize) * amplitude };
            },
            (i: number, total: number) => { // 1. GLOBE (Detailed with lat/long lines)
                const r = 320;
                // Create latitude and longitude lines
                const latLines = 8; // horizontal circles
                const longLines = 12; // vertical meridians

                const lineType = i % 2; // Alternate between lat and long

                if (lineType === 0) {
                    // Latitude circles (horizontal)
                    const latIndex = Math.floor((i / total) * latLines);
                    const lat = (latIndex / latLines) * Math.PI - Math.PI / 2;
                    const circleR = r * Math.cos(lat);
                    const angle = (i / total) * Math.PI * 2 * longLines;

                    return {
                        x: width / 2 + circleR * Math.cos(angle),
                        y: height / 2 + r * Math.sin(lat)
                    };
                } else {
                    // Longitude meridians (vertical)
                    const longIndex = Math.floor((i / total) * longLines);
                    const angle = (longIndex / longLines) * Math.PI * 2;
                    const phi = ((i % 100) / 100) * Math.PI;

                    return {
                        x: width / 2 + r * Math.sin(phi) * Math.cos(angle),
                        y: height / 2 + r * Math.cos(phi)
                    };
                }
            },
            (i: number, total: number) => { // 2. KNOWLEDGE GRAPH (3-4 clusters with connections)
                const clusters = 4;
                const particlesPerCluster = Math.floor(total / clusters);
                const clusterIndex = Math.floor(i / particlesPerCluster);

                // Cluster centers positioned strategically
                const clusterCenters = [
                    { x: width * 0.3, y: height * 0.35 },
                    { x: width * 0.7, y: height * 0.35 },
                    { x: width * 0.5, y: height * 0.65 },
                    { x: width * 0.5, y: height * 0.5 }
                ];

                const center = clusterCenters[clusterIndex % clusters];
                const localIndex = i % particlesPerCluster;

                // Some particles form the cluster nodes
                if (localIndex < particlesPerCluster * 0.6) {
                    // Node particles (orbit around cluster center)
                    const angle = (localIndex / (particlesPerCluster * 0.6)) * Math.PI * 2;
                    const radius = 60 + Math.random() * 40;
                    return {
                        x: center.x + Math.cos(angle) * radius,
                        y: center.y + Math.sin(angle) * radius
                    };
                } else {
                    // Connection particles (lines between clusters)
                    const nextCluster = clusterCenters[(clusterIndex + 1) % clusters];
                    const t = (localIndex - particlesPerCluster * 0.6) / (particlesPerCluster * 0.4);
                    return {
                        x: center.x + (nextCluster.x - center.x) * t,
                        y: center.y + (nextCluster.y - center.y) * t
                    };
                }
            },
            (i: number, total: number) => { // 3. PIE CHART (Half filled)
                const centerX = width / 2;
                const centerY = height / 2;
                const radius = 280;

                // Half of particles form the filled section (0° to 180°)
                // Other half form the arc outline

                if (i < total / 2) {
                    // Filled section (fan of particles from center to arc)
                    const angle = (i / (total / 2)) * Math.PI; // 0 to 180 degrees
                    const distance = Math.random() * radius; // From center to edge

                    return {
                        x: centerX + Math.cos(angle) * distance,
                        y: centerY + Math.sin(angle) * distance
                    };
                } else {
                    // Outline arc (rest of the circle)
                    const angle = ((i - total / 2) / (total / 2)) * Math.PI * 2;

                    return {
                        x: centerX + Math.cos(angle) * radius,
                        y: centerY + Math.sin(angle) * radius
                    };
                }
            }
        ];
        let currentBgShape = 0;

        // ----------------------------------------------------
        // 3. INIT
        // ----------------------------------------------------
        function initParticles() {
            particles = [];

            // Sample text for all targets
            sampleText();

            // Background particles - REMOVED per user request
            // for (let i = 0; i < 600; i++) {
            //     particles.push({
            //         x: Math.random() * width,
            //         y: Math.random() * height,
            //         vx: 0, vy: 0,
            //         color: palette[Math.floor(Math.random() * palette.length)],
            //         size: Math.random() * 2 + 0.5,
            //         isTextParticle: false,
            //         alpha: 0.3
            //     });
            // }
        }

        // ----------------------------------------------------
        // 4. ANIMATION
        // ----------------------------------------------------
        function animate() {
            if (!ctx) return; // TypeScript null check
            ctx.clearRect(0, 0, width, height);

            let bgIndex = 0;
            const bgTotal = 600;
            // const isTriggered = triggerRef.current; // Removed

            particles.forEach(p => {
                let tx = p.x;
                let ty = p.y;
                let force = 0;

                if (p.isTextParticle) {
                    // Find status of this particle's target
                    const targetStatus = targetsRef.current.find(t => t.elementId === p.targetId);
                    const isTriggered = targetStatus ? targetStatus.triggered : false;

                    if (isTriggered) {
                        // FORMATION MODE - with subtle breathing
                        const time = Date.now() * 0.0003;
                        // Micro-oscillation around base position (0.3px max)
                        const breatheX = Math.sin(time + p.size * 5) * 0.3;
                        const breatheY = Math.cos(time + p.size * 7) * 0.3;

                        tx = p.baseX! + breatheX;
                        ty = p.baseY! + breatheY;
                        force = 0.004;

                        // Smooth fade-in to prevent flicker
                        if (p.alpha < 1) {
                            p.alpha = Math.min(1, p.alpha + 0.02);
                        }
                    } else {
                        // CHAOS MODE
                        const time = Date.now() * 0.0002;
                        tx = p.x + Math.sin(time + p.size * 10) * 10;
                        ty = p.y + Math.cos(time + p.size * 10) * 10;
                        force = 0.005;

                        // Keep very faint
                        p.alpha = 0.2;
                    }
                } else {
                    // BACKGROUND
                    const pos = bgShapes[currentBgShape](bgIndex, bgTotal);
                    tx = pos.x;
                    ty = pos.y;
                    bgIndex++;
                    force = 0.0005;
                }

                // Physics
                const dx = tx - p.x;
                const dy = ty - p.y;

                p.vx += dx * force;
                p.vy += dy * force;

                const friction = 0.92;
                p.vx *= friction;
                p.vy *= friction;

                p.x += p.vx;
                p.y += p.vy;

                // Render with individual alpha
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            animationRef.current = requestAnimationFrame(animate);
        }

        setTimeout(initParticles, 100);
        animationRef.current = requestAnimationFrame(animate);

        const shapeInterval = setInterval(() => {
            currentBgShape = (currentBgShape + 1) % bgShapes.length;
        }, 8000);

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        };
        window.addEventListener('resize', handleResize);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            clearInterval(shapeInterval);
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />;
}
