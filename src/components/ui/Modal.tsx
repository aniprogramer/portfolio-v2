"use client";

import { useEffect, useRef } from "react";

/** Pop-up over the current page. Native <dialog> gives focus trapping, Esc and an inert background. */
export function Modal({
  label,
  contentKey,
  onClose,
  compact = false,
  children,
}: {
  label: string;
  /** Size to the content instead of nearly filling the screen. */
  compact?: boolean;
  /** Changing this scrolls the pop-up back to the top. */
  contentKey: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      root.style.overflow = "";
      root.style.scrollbarGutter = "";
      dialog?.close();
    };
  }, []);

  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [contentKey]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`modal m-auto ${compact ? "h-fit max-h-[92dvh]" : "h-[92dvh] max-h-none"} w-[min(1120px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-[1.75rem] border border-line bg-bg p-0 text-fg shadow-[0_40px_160px_-20px_#000]`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-2.5 sm:px-8">
          <span className="eyebrow truncate">{label}</span>
          <button
            type="button"
            onClick={onClose}
            className="glass flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-[0.8rem] hover:text-gold"
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div ref={body} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          {children}
        </div>
      </div>
    </dialog>
  );
}
