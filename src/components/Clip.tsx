import { useEffect, useRef } from 'react';

// Vídeo mudo que toca só enquanto aparece na tela; com movimento reduzido, espera o play.
const Clip = ({ name, width, height, label, caption }: { name: string; width: number; height: number; label: string; caption: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={`mx-auto py-4 ${width > 800 ? '' : 'max-w-lg'}`}>
      <video ref={ref} className="h-auto w-full rounded-2xl bg-coal" width={width} height={height} poster={`/blog/${name}.webp`} aria-label={label} muted loop playsInline controls preload="none">
        <source src={`/blog/${name}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="mt-3 text-base opacity-80">{caption}</figcaption>
    </figure>
  );
};

export default Clip;
