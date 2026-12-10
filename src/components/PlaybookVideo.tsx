"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const SPEEDS = [1, 1.5, 2] as const;
const STORAGE_KEY = "playbook-speed";
const CHANGE_EVENT = "playbook-speed-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function savedSpeed() {
  let saved = 1;
  try {
    saved = Number(window.localStorage.getItem(STORAGE_KEY));
  } catch {}
  return SPEEDS.includes(saved as (typeof SPEEDS)[number]) ? saved : 1;
}

/**
 * The workbook film with 1x, 1.5x and 2x speed buttons under it. The chosen
 * speed is remembered across lessons. With JS off the buttons stay hidden and
 * the native player still works.
 */
export default function PlaybookVideo({
  src,
  poster,
  label,
  frameClassName,
  aspect,
}: {
  src: string;
  poster?: string;
  label: string;
  frameClassName: string;
  aspect: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // 0 on the server: the buttons render only once the browser has a speed.
  const speed = useSyncExternalStore(subscribe, savedSpeed, () => 0);
  const ready = speed > 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !ready) return;
    const apply = () => {
      video.playbackRate = speed;
    };
    apply();
    // Some browsers reset the rate when the source loads.
    video.addEventListener("loadedmetadata", apply);
    return () => video.removeEventListener("loadedmetadata", apply);
  }, [speed, ready]);

  function choose(value: number) {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Storage blocked: the speed still applies below, it just isn't remembered.
      const video = videoRef.current;
      if (video) video.playbackRate = value;
      return;
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <div>
      <div className={frameClassName} style={{ aspectRatio: aspect }}>
        <video
          ref={videoRef}
          className="h-full w-full bg-night object-contain"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={label}
        />
      </div>
      {ready && (
        <div role="group" aria-label="Playback speed" className="mt-3 flex items-center justify-end gap-1.5">
          <span className="mr-1 text-sm font-semibold text-mute">Speed</span>
          {SPEEDS.map((value) => {
            const active = value === speed;
            return (
              <button
                key={value}
                type="button"
                onClick={() => choose(value)}
                aria-pressed={active}
                className={
                  "press min-h-9 min-w-12 rounded-full px-3 text-sm font-bold ![transition-property:transform,background-color,color] " +
                  (active ? "bg-ink text-white" : "bg-[#f1f3f5] text-ink hover:bg-[#e4e8ec]")
                }
              >
                {value}x
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
