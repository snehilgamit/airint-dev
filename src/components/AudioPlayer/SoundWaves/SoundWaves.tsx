import React, { useEffect } from 'react'
import "./styles.css"

type SoundWavesProps = {
    isPlaying: boolean
    barLength?: number
    className?: string
    barWidth?: number
}

const SoundWaves = ({ isPlaying, barLength = 6, className,barWidth }: SoundWavesProps) => {
    useEffect(() => {
        const bars = document.querySelectorAll(".bar");
        for (let i = 0; i < bars.length; i++) {
            bars.forEach((bar) => {
                const htmlBar = bar as HTMLElement;
                htmlBar.style.animationDuration = `${Math.random() * (0.1 - 0.5) + 0.7}s`;
            });
        }
    }, [])
    return (
        <div className={`sound-wave ${className}`}>
            {Array.from({ length: barLength }, (_, i) => (
                <div className={`bar width-${barWidth || 2} rounded-full ${isPlaying && 'playing'}`} key={i}></div>
            ))}
        </div>
    )
}

export default SoundWaves