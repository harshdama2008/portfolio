"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Project } from "@/lib/content";

export function DemoButton({ name, demo }: { name: string; demo: Project["demo"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <>
      <button
        type="button"
        className="btn"
        onClick={() => {
          setFailed(false);
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Play aria-hidden="true" className="size-4 fill-current" />
        Play demo<span className="sr-only"> of {name}</span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name} demo`}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto rounded-3xl border border-line bg-surface text-ink backdrop:bg-black/70"
      >
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between gap-6">
            <p className="font-bold">{name} demo</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close demo"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-line hover:border-accent"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          {/* The GIF is only requested once the demo is opened. */}
          {open && (
            <div
              className="relative mx-auto grid place-items-center overflow-hidden rounded-2xl bg-well text-sm text-muted"
              style={{
                aspectRatio: `${demo.width} / ${demo.height}`,
                height: `min(calc(100dvh - 9rem), calc((100vw - 5rem) * ${demo.height / demo.width}), ${demo.height}px)`,
              }}
            >
              <p role="status">{failed ? "The demo couldn’t load." : "Loading demo…"}</p>
              {!failed && (
                <Image
                  src={demo.src}
                  alt={demo.alt}
                  fill
                  unoptimized
                  loading="eager"
                  onError={() => setFailed(true)}
                  className="object-contain text-transparent"
                />
              )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
