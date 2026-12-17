"use client";

import { useEffect, useRef, useState } from "react";

interface VideoHeroProps {
  videos: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  posters: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  children: React.ReactNode;
  className?: string;
  overlay?: boolean;
  overlayClassName?: string;
}

export function VideoHero({
  videos,
  posters,
  children,
  className = "",
  overlay = true,
  overlayClassName = "",
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileBreakpoint = window.matchMedia("(max-width: 767px)");
    const tabletBreakpoint = window.matchMedia("(max-width: 1023px)");
    const syncVideo = () => {
      const source = mobileBreakpoint.matches
        ? videos.mobile
        : tabletBreakpoint.matches
          ? videos.tablet
          : videos.desktop;
      const sourceChanged = video.getAttribute("src") !== source;

      if (sourceChanged) {
        setVideoPlaying(false);
        video.src = source;
        video.load();
      }

      if (motionPreference.matches) {
        video.pause();
        setVideoPlaying(false);
        return;
      }

      if (sourceChanged || video.paused) {
        void video.play().catch(() => setVideoPlaying(false));
      }
    };

    syncVideo();
    mobileBreakpoint.addEventListener("change", syncVideo);
    tabletBreakpoint.addEventListener("change", syncVideo);
    motionPreference.addEventListener("change", syncVideo);
    return () => {
      mobileBreakpoint.removeEventListener("change", syncVideo);
      tabletBreakpoint.removeEventListener("change", syncVideo);
      motionPreference.removeEventListener("change", syncVideo);
      video.pause();
    };
  }, [videos.desktop, videos.mobile, videos.tablet]);

  return (
    <section
      className={`video-hero-section ${className}`}
      aria-labelledby="hero-heading"
    >
      <div
        className="video-hero__poster video-hero__poster--mobile"
        style={{ backgroundImage: `url("${posters.mobile}")` }}
        aria-hidden="true"
      />
      <div
        className="video-hero__poster video-hero__poster--tablet"
        style={{ backgroundImage: `url("${posters.tablet}")` }}
        aria-hidden="true"
      />
      <div
        className="video-hero__poster video-hero__poster--desktop"
        style={{ backgroundImage: `url("${posters.desktop}")` }}
        aria-hidden="true"
      />
      <video
        ref={videoRef}
        className={`video-hero video-hero__video ${
          videoPlaying ? "is-playing" : ""
        }`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setVideoPlaying(true)}
        onError={() => setVideoPlaying(false)}
      />

      {overlay && (
        <div
          className={`video-hero__overlay ${overlayClassName}`}
          aria-hidden="true"
        />
      )}

      <div className="video-hero__content">{children}</div>
    </section>
  );
}
