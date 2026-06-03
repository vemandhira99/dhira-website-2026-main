import React from "react";

export function BrandLogo({ className = "", theme = "light" }: { className?: string, theme?: "light" | "dark" }) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="DHIRA Logo"
        >
            <defs>
                <linearGradient id="brain-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" /> {/* Blue */}
                    <stop offset="50%" stopColor="#8B5CF6" /> {/* Violet */}
                    <stop offset="100%" stopColor="#EC4899" /> {/* Pink */}
                </linearGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Brain Outline/Shell */}
            <path
                d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15"
                stroke="url(#brain-glow)"
                strokeWidth="0.5"
                fill="none"
                opacity="0.2"
            />

            {/* Neural Network / Synapses */}
            <g stroke="url(#brain-glow)" strokeWidth="1.5" strokeOpacity="0.4" filter="url(#glow)">
                <path d="M50 25 L35 40 L25 55 L40 75 L60 75 L75 55 L65 40 Z" fill="none" />
                <path d="M35 40 L65 40" />
                <path d="M25 55 L75 55" />
                <path d="M40 75 L50 25" />
                <path d="M60 75 L50 25" />
                <path d="M35 40 L50 60 L65 40" />
                <path d="M25 55 L50 60 L75 55" />
            </g>

            {/* Nucleus / Processing Core */}
            <circle cx="50" cy="60" r="10" fill="url(#brain-glow)" opacity="0.15" />
            <circle cx="50" cy="60" r="4" fill="url(#brain-glow)" filter="url(#glow)">
                <animate
                    attributeName="r"
                    values="3.5;4.5;3.5"
                    dur="2s"
                    repeatCount="indefinite"
                />
            </circle>

            {/* Glowing Nodes */}
            <g fill="url(#brain-glow)" filter="url(#glow)">
                <circle cx="50" cy="25" r="2.5" />
                <circle cx="35" cy="40" r="2" />
                <circle cx="65" cy="40" r="2" />
                <circle cx="25" cy="55" r="2.5" />
                <circle cx="75" cy="55" r="2.5" />
                <circle cx="40" cy="75" r="2" />
                <circle cx="60" cy="75" r="2" />
            </g>

            {/* Synaptic Pulses */}
            <circle r="1" fill="white">
                <animateMotion
                    path="M50 25 L35 40 L25 55 L40 75"
                    dur="3s"
                    repeatCount="indefinite"
                />
            </circle>
            <circle r="1" fill="white">
                <animateMotion
                    path="M50 25 L65 40 L75 55 L60 75"
                    dur="3.5s"
                    repeatCount="indefinite"
                />
            </circle>

        </svg>
    );
}
