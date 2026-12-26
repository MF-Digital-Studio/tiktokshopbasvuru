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
      <div className="mt-4 aspect-video border-2 border-ink bg-ink">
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
      <span className="absolute top-3 left-3 rounded-sm bg-kraft px-2 py-0.5 text-[0.65rem] font-bold text-ink">
        {channel}
      </span>
      {!youtubeId && (
        <span
          className={`font-display font-extrabold max-w-md text-center text-2xl leading-tight md:text-3xl`}
        >
          {title}
        </span>
      )}
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-sm border-2 border-paper bg-post text-lg text-paper"
      >
        ▶
      </span>
    </>
  );

  const box =
    "relative mt-4 grid aspect-video w-full place-items-center overflow-hidden border-2 border-ink bg-ink bg-cover bg-center p-5 text-paper";

  if (!youtubeId) return <div className={box}>{face}</div>;

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Videoyu oynat: ${title}`}
      style={thumb}
      className={`${box} cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-post`}
    >
      {face}
    </button>
  );
}
