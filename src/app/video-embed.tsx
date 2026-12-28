"use client";

import { useState } from "react";

type Props = {
  title: string;
  channel: string;
  youtubeId?: string;
};

// Tıklanınca yüklenen YouTube oynatıcısı: sayfa açılırken YouTube'a istek gitmez
// (küçük resim hariç), oynatıcı çerezsiz (nocookie) alan adından gelir.
export function VideoEmbed({ title, channel, youtubeId }: Props) {
  const [playing, setPlaying] = useState(false);

  if (youtubeId && playing) {
    return (
      <div className="mt-4 aspect-video overflow-hidden rounded-2xl bg-paper">
        <iframe
          className="size-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  const thumb = youtubeId
    ? { backgroundImage: `url(https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg)` }
    : undefined;

  const face = (
    <>
      <span className="absolute top-3 left-3 bg-paper px-3 py-1 text-xs font-bold text-ink">
        {channel}
      </span>
      {!youtubeId && (
        <span
          className={`font-extrabold tracking-tight max-w-md text-center text-2xl leading-tight md:text-3xl`}
        >
          {title}
        </span>
      )}
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-4 grid size-12 place-items-center bg-accent text-lg text-ink transition-transform group-hover/video:scale-125"
      >
        ▶
      </span>
    </>
  );

  const box =
    "group/video relative mt-4 grid aspect-video w-full place-items-center overflow-hidden rounded-2xl border border-line bg-paper bg-cover bg-center p-5 text-ink";

  if (!youtubeId) return <div className={box}>{face}</div>;

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Videoyu oynat: ${title}`}
      style={thumb}
      className={`${box} cursor-pointer`}
    >
      {face}
    </button>
  );
}
