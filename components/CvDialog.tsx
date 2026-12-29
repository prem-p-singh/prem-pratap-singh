"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CvDownloadForm from "@/components/CvDownloadForm";

export default function CvDialog() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onFormPage = pathname.startsWith("/cv");

  useEffect(() => {
    if (onFormPage) return;

    const openInstead = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href="/cv"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setOpen(true);
    };

    document.addEventListener("click", openInstead, true);
    return () => document.removeEventListener("click", openInstead, true);
  }, [onFormPage]);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cv-dialog-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(34rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain border border-[var(--color-rule-strong)] bg-paper-2 p-0 text-ink backdrop:bg-black/80"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
              Curriculum Vitae · PDF
            </p>
            <h2 id="cv-dialog-title" className="mt-1.5 text-2xl font-bold leading-tight">
              Download my CV
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="flex size-9 shrink-0 items-center justify-center border border-[var(--color-rule-strong)] bg-transparent text-sm text-ink hover:bg-ink hover:text-paper"
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>
        <p className="mb-6 mt-4 text-sm text-ink-2">
          Leave an email address or a phone number, and the PDF downloads straight away.
        </p>
        <CvDownloadForm />
      </div>
    </dialog>
  );
}
