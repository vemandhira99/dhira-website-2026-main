"use client";

import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useState } from "react";

export function TypewriterText({ text, className, duration = 2.5, hideCursorOnComplete = false }: { text: string, className?: string, duration?: number, hideCursorOnComplete?: boolean }) {
    const count = useMotionValue(0);
    const [displayText, setDisplayText] = useState("");
    const [cursorVisible, setCursorVisible] = useState(true);

    useEffect(() => {
        const cursorInterval = setInterval(() => setCursorVisible((v) => !v), 500);

        const controls = animate(count, text.length, {
            type: "tween",
            duration: duration,
            ease: "linear",
            onUpdate: (latest) => {
                setDisplayText(text.slice(0, Math.round(latest)));
            },
            onComplete: () => {
                if (hideCursorOnComplete) {
                    clearInterval(cursorInterval);
                    setCursorVisible(false);
                }
            }
        });

        return () => {
            clearInterval(cursorInterval);
            controls.stop();
        };
    }, [text, count, duration, hideCursorOnComplete]);

    return (
        <span className={className}>
            {displayText}
            {cursorVisible && <span className="animate-pulse ml-1 inline-block w-[2px] h-[1em] bg-blue-500 align-middle" />}
        </span>
    );
}
