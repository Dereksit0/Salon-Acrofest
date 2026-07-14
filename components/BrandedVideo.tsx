"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

type BrandedVideoProps = {
  src: string;
  poster: string;
  title: string;
  aspectClassName: string;
  /** Reproduce en bucle, silenciado, desde que carga (vitrinas destacadas) */
  autoPlayMuted?: boolean;
  /** Segundos a saltar al iniciar, para omitir intros de marca */
  startAt?: number;
  /** Omite el borde/fondo propios cuando un contenedor padre ya los aplica */
  bare?: boolean;
};

export default function BrandedVideo({
  src,
  poster,
  title,
  aspectClassName,
  autoPlayMuted = false,
  startAt = 0,
  bare = false,
}: BrandedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(autoPlayMuted);
  const [muted, setMuted] = useState(autoPlayMuted);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) el.play();
    else el.pause();
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const skipIntro = () => {
    const el = videoRef.current;
    if (el && startAt && el.currentTime < startAt) el.currentTime = startAt;
  };

  return (
    <div
      className={`group relative overflow-hidden ${
        bare ? "" : "rounded-sm border border-border bg-surface"
      } ${aspectClassName}`}
    >
      <video
        ref={videoRef}
        autoPlay={autoPlayMuted}
        muted={autoPlayMuted}
        loop
        playsInline
        preload="metadata"
        poster={poster}
        onLoadedMetadata={skipIntro}
        onPlay={() => {
          skipIntro();
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onClick={togglePlay}
        className="h-full w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-105"
        aria-label={title}
      >
        <source src={src} type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />

      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Reproducir ${title}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose/90 text-cream shadow-lg shadow-black/40 ring-4 ring-cream/10 transition-transform group-hover:scale-110">
            <Play size={24} className="ml-1" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}

      <div className="absolute bottom-3 right-3 flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          aria-label={playing ? `Pausar ${title}` : `Reproducir ${title}`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-cream backdrop-blur-sm transition-colors hover:bg-rose"
        >
          {playing ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleMute();
          }}
          aria-label={muted ? "Activar sonido" : "Silenciar video"}
          aria-pressed={!muted}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-cream backdrop-blur-sm transition-colors hover:bg-rose"
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>
    </div>
  );
}
