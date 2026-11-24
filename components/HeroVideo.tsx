"use client";

import { useEffect, useRef, useState } from "react";

const POSTER = "/images/hero-poster.jpg";
const DESKTOP_SRC = "/hero.mp4";
const MOBILE_SRC = "/hero-mobile.mp4";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const widthMq = window.matchMedia("(max-width: 767px)");

    const update = () => {
      if (motionMq.matches) {
        setSrc(null);
        return;
      }
      setSrc(widthMq.matches ? MOBILE_SRC : DESKTOP_SRC);
    };

    update();
    motionMq.addEventListener("change", update);
    widthMq.addEventListener("change", update);
    return () => {
      motionMq.removeEventListener("change", update);
      widthMq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    video.load();
    void video.play().catch(() => {
      /* autoplay may be blocked; poster remains visible */
    });
  }, [src]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- static poster fallback for reduced-motion / pre-src */}
      <img
        src={POSTER}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      {src ? (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-10 size-full object-cover"
          poster={POSTER}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}
