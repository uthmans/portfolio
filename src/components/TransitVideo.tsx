import { useEffect, useRef } from "react";

const media = `${import.meta.env.BASE_URL}media/kufr-malik-transit`;

// Plays muted while on screen, so the section moves; never loads before it is seen, and stays still for reduced motion.
export default function TransitVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className="transit-video"
      controls
      muted
      loop
      playsInline
      preload="none"
      width="1080"
      height="1920"
      poster={`${media}-poster.jpg`}
      aria-label="Kufr Malik Transit: real app screens showing vans on the route, seats left, call or WhatsApp, the driver's start-shift screen, and Arabic and English"
    >
      <source src={`${media}.mp4`} type="video/mp4" />
    </video>
  );
}
