"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  src: string; // รูปที่แสดงในการ์ด
  fullSrc: string; // รูปชัดที่แสดงตอนกดขยาย
  fullWidth: number;
  fullHeight: number;
  alt: string;
  className?: string;
};

export default function ImageLightbox({ src, fullSrc, fullWidth, fullHeight, alt, className = "" }: Props) {
  const [open, setOpen] = useState(false);

  // กด Esc เพื่อปิด และล็อกการเลื่อนหน้าขณะเปิด
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`ขยายรูป: ${alt}`}
        className={`group relative cursor-zoom-in overflow-hidden rounded-xl ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1200}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/75 px-3 py-1.5 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          กดเพื่อดูรูปใหญ่
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/85 p-4"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="ปิดรูป"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25"
          >
            ×
          </button>
          <Image
            src={fullSrc}
            alt={alt}
            width={fullWidth}
            height={fullHeight}
            onClick={(e) => e.stopPropagation()}
            className="h-auto max-h-[90vh] w-auto max-w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
