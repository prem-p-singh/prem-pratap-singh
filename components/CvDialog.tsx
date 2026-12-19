"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CvDownloadForm from "@/components/CvDownloadForm";

// Opens the CV form over the current page. The links still point to /cv, so they
// keep working in a new tab or without JavaScript.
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

    // Capture, so this runs before next/link starts its own navigation.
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
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(32rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain border border-rule bg-paper-2 p-0 text-ink backdrop:bg-black/70"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="cv-dialog-title" className="text-3xl leading-tight">
            Download my CV
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="-mr-3 -mt-1 min-h-11 shrink-0 rounded-full px-3 text-sm font-medium text-ink hover:bg-paper-3"
          >
            Close
          </button>
        </div>
        <p className="mb-6 mt-3 text-base text-ink-2">
          Leave an email address or a phone number, and the PDF downloads straight away.
        </p>
        <CvDownloadForm />
      </div>
    </dialog>
  );
}
