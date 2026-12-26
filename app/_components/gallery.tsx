"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "./content";

export function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  const show = (index: number) => {
    setCurrent(index);
    dialog.current?.showModal();
  };
  const step = (delta: number) =>
    setCurrent((i) =>
      i === null ? i : (i + delta + photos.length) % photos.length,
    );

  return (
    <>
      <ul className="gallery">
        {photos.map((item, index) => (
          <li key={item.id} className={`shot shot--${item.id}`}>
            <button
              type="button"
              onClick={() => show(index)}
              aria-label={`Agrandir la photo : ${item.title}, ${item.place}`}
            >
              <span className="shot-frame">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 760px) 100vw, 60vw"
                />
              </span>
              <span className="shot-title">{item.title}</span>
              <span className="shot-place">{item.place}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Photo agrandie"
        onClose={() => setCurrent(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {photo && (
          <figure>
            <Image
              key={photo.id}
              src={photo.image}
              alt={photo.alt}
              placeholder="blur"
              sizes="100vw"
            />
            <figcaption>
              <p aria-live="polite">
                <strong>{photo.title}</strong>
                <span>{photo.place}</span>
                <span>
                  Photo{" "}
                  <a href={photo.source} target="_blank" rel="noreferrer">
                    {photo.author}
                  </a>
                  ,{" "}
                  <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                    {photo.license}
                  </a>
                </span>
              </p>
              <div className="viewer-controls">
                <button type="button" onClick={() => step(-1)} aria-label="Photo précédente">
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Photo suivante">
                  <ChevronRight aria-hidden="true" />
                </button>
                <button type="button" onClick={() => dialog.current?.close()} aria-label="Fermer">
                  <X aria-hidden="true" />
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
