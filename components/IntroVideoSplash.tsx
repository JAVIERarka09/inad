"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { InadLogo } from "./InadLogo";

export function IntroVideoSplash() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  const [visible, setVisible] = useState(!isAdminRoute);
  const [fadingOut, setFadingOut] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const dismiss = () => {
    if (fadingOut) return;
    setFadingOut(true);
    setTimeout(() => {
      setVisible(false);
    }, 500);
  };

  useEffect(() => {
    if (!visible || isAdminRoute) return;

    const el = videoRef.current;
    if (el && !videoFailed) {
      el.defaultMuted = true;
      el.muted = true;
      el.play().catch(() => {
        // If autoplay with current state fails, ensure muted and retry
        el.muted = true;
        el.play().catch(() => { });
      });
    }

    // Safety timeout in case video stalls before firing onEnded
    const fallbackTimer = setTimeout(
      () => {
        dismiss();
      },
      videoFailed ? 2400 : 8000
    );

    return () => clearTimeout(fallbackTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, videoFailed, isAdminRoute]);

  const toggleSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  if (!visible || isAdminRoute) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-500 ${fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      aria-label="Intro Video Logo INAD RENT CAR"
    >
      {!videoFailed ? (
        <video
          ref={videoRef}
          src="/images/inad.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={dismiss}
          onError={() => setVideoFailed(true)}
          className="relative z-10 h-full w-full max-h-[85vh] max-w-[92vw] object-contain"
        />
      ) : (
        <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center animate-pulse">
          <InadLogo variant="stacked" theme="dark" className="scale-125" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Sewa Mobil Terpercaya
          </p>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2.5">
        {!videoFailed && (
          <button
            type="button"
            onClick={toggleSound}
            className="rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-xs font-semibold text-[#0F2647] shadow-sm backdrop-blur-md transition hover:bg-slate-100 cursor-pointer"
          >
            {isMuted ? "Aktifkan Suara" : "Matikan Suara"}
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          className="rounded-full bg-[#1456A8] px-5 py-2 text-xs font-bold text-white shadow-md transition hover:bg-[#0F4488] cursor-pointer"
        >
          Masuk Website &rarr;
        </button>
      </div>
    </div>
  );
}
