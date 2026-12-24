import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Play, Upload } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { ProfilePhoto } from './PortfolioElements';

export function HeroMedia() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [hostedVideoFailed, setHostedVideoFailed] = useState(false);
  const [mode, setMode] = useState<'video' | 'photo'>('video');
  const [dragging, setDragging] = useState(false);

  const activeVideoSrc =
    localVideoUrl ?? (hostedVideoFailed ? null : PROFILE.introVideo || null);
  const showingVideo = Boolean(activeVideoSrc) && mode === 'video';

  useEffect(() => {
    return () => {
      if (localVideoUrl) {
        URL.revokeObjectURL(localVideoUrl);
      }
    };
  }, [localVideoUrl]);

  const handleFile = (file: File | undefined | null) => {
    if (!file || !file.type.startsWith('video/')) return;
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setLocalVideoUrl(nextUrl);
    setMode('video');
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div className="w-full max-w-md md:ml-auto">
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={onInputChange}
        className="hidden"
        aria-label="Choose an intro video file"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`relative overflow-hidden rounded-xl border transition-colors bg-[var(--surface)] ${
          dragging
            ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]'
            : 'border-[var(--border)]'
        } ${
          showingVideo
            ? 'aspect-video w-full'
            : 'aspect-[4/5] w-56 sm:w-64 md:w-72 md:ml-auto'
        }`}
      >
        {showingVideo && activeVideoSrc ? (
          <video
            key={activeVideoSrc}
            src={activeVideoSrc}
            poster={PROFILE.photo}
            controls
            playsInline
            preload="metadata"
            aria-label={PROFILE.introVideoLabel}
            onError={() => {
              if (!localVideoUrl) {
                setHostedVideoFailed(true);
              }
            }}
            className="w-full h-full object-cover bg-[var(--surface)]"
          />
        ) : (
          <ProfilePhoto className="w-full h-full" />
        )}
      </div>

      <div
        className={`mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--muted)] ${
          showingVideo ? 'justify-end' : 'justify-start md:justify-end'
        }`}
      >
        {activeVideoSrc && (
          <button
            type="button"
            onClick={() =>
              setMode((prev) => (prev === 'video' ? 'photo' : 'video'))
            }
            className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
          >
            {showingVideo ? (
              <>
                <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show photo</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Watch intro video</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-4 transition-colors cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{localVideoUrl ? 'Change video' : 'Preview intro video'}</span>
        </button>
      </div>
    </div>
  );
}
