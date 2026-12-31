import React, { useRef, useState } from 'react';
import { Image, Video, Music, Mic, Square, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import type { LetterMediaItem, MediaType } from '../../types/letter';

interface MediaManagerProps {
  media: LetterMediaItem[];
  onChange: (next: LetterMediaItem[]) => void;
}

const MAX_FILE_MB = 25;

export const MediaManager: React.FC<MediaManagerProps> = ({ media, onChange }) => {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const handleFiles = (files: FileList | null, type: MediaType) => {
    if (!files || files.length === 0) return;
    setError(null);

    const added: LetterMediaItem[] = [];
    Array.from(files).forEach((file, idx) => {
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setError(`"${file.name}" exceeds ${MAX_FILE_MB}MB limit.`);
        return;
      }
      const objectUrl = URL.createObjectURL(file);
      added.push({
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        type,
        url: objectUrl,
        filename: file.name,
        mimeType: file.type,
        fileSize: file.size,
        title: type === 'audio' ? file.name.replace(/\.[^/.]+$/, '') : undefined,
        presentationStyle:
          type === 'image' ? 'polaroid' : type === 'video' ? 'cinematic' : 'cassette',
        displayOrder: media.length + added.length,
      });
    });

    if (added.length > 0) {
      onChange([...media, ...added]);
    }
  };

  const startVoiceRecording = async () => {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Voice recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        const item: LetterMediaItem = {
          id: `voice-${Date.now()}`,
          type: 'voice',
          url,
          filename: `Voice note ${new Date().toLocaleTimeString()}`,
          mimeType: 'audio/webm',
          fileSize: blob.size,
          title: 'Personal Voice Message',
          presentationStyle: 'minimal',
          displayOrder: media.length,
        };
        onChange([...media, item]);
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setError('Microphone permission was denied or unavailable.');
    }
  };

  const stopVoiceRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const moveItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= media.length) return;
    const copy = [...media];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy.map((item, i) => ({ ...item, displayOrder: i })));
  };

  const removeItem = (id: string) => {
    const target = media.find((m) => m.id === id);
    if (target?.url.startsWith('blob:')) {
      URL.revokeObjectURL(target.url);
    }
    onChange(
      media
        .filter((m) => m.id !== id)
        .map((item, i) => ({ ...item, displayOrder: i }))
    );
  };

  return (
    <div className="p-4 rounded-md border border-[#E8D9C5] bg-white/75 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-[#8B8177]">
          Multimedia & Memories
        </span>
        <span className="text-[11px] text-[#8B8177]">{media.length} attached</span>
      </div>

      {/* Media Toolbar */}
      <div className="flex flex-wrap gap-2">
        <input
          ref={imageInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files, 'image')}
        />
        <input
          ref={videoInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files, 'video')}
        />
        <input
          ref={audioInputRef}
          type="file"
          accept="audio/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files, 'audio')}
        />

        <button
          type="button"
          onClick={() => imageInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8D9C5] bg-white text-xs text-[#332923] hover:border-[#A64D58] cursor-pointer"
        >
          <Image className="w-3.5 h-3.5 text-[#A64D58]" />
          Add Photo
        </button>
        <button
          type="button"
          onClick={() => videoInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8D9C5] bg-white text-xs text-[#332923] hover:border-[#A64D58] cursor-pointer"
        >
          <Video className="w-3.5 h-3.5 text-[#A64D58]" />
          Add Video
        </button>
        <button
          type="button"
          onClick={() => audioInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8D9C5] bg-white text-xs text-[#332923] hover:border-[#A64D58] cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#A64D58]" />
          Add Song
        </button>
        {!recording ? (
          <button
            type="button"
            onClick={startVoiceRecording}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8D9C5] bg-white text-xs text-[#332923] hover:border-[#A64D58] cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5 text-[#A64D58]" />
            Record Voice
          </button>
        ) : (
          <button
            type="button"
            onClick={stopVoiceRecording}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#A64D58] text-white text-xs animate-pulse cursor-pointer"
          >
            <Square className="w-3 h-3 fill-current" />
            Stop Recording
          </button>
        )}
      </div>

      {error && (
        <div className="p-2.5 rounded bg-[#FBF0F2] border border-[#A64D58]/30 text-xs text-[#A64D58]">
          {error}
        </div>
      )}

      {media.length > 0 && (
        <div className="space-y-2.5">
          {media.map((item, idx) => (
            <div
              key={item.id}
              className="p-2.5 rounded border border-[#E8D9C5] bg-[#FAF7F2] flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#332923] truncate">
                  [{item.type}] {item.title || item.filename}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    className="p-1 text-[#8B8177] hover:text-[#332923] disabled:opacity-30 cursor-pointer"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === media.length - 1}
                    className="p-1 text-[#8B8177] hover:text-[#332923] disabled:opacity-30 cursor-pointer"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="p-1 text-[#A64D58] hover:opacity-75 cursor-pointer"
                    aria-label="Remove media"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={item.caption ?? ''}
                  onChange={(e) => {
                    const copy = [...media];
                    copy[idx] = { ...item, caption: e.target.value };
                    onChange(copy);
                  }}
                  placeholder="Add a memory caption…"
                  className="px-2.5 py-1 text-xs rounded border border-[#E8D9C5] bg-white"
                />
                <select
                  value={item.presentationStyle}
                  onChange={(e) => {
                    const copy = [...media];
                    copy[idx] = { ...item, presentationStyle: e.target.value };
                    onChange(copy);
                  }}
                  className="px-2.5 py-1 text-xs rounded border border-[#E8D9C5] bg-white"
                  aria-label="Presentation style"
                >
                  {item.type === 'image' && (
                    <>
                      <option value="polaroid">Polaroid Frame</option>
                      <option value="vintage">Vintage Photograph</option>
                      <option value="film-strip">Film Strip</option>
                      <option value="side-by-side">Side-by-Side Gallery</option>
                      <option value="full-width">Full-Width</option>
                    </>
                  )}
                  {item.type === 'video' && (
                    <>
                      <option value="cinematic">Cinematic Card</option>
                      <option value="minimal">Minimal Player</option>
                    </>
                  )}
                  {(item.type === 'audio' || item.type === 'voice') && (
                    <>
                      <option value="cassette">Vintage Cassette</option>
                      <option value="vinyl">Vinyl Record</option>
                      <option value="minimal">Minimal Player</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
