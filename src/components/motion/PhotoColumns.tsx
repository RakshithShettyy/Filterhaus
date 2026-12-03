"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Frame = { src: string; alt: string };

const columnClass = ["reel-col reel-col--a", "reel-col reel-col--b", "reel-col reel-col--c"];

function driftColumns(frames: Frame[]) {
  const unique = frames.filter(
    (frame, index, all) => frame.src && all.findIndex((item) => item.src === frame.src) === index,
  );
  if (unique.length === 0) return [];
  const buckets: Frame[][] = [[], [], []];
  unique.forEach((frame, index) => buckets[index % 3].push(frame));
  return buckets.map((bucket) => {
    const base = bucket.length > 0 ? bucket : [unique[0]];
    const half: Frame[] = [];
    while (half.length < 8) half.push(base[half.length % base.length]);
    return [...half, ...half];
  });
}

export function TypedWord({ words, className }: { words: readonly string[]; className?: string }) {
  const [text, setText] = useState(words[0] ?? "");
  const [full, setFull] = useState(words[0] ?? "");
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      setReduce(true);
      setText(words[0] ?? "");
      setFull(words[0] ?? "");
    };
    if (motion.matches || words.length < 2) {
      stop();
      return;
    }
    setReduce(false);
    let wordIndex = 0;
    let count = words[0].length;
    let deleting = true;
    let timer = 0;
    const step = () => {
      const current = words[wordIndex] ?? "";
      if (deleting) {
        count -= 1;
        setText(current.slice(0, Math.max(count, 0)));
        if (count <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setFull(words[wordIndex] ?? "");
          timer = window.setTimeout(step, 260);
          return;
        }
        timer = window.setTimeout(step, 45);
        return;
      }
      count += 1;
      const next = words[wordIndex] ?? "";
      setText(next.slice(0, count));
      if (count >= next.length) {
        deleting = true;
        timer = window.setTimeout(step, 1900);
        return;
      }
      timer = window.setTimeout(step, 95);
    };
    timer = window.setTimeout(step, 1800);
    const onChange = () => {
      if (motion.matches) stop();
    };
    motion.addEventListener("change", onChange);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", onChange);
    };
  }, [words]);

  return (
    <span className={className}>
      <span className="sr-only">{full}</span>
      <span aria-hidden="true" className="inline-block leading-none">
        {reduce ? full : text}
        {reduce ? null : <span className="reel-caret" />}
      </span>
    </span>
  );
}

export function PhotoColumns({ frames }: { frames: Frame[] }) {
  const columns = driftColumns(frames);
  if (columns.length === 0) return null;

  return (
    <div className="grid h-full grid-cols-3 items-start gap-3 overflow-hidden" aria-hidden="true">
      {columns.map((column, columnIndex) => (
        <div key={columnClass[columnIndex]} className={columnClass[columnIndex]}>
          {column.map((frame, index) => (
            <div key={`${frame.src}-${index}`} className="relative aspect-[2/3] w-full shrink-0 overflow-hidden rounded-[10px]">
              <Image
                src={frame.src}
                alt=""
                fill
                priority={columnIndex === 0 && index === 0}
                sizes="(min-width: 1024px) 16vw, 30vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
