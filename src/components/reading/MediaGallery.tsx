import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Disc, Music, Mic } from 'lucide-react';
import type { LetterMediaItem } from '../../types/letter';

interface MediaGalleryProps {
  media: LetterMediaItem[];
  accentColor: string;
}

const AudioPlayerCard: React.FC<{ item: LetterMediaItem; accentColor: string }> = ({
  item,
  accentColor,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(item.durationSec || 0);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const style = item.presentationStyle || 'minimal';
  const isVinyl = style === 'vinyl';
  const isCassette = style === 'cassette';

  return (
    <div
      className={`rounded-md border p-4 transition-colors ${
        isCassette
          ? 'bg-[#EFE3CE] border-[#D9C3A3] text-[#332923]'
          : isVinyl
            ? 'bg-[#272220] border-[#3E3632] text-[#EDE4D8]'
            : 'bg-white/75 border-[#E8D9C5] text-[#332923]'
      }`}
    >
      <audio
        ref={audioRef}
        src={item.url}
        muted={muted}
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (el && el.duration) {
            setProgress((el.currentTime / el.duration) * 100);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current?.duration) setDuration(audioRef.current.duration);
        }}
        onEnded={() => setPlaying(false)}
      />

      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause audio' : 'Play audio'}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 cursor-pointer transition-transform active:scale-95"
          style={{ backgroundColor: accentColor }}
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-medium truncate">
            {item.type === 'voice' ? (
              <Mic className="w-3.5 h-3.5 shrink-0 opacity-70" />
            ) : isVinyl ? (
              <Disc className={`w-3.5 h-3.5 shrink-0 ${playing ? 'animate-spin' : ''}`} />
            ) : (
              <Music className="w-3.5 h-3.5 shrink-0 opacity-70" />
            )}
            <span className="truncate">{item.title || item.filename}</span>
          </div>
          {item.artist && (
            <div className="text-[11px] opacity-65 truncate">{item.artist}</div>
          )}

          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => {
              const el = audioRef.current;
              if (el && el.duration) {
                const pct = Number(e.target.value);
                el.currentTime = (pct / 100) * el.duration;
                setProgress(pct);
              }
            }}
            aria-label="Seek audio"
            className="w-full h-1 mt-2 accent-[#A64D58] cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-2 text-[11px] opacity-70 shrink-0">
          <span>
            {duration > 0
              ? `${Math.floor(duration / 60)}:${String(Math.floor(duration % 60)).padStart(2, '0')}`
              : '0:00'}
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="p-1 hover:opacity-100 cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {item.caption && <p className="mt-2.5 text-xs italic opacity-75">{item.caption}</p>}
    </div>
  );
};

export const MediaGallery: React.FC<MediaGalleryProps> = ({ media, accentColor }) => {
  if (!media || media.length === 0) return null;

  const sorted = [...media].sort((a, b) => a.displayOrder - b.displayOrder);
  const images = sorted.filter((m) => m.type === 'image');
  const videos = sorted.filter((m) => m.type === 'video');
  const audios = sorted.filter((m) => m.type === 'audio' || m.type === 'voice');

  return (
    <div className="mt-10 space-y-6">
      {images.length > 0 && (
        <div
          className={`grid gap-5 ${
            images.some((i) => i.presentationStyle === 'side-by-side') && images.length > 1
              ? 'sm:grid-cols-2'
              : 'grid-cols-1'
          }`}
        >
          {images.map((img) => {
            const isPolaroid = img.presentationStyle === 'polaroid';
            const isVintage = img.presentationStyle === 'vintage';
            const isFilm = img.presentationStyle === 'film-strip';
            return (
              <figure
                key={img.id}
                className={`mx-auto w-full max-w-md transition-transform ${
                  isPolaroid
                    ? 'bg-white p-3 pb-7 shadow-md border border-black/5 -rotate-1'
                    : isFilm
                      ? 'bg-[#1D1918] p-3 border-y-4 border-dashed border-white/30'
                      : isVintage
                        ? 'p-2 bg-[#EFE3CE] border border-[#D9C3A3] shadow-sm'
                        : 'overflow-hidden rounded-sm shadow-sm'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption || img.filename}
                  loading="lazy"
                  className={`w-full h-auto max-h-[380px] object-cover ${
                    isVintage ? 'sepia-[0.25] contrast-[0.95]' : ''
                  }`}
                />
                {img.caption && (
                  <figcaption
                    className={`mt-2.5 text-center text-xs italic ${
                      isPolaroid ? 'text-[#49352F]' : isFilm ? 'text-white/80' : 'opacity-75'
                    }`}
                  >
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      )}

      {videos.length > 0 && (
        <div className="space-y-5">
          {videos.map((vid) => (
            <figure
              key={vid.id}
              className="mx-auto w-full max-w-lg rounded-md overflow-hidden border border-black/10 bg-black/5 shadow-sm"
            >
              <video
                src={vid.url}
                controls
                preload="metadata"
                playsInline
                className="w-full max-h-[360px] bg-black"
              />
              {vid.caption && (
                <figcaption className="px-3 py-2 text-xs italic opacity-75 text-center">
                  {vid.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {audios.length > 0 && (
        <div className="space-y-3 max-w-lg mx-auto">
          {audios.map((aud) => (
            <AudioPlayerCard key={aud.id} item={aud} accentColor={accentColor} />
          ))}
        </div>
      )}
    </div>
  );
};
