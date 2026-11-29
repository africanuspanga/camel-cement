"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";

/**
 * Hero background: a 61 KB poster that always renders (so the hero never
 * waits on video), with the ~1 MB looping video layered on top when the
 * visitor can afford it.
 *
 * The video is skipped for "Save data" / 2G connections and for visitors who
 * ask for reduced motion. The old background was a 20 MB MP4 that every phone
 * downloaded in full; on Tanzanian mobile data that was a real cost.
 *
 * useSyncExternalStore (not setState in an effect) with a `false` server
 * snapshot: the server always renders the poster, the client adds the video.
 */

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function canPlayVideo(): boolean {
  const connection = (
    navigator as Navigator & { connection?: NetworkInformationLike }
  ).connection;
  if (connection?.saveData) return false;
  if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) {
    return false;
  }
  return window.matchMedia(MOTION_QUERY).matches;
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function HeroVideo() {
  const playVideo = useSyncExternalStore(subscribe, canPlayVideo, () => false);

  return (
    <>
      <Image
        src="/videos/hero-poster.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {playVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover"
        >
          <source src="/videos/hero-v2.webm" type="video/webm" />
          <source src="/videos/hero-v2.mp4" type="video/mp4" />
        </video>
      ) : null}
    </>
  );
}
