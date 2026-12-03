import { useState, useEffect, useRef } from 'react';

interface ControlledServiceGifProps {
  /** Service video (WebM/MP4). */
  src: string;
  /** Optional poster override; defaults to the frame extracted for this video. */
  staticSrc?: string;
  alt: string;
  isHovered?: boolean;
  className?: string;
  objectFit?: 'cover' | 'contain';
}

/** Still frames extracted from each service video (src/assets/services/posters/<name>.webp). */
const POSTERS = import.meta.glob('../../assets/services/posters/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const POSTER_BY_NAME: Record<string, string> = Object.fromEntries(
  Object.entries(POSTERS).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url])
);

/** Maps a (possibly hashed) video URL like /assets/ai_solutions-AbC123.webm to its poster. */
function posterFor(src: string): string | undefined {
  const file = src.split('/').pop()?.split('?')[0] ?? '';
  const base = file.replace(/\.(webm|mp4|ogg)$/, '').split('-')[0];
  return POSTER_BY_NAME[base];
}

/** Touch devices have no hover, so videos play while visible instead. */
const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

export function ControlledServiceGif({
  src,
  staticSrc,
  alt,
  isHovered = false,
  className = '',
  objectFit = 'cover'
}: ControlledServiceGifProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // On touch devices, play while at least 60% of the card is on screen
  useEffect(() => {
    if (!isCoarsePointer() || !wrapRef.current) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.6), {
      threshold: [0, 0.6, 1],
    });
    io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  const shouldPlay = (isHovered || inView) && !prefersReducedMotion;

  useEffect(() => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    if (shouldPlay) {
      video.play().catch(() => {});
    } else if (!video.paused || video.currentTime > 0) {
      video.pause();
      video.currentTime = 0;
    }
  }, [shouldPlay]);

  const objClass = objectFit === 'contain' ? 'object-contain p-2' : 'object-cover object-center';

  return (
    <div ref={wrapRef} className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-slate-950 ${className}`}>
      {/* No autoplay and preload="none": only the small poster loads until the video is actually played */}
      <video
        ref={videoRef}
        src={src}
        poster={staticSrc ?? posterFor(src)}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        className={`w-full h-full ${objClass} transition-transform duration-500 ease-out`}
      />
      <div
        className={`absolute inset-0 bg-radial from-brand/20 via-transparent to-transparent transition-opacity duration-300 pointer-events-none z-10 ${
          shouldPlay ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default ControlledServiceGif;
