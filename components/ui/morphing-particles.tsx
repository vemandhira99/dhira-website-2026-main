"use client";

import React, { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    targetX: number;
    targetY: number;
    baseX: number;
    baseY: number;
    color: string;
    size: number;
}

interface MorphingParticlesProps {
    icon: React.ElementType; // Lucide Icon Component
    color: string;
    className?: string;
}

export const MorphingParticles = ({ icon: Icon, color, className }: MorphingParticlesProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const particles = useRef<Particle[]>([]);
    const animationFrameId = useRef<number>();
    const isHovering = useRef(false);

    // --- PHYSICS CONFIGURATION (ANTIGRAVITY) ---
    // --- PHYSICS CONFIGURATION (ANTIGRAVITY) ---
    const CONFIG = {
        DENSITY: 2,        // High resolution scan (was 3) to capture thin lines
        SIZE_MIN: 0.6,
        SIZE_MAX: 1.4,     // Slightly larger max size (was 1.2) for presence
        FORM_SPEED: 0.04,
        DRIFT_SPEED: 0.002,
        DRIFT_RADIUS: 40,
        FRICTION: 0.90,
    };

    // --- CORE FUNCTIONS ---

    const initParticles = (width: number, height: number, targetPoints: { x: number; y: number }[]) => {
        const currentCount = particles.current.length;
        const targetCount = targetPoints.length;
        const totalNeeded = Math.max(currentCount, targetCount, 300);

        // Add pool
        if (currentCount < totalNeeded) {
            for (let i = currentCount; i < totalNeeded; i++) {
                particles.current.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: 0,
                    vy: 0,
                    targetX: Math.random() * width,
                    targetY: Math.random() * height,
                    baseX: Math.random() * 1000,
                    baseY: Math.random() * 1000,
                    color: color,
                    size: Math.random() * (CONFIG.SIZE_MAX - CONFIG.SIZE_MIN) + CONFIG.SIZE_MIN,
                });
            }
        }

        // Assign targets
        for (let i = 0; i < particles.current.length; i++) {
            const p = particles.current[i];

            if (i < targetCount) {
                p.targetX = targetPoints[i].x;
                p.targetY = targetPoints[i].y;
            } else {
                p.targetX = Math.random() * width;
                p.targetY = Math.random() * height;
            }

            p.color = color;
        }
    };

    const scanIcon = (width: number, height: number) => {
        if (!width || !height) return;

        // 1. Generate SVG Markup for the Icon
        const iconSize = Math.min(width, height) * 0.8; // 80% Size (was 0.5)
        const svgString = renderToStaticMarkup(
            <Icon
                size={iconSize}
                stroke="white"
                strokeWidth={2.5} // Bold stroke (was 1.5) to capture pixels
                fill="none"
                absoluteStrokeWidth={true}
            />
        );

        // 2. Wrap in container SVG to center it
        // We use viewbox logic to center the icon in the canvas rect
        // Lucide icons are usually 24x24 viewBox. 
        // We simply place the generated SVG (which has width/height) into a data URI.
        // Actually `renderToStaticMarkup` with `size` prop on Lucide adds width/height attributes.

        // To center it, we can't easily transform via CSS in a data URI.
        // Easiest hack: Scan a canvas where we draw the image at (width-size)/2.

        const img = new Image();
        img.onload = () => {
            const offscreen = document.createElement('canvas');
            offscreen.width = width;
            offscreen.height = height;
            const ctx = offscreen.getContext('2d', { willReadFrequently: true });

            if (ctx) {
                // Determine Center
                const x = (width - iconSize) / 2;
                const y = (height - iconSize) / 2;

                ctx.drawImage(img, x, y);

                // Scan
                const points = [];
                const data = ctx.getImageData(0, 0, width, height).data;

                for (let py = 0; py < height; py += CONFIG.DENSITY) {
                    for (let px = 0; px < width; px += CONFIG.DENSITY) {
                        const alpha = data[(py * width + px) * 4 + 3];
                        if (alpha > 100) {
                            points.push({ x: px, y: py });
                        }
                    }
                }

                // Init with new points
                initParticles(width, height, points);
            }
        };

        // Create Data URI. 
        // We need to encode the SVG properly.
        // NOTE: Standard Lucide SVG usually lacks xmlns. `renderToStaticMarkup` produces it? 
        // Lucide React elements are <svg ...>.
        // We must ensure 'xmlns="http://www.w3.org/2000/svg"' exists.
        let fullSvg = svgString;
        if (!fullSvg.includes("xmlns")) {
            fullSvg = fullSvg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
        }

        img.src = 'data:image/svg+xml;base64,' + btoa(unescapes(encodeURIComponent(fullSvg)));
    };

    // Helper to handle UTF8 chars in SVG if any (standard btoa hack)
    function unescapes(str: string) {
        return str.replace(/%([0-9A-F]{2})/g, function (match, p1) {
            return String.fromCharCode(parseInt(p1, 16));
        });
    }


    // --- LIFECYCLE ---

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = container.clientWidth;
        let height = container.clientHeight;
        let time = 0;

        const handleResize = () => {
            width = container.clientWidth;
            height = container.clientHeight;
            canvas.width = width;
            canvas.height = height;
            // Re-scan
            scanIcon(width, height);
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial

        // Animation Loop
        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            time += 0.01;

            const hovering = isHovering.current;

            // Update & Draw
            particles.current.forEach((p) => {
                let destX = p.targetX;
                let destY = p.targetY;

                if (!hovering) {
                    // IDLE: Local Drift (Antigravity Memory)
                    // Particles wander *near* their target, creating a "cloud" of the shape
                    const noiseX = Math.sin(time + p.baseX) * CONFIG.DRIFT_RADIUS;
                    const noiseY = Math.cos(time + p.baseY) * CONFIG.DRIFT_RADIUS;
                    destX = p.targetX + noiseX;
                    destY = p.targetY + noiseY;
                }

                // Physics
                const dx = destX - p.x;
                const dy = destY - p.y;

                p.vx += dx * CONFIG.FORM_SPEED;
                p.vy += dy * CONFIG.FORM_SPEED;
                p.vx *= CONFIG.FRICTION;
                p.vy *= CONFIG.FRICTION;

                p.x += p.vx;
                p.y += p.vy;

                // Draw
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        };
    }, []); // Run once to set up loop. But wait, if ICON changes?

    // If Icon changes, we need to Re-Scan.
    useEffect(() => {
        const container = containerRef.current;
        if (container) {
            scanIcon(container.clientWidth, container.clientHeight);
        }
    }, [Icon]);

    return (
        <div
            ref={containerRef}
            className={className}
            onMouseEnter={() => isHovering.current = true}
            onMouseLeave={() => isHovering.current = false}
        >
            <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />
        </div>
    );
};
