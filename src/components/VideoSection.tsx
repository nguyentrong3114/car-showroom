"use client";

import { useRef, useEffect, useState } from "react";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

export default function VideoSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => { });
        }
    }, []);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !muted;
            setMuted(!muted);
        }
    };

    return (
        <section className="relative w-full overflow-hidden" style={{ height: "85vh" }}>
            {/* Video */}
            <video
                ref={videoRef}
                src="/video/intro.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 px-4 text-center z-10">
                <p className="text-xs font-semibold tracking-[0.35em] text-blue-400 uppercase mb-4">
                    Trải Nghiệm Đẳng Cấp
                </p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight tracking-tight drop-shadow-2xl">
                    Cảm Nhận Sức Mạnh <br className="hidden md:block" />
                    <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        Trên Từng Cung Đường
                    </span>
                </h2>
                <p className="text-base md:text-lg text-white/70 max-w-xl leading-relaxed">
                    Mỗi chiếc xe là một tuyên ngôn về phong cách sống — tinh tế, mạnh mẽ và đầy cảm xúc.
                </p>
            </div>

            {/* Mute toggle button */}
            <button
                onClick={toggleMute}
                aria-label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
                className="absolute bottom-6 right-6 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
                {muted ? <FaVolumeMute size={15} /> : <FaVolumeUp size={15} />}
            </button>

            {/* Bottom fade into page */}
         </section>
    );
}
