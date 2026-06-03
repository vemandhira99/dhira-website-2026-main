"use client";

import { useEffect, useRef } from 'react';

interface TricolorStreamsProps {
    className?: string;
}

interface Particle {
    x: number;
    progress: number; // 0 to 1 along the stream
    speed: number;
    size: number;
    alpha: number;
    stream: 'saffron' | 'green';
    lane: number; // which horizontal lane (0-3)
}

export function TricolorStreams({ className = "" }: TricolorStreamsProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;

        const particles: Particle[] = [];

        // Colors
        const saffronColor = '#FF9933';
        const greenColor = '#138808';
        const navyColor = '#000080';

        // Configuration
        const particlesPerLane = 12; // More visible particles
        const saffronLanes = 4;
        const greenLanes = 4;

        // Initialize particles
        function initParticles() {
            particles.length = 0;

            // Saffron particles (top)
            for (let lane = 0; lane < saffronLanes; lane++) {
                for (let i = 0; i < particlesPerLane; i++) {
                    particles.push({
                        x: 0,
                        progress: (i / particlesPerLane) + (Math.random() * 0.05),
                        speed: 0.004 + (Math.random() * 0.002), // 0.4-0.6% per frame
                        size: 3 + (Math.random() * 2), // 3-5px
                        alpha: 0.25 + (Math.random() * 0.15), // 25-40% visible
                        stream: 'saffron',
                        lane: lane
                    });
                }
            }

            // Green particles (bottom)
            for (let lane = 0; lane < greenLanes; lane++) {
                for (let i = 0; i < particlesPerLane; i++) {
                    particles.push({
                        x: 0,
                        progress: (i / particlesPerLane) + (Math.random() * 0.05),
                        speed: 0.004 + (Math.random() * 0.002),
                        size: 3 + (Math.random() * 2),
                        alpha: 0.20 + (Math.random() * 0.12), // 20-32% visible
                        stream: 'green',
                        lane: lane
                    });
                }
            }
        }

        // Draw Ashoka Chakra (rotating, elegant)
        let chakraRotation = 0;

        function drawChakra(rotation: number) {
            if (!ctx) return;

            const centerX = width / 2;
            const centerY = height / 2;
            const radius = Math.min(width, height) * 0.12;

            // Save context state
            ctx.save();

            // Translate to center, rotate, then translate back
            ctx.translate(centerX, centerY);
            ctx.rotate(rotation);
            ctx.translate(-centerX, -centerY);

            ctx.strokeStyle = navyColor;
            ctx.lineWidth = 1.5;
            ctx.globalAlpha = 0.12;

            // Outer circle
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.stroke();

            // 24 spokes
            for (let i = 0; i < 24; i++) {
                const angle = (i / 24) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(
                    centerX + Math.cos(angle) * radius,
                    centerY + Math.sin(angle) * radius
                );
                ctx.stroke();
            }

            // Inner circle
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius * 0.15, 0, Math.PI * 2);
            ctx.stroke();

            // Center dot
            ctx.globalAlpha = 0.15;
            ctx.fillStyle = navyColor;
            ctx.beginPath();
            ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = 1;

            // Restore context state
            ctx.restore();
        }

        // Animation
        function animate() {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            // Increment rotation (slow, elegant spin)
            chakraRotation += 0.008; // ~0.5 degrees per frame

            // Draw streams (subtle gradient backgrounds)
            const laneHeight = 40;
            const laneSpacing = 40;

            // Saffron streams
            ctx.globalAlpha = 0.06;
            for (let lane = 0; lane < saffronLanes; lane++) {
                const y = 80 + (lane * laneSpacing);
                const gradient = ctx.createLinearGradient(0, y, width, y);
                gradient.addColorStop(0, 'transparent');
                gradient.addColorStop(0.5, saffronColor);
                gradient.addColorStop(1, 'transparent');
                ctx.fillStyle = gradient;
                ctx.fillRect(0, y - 2, width, 4);
            }

            // Green streams
            for (let lane = 0; lane < greenLanes; lane++) {
                const y = height - 80 - (lane * laneSpacing);
                const gradient = ctx.createLinearGradient(0, y, width, y);
                gradient.addColorStop(0, 'transparent');
                gradient.addColorStop(0.5, greenColor);
                gradient.addColorStop(1, 'transparent');
                ctx.fillStyle = gradient;
                ctx.fillRect(0, y - 2, width, 4);
            }
            ctx.globalAlpha = 1;

            // Draw rotating Ashoka Chakra
            drawChakra(chakraRotation);

            // Update and draw particles
            particles.forEach(particle => {
                // Update progress
                particle.progress += particle.speed;
                if (particle.progress > 1) {
                    particle.progress = 0; // Loop
                }

                // Calculate position
                particle.x = particle.progress * width;

                let y: number;
                if (particle.stream === 'saffron') {
                    y = 80 + (particle.lane * laneSpacing);
                } else {
                    y = height - 80 - (particle.lane * laneSpacing);
                }

                // Add subtle wave
                const wave = Math.sin(particle.progress * Math.PI * 4) * 3;
                y += wave;

                // Draw particle with glow
                const color = particle.stream === 'saffron' ? saffronColor : greenColor;

                // Outer glow
                ctx.globalAlpha = particle.alpha * 0.3;
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(particle.x, y, particle.size * 1.8, 0, Math.PI * 2);
                ctx.fill();

                // Core particle
                ctx.globalAlpha = particle.alpha;
                ctx.beginPath();
                ctx.arc(particle.x, y, particle.size, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.globalAlpha = 1;
            animationRef.current = requestAnimationFrame(animate);
        }

        initParticles();
        animate();

        const handleResize = () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            initParticles();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
        />
    );
}
