"use client";
import { useCallback, useEffect, useState } from "react";
import { Photo, imgUrl } from "./Bits";

// Click a photo to enlarge; arrows/keys to browse; Esc to close.
export default function GalleryGrid({ items, all }) {
  const [i, setI] = useState(null);
  const cur = i == null ? null : all[i];
  const go = useCallback((d) => setI((x) => (x + d + all.length) % all.length), [all.length]);
  useEffect(() => {
    if (i == null) return;
    const k = (e) => { if (e.key === "Escape") setI(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [i, go]);
  return (
    <>
      <div className="masonry">
        {items.map((x) => (
          <figure key={x.slug} style={{ margin: 0 }}>
            <button className="zoom" onClick={() => setI(all.findIndex((a) => a.slug === x.slug))} aria-label={`Enlarge: ${x.cap}`}>
              <Photo img={x} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" />
            </button>
            <figcaption className="muted small">{x.cap}</figcaption>
          </figure>
        ))}
      </div>
      {cur && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={cur.cap} onClick={() => setI(null)}>
          <button className="lb-x" aria-label="Close" onClick={() => setI(null)}>×</button>
          <button className="lb-n prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={imgUrl(cur, cur.widths[cur.widths.length - 1])} alt={cur.alt} />
            <figcaption>{cur.cap} <span className="muted">({i + 1}/{all.length})</span></figcaption>
          </figure>
          <button className="lb-n next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
        </div>
      )}
    </>
  );
}
