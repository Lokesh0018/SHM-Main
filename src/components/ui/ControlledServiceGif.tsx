import { useState, useEffect, useRef } from 'react';

interface ControlledServiceGifProps {
  src: string;
  staticSrc?: string;
  alt: string;
  isHovered?: boolean;
  className?: string;
  objectFit?: 'cover' | 'contain';
}

const VIDEO_EXTENSIONS = ['.webm', '.mp4', '.ogg'];

function isVideo(src: string): boolean {
  return VIDEO_EXTENSIONS.some(ext => src.includes(ext));
}

export function ControlledServiceGif({
  src,
  staticSrc,
  alt,
  isHovered = false,
  className = '',
  objectFit = 'cover'
}: ControlledServiceGifProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const shouldPlay = isHovered && !prefersReducedMotion;
  const isVideoSrc = isVideo(src);

  useEffect(() => {
    if (!videoRef.current || !isVideoSrc) return;
    if (shouldPlay) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [shouldPlay, isVideoSrc]);

  const objClass = objectFit === 'contain' ? 'object-contain p-2' : 'object-cover object-center';

  if (isVideoSrc) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-slate-950 ${className}`}>
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          className={`w-full h-full ${objClass} transition-transform duration-500 ease-out`}
        />
        <div
          className={`absolute inset-0 bg-radial from-[#00A8E8]/20 via-transparent to-transparent transition-opacity duration-300 pointer-events-none z-10 ${
            shouldPlay ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  const resolvedStaticSrc =
    staticSrc ||
    src
      .replace('/images/services/', '/images/services/static/')
      .replace('.gif', '.webp');

  const currentSrc = shouldPlay ? src : resolvedStaticSrc;

  return (
    <div className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-slate-950 ${className}`}>
      <img
        key={currentSrc}
        src={currentSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full ${objClass} transition-transform duration-500 ease-out ${
          shouldPlay ? 'scale-105 brightness-105' : 'scale-100 brightness-95'
        }`}
      />
      <div
        className={`absolute inset-0 bg-radial from-[#00A8E8]/20 via-transparent to-transparent transition-opacity duration-300 pointer-events-none z-10 ${
          shouldPlay ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default ControlledServiceGif;
