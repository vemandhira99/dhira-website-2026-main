"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Ultra-smooth spring physics
    const springConfig = { stiffness: 500, damping: 38 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const updateCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const checkHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const interactive = target.closest('button, a, [role="button"], input, textarea, select, [data-cursor-hover]');
            setIsHovering(!!interactive);
        };

        window.addEventListener('mousemove', updateCursor);
        window.addEventListener('mousemove', checkHover);

        return () => {
            window.removeEventListener('mousemove', updateCursor);
            window.removeEventListener('mousemove', checkHover);
        };
    }, [mouseX, mouseY]);

    return (
        <>
            <style jsx global>{`
                * {
                    cursor: none !important;
                }
            `}</style>

            {/* Center Dot */}
            <motion.div
                className="fixed pointer-events-none z-[9999]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    className="rounded-full"
                    animate={{
                        width: isHovering ? 8 : 5,
                        height: isHovering ? 8 : 5,
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    style={{
                        backgroundColor: '#2563eb',
                        boxShadow: isHovering
                            ? '0 0 12px rgba(37, 99, 235, 1)'
                            : '0 0 6px rgba(37, 99, 235, 0.8)'
                    }}
                />
            </motion.div>

            {/* Outer Ring - Scales up on hover */}
            <motion.div
                className="fixed pointer-events-none z-[9998]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.svg
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                    style={{ overflow: 'visible' }}
                    animate={{
                        scale: isHovering ? 1.4 : 1,
                        opacity: isHovering ? 1 : 0.9,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                >
                    <circle
                        cx="40"
                        cy="40"
                        r="20"
                        fill="none"
                        stroke="#2563eb"
                        strokeWidth={isHovering ? "2.5" : "1.5"}
                        strokeDasharray="14 10"
                        style={{
                            filter: isHovering
                                ? 'drop-shadow(0 0 8px rgba(37, 99, 235, 0.7))'
                                : 'drop-shadow(0 0 4px rgba(37, 99, 235, 0.4))'
                        }}
                    />

                    {/* Scanner effect - corner brackets */}
                    {isHovering && (
                        <>
                            {/* Top-left corner */}
                            <path
                                d="M 20 24 L 20 20 L 24 20"
                                stroke="#2563eb"
                                strokeWidth="2"
                                fill="none"
                                opacity="0.8"
                            />
                            {/* Top-right corner */}
                            <path
                                d="M 56 20 L 60 20 L 60 24"
                                stroke="#2563eb"
                                strokeWidth="2"
                                fill="none"
                                opacity="0.8"
                            />
                            {/* Bottom-left corner */}
                            <path
                                d="M 24 60 L 20 60 L 20 56"
                                stroke="#2563eb"
                                strokeWidth="2"
                                fill="none"
                                opacity="0.8"
                            />
                            {/* Bottom-right corner */}
                            <path
                                d="M 60 56 L 60 60 L 56 60"
                                stroke="#2563eb"
                                strokeWidth="2"
                                fill="none"
                                opacity="0.8"
                            />
                        </>
                    )}
                </motion.svg>
            </motion.div>
        </>
    );
}
