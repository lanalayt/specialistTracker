"use client";

import { useRef, useState } from "react";

/**
 * Homepage intro video. Nothing but the poster loads until the visitor presses
 * play, so the video never slows the page down, and it plays with sound.
 */
export function IntroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    videoRef.current?.focus();
    // If the browser refuses to play, the native controls are there to use.
    videoRef.current?.play().catch(() => {});
  };

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-card border border-border bg-bg"
      style={{ boxShadow: "0 0 80px rgba(0,212,160,0.2)" }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={started}
        playsInline
        preload="none"
        aria-label="Specialist Tracker intro video"
        className="absolute inset-0 h-full w-full"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the Specialist Tracker intro video"
          className="group absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: "rgba(10, 15, 20, 0.35)" }}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-bg shadow-accent-lg transition group-hover:scale-110 sm:h-24 sm:w-24">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-1 h-8 w-8 sm:h-12 sm:w-12">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
