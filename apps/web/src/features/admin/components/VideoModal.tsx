import React from 'react';
import { X, Play } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/api';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videoUrl: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  title,
  videoUrl,
}) => {
  if (!isOpen || !videoUrl) return null;

  const resolved = resolveMediaUrl(videoUrl);

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in select-none"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-[#07130b] border border-emerald-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Play className="w-4 h-4 fill-current" />
            </div>
            <h4 className="text-sm sm:text-base font-black text-white truncate">
              {title || 'ویدیوی آموزشی'}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player (Protected: no download, no PiP, no right-click) */}
        <div
          className="relative w-full aspect-video bg-black flex items-center justify-center"
          onContextMenu={(e) => e.preventDefault()}
        >
          <video
            key={resolved}
            src={resolved}
            controls
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            autoPlay
            playsInline
            preload="auto"
            onContextMenu={(e) => e.preventDefault()}
            className="w-full h-full object-contain"
          >
            مرورگر شما از پخش مستقیم ویدیو پشتیبانی نمی‌کند.
          </video>
        </div>
      </div>
    </div>
  );
};
