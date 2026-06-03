import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const size = {
    width: 32,
    height: 32,
}
export const contentType = 'image/png'

export default function Icon() {
    const nodes = [0, 60, 120, 180, 240, 300];

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'transparent',
                }}
            >
                <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                >
                    {/* The Block (Google Labs Blue) */}
                    <rect x="0" y="0" width="32" height="32" rx="6" fill="#4285F4" />

                    {/* The Mandala / Network (Interconnected) */}
                    <circle cx="16" cy="16" r="8" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
                    <circle cx="16" cy="16" r="3" fill="white" />

                    {nodes.map(deg => (
                        <g key={deg} transform={`rotate(${deg} 16 16)`}>
                            <line x1="16" y1="16" x2="16" y2="8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            <circle cx="16" cy="8" r="1.5" fill="white" />
                        </g>
                    ))}

                </svg>
            </div>
        ),
        { ...size }
    )
}
