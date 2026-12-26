"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Programme } from "./rtn";

/* Le lecteur YouTube ne se charge qu'au clic, pour économiser les données. */
export function LivePlayer({ programmes }: { programmes: Programme[] }) {
  const [selected, setSelected] = useState(programmes[0]);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="player">
      <div>
        <div className="player-screen">
          {playing ? (
            <iframe
              key={selected.id}
              src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0`}
              title={selected.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Lire : ${selected.title}`}
            >
              <Image
                src={`https://i.ytimg.com/vi/${selected.id}/hq720.jpg`}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 62vw"
              />
              <span className="player-play">
                <Play aria-hidden="true" fill="currentColor" />
              </span>
            </button>
          )}
        </div>
        <p className="player-title" aria-live="polite">
          {selected.title}
        </p>
      </div>
      <ul className="programmes" aria-label="Derniers programmes de la RTN">
        {programmes.map((programme) => (
          <li key={programme.id}>
            <button
              type="button"
              aria-pressed={programme.id === selected.id}
              onClick={() => {
                setSelected(programme);
                setPlaying(true);
              }}
            >
              <span className="programme-title">{programme.title}</span>
              <span className="programme-date">{programme.date}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
