'use client';

import React, { useState } from 'react';

export interface JaVideoItem {
  id: string;
  badge: string;
  date?: string;
  title: string;
  desc?: string;
  href: string;
  poster: string;
}

interface JaVideoGalleryProps {
  videos: JaVideoItem[];
  columns?: 2 | 3 | 4;
  compact?: boolean;
}

export default function JaVideoGallery({
  videos,
  columns = 4,
  compact = false,
}: JaVideoGalleryProps) {
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});

  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto'
      : columns === 3
        ? 'grid grid-cols-1 md:grid-cols-3 gap-6'
        : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';

  return (
    <div className={gridClass}>
      {videos.map((vid) => {
        const isPlaying = Boolean(playingIds[vid.id]);
        return (
          <article
            key={vid.id}
            className={
              compact
                ? 'bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow'
                : 'bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col'
            }
          >
            <div className="relative w-full aspect-[9/16] bg-[#091326] overflow-hidden">
              {isPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${vid.id}?autoplay=1&rel=0&modestbranding=1`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingIds((prev) => ({ ...prev, [vid.id]: true }))}
                  aria-label={`${vid.title} を再生`}
                  className="group relative w-full h-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a880]"
                >
                  <img
                    src={vid.poster}
                    alt={vid.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#091326]/90 border-2 border-[#fde68a] text-[#fde68a] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-7 h-7 ml-1"
                        aria-hidden="true"
                      >
                        <path d="M8 5.14v14l11-7-11-7z" />
                      </svg>
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#091326]/85 border border-[#c5a880]/60 text-[#fde68a] text-[11px] font-extrabold">
                    タップして再生
                  </span>
                </button>
              )}
            </div>

            <div className={compact ? 'p-4 flex-1 flex flex-col justify-between' : 'p-5 flex-1 flex flex-col justify-between'}>
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[#091326] text-[11px] font-extrabold">
                    {vid.badge}
                  </span>
                  {vid.date ? (
                    <span className="text-[11px] font-bold text-slate-500 tabular-nums">{vid.date}</span>
                  ) : null}
                </div>
                <h3 className={compact ? 'text-sm font-black text-slate-900 leading-snug mb-3 wb-ka wbka' : 'text-sm sm:text-base font-black text-slate-900 leading-snug mb-2 wb-ka wbka'}>
                  {vid.title}
                </h3>
                {vid.desc ? (
                  <p className="text-xs text-slate-600 leading-[1.75] mb-4 wb-ka wbka">{vid.desc}</p>
                ) : null}
              </div>

              <a
                href={vid.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  compact
                    ? 'inline-flex items-center justify-center w-full py-2 px-3 rounded-xl bg-[#091326] hover:bg-[#102347] text-[#fde68a] text-xs font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a880]'
                    : 'inline-flex items-center justify-center w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-[#102347] text-[#fde68a] text-xs font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a880]'
                }
              >
                {compact ? 'YouTubeで視聴する ↗' : 'YouTubeで大きく見る ↗'}
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
