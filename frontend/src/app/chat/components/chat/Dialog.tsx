"use client";
import { ReactNode, useEffect, useRef } from "react";
export default function Dialog({
  title,
  subtitle,
  icon,
  tone = "default",
  children,
  onClose,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  tone?: "default" | "danger";
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    el?.showModal();
    return () => {
      el?.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`call-dialog liquid-dialog ${tone === "danger" ? "report-dialog" : ""}`}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.target === e.currentTarget &&
          (e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom)
        )
          onClose();
      }}
    >
      <div className="dialog-heading">
        <div className="dialog-title-group">
          {icon && (
            <span
              className={`dialog-icon-badge ${tone === "danger" ? "danger-badge" : ""}`}
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
          <div>
            <h2 id="dialog-title">{title}</h2>
            {subtitle && <p className="dialog-subtitle">{subtitle}</p>}
          </div>
        </div>
        <button
          className="quiet-button dialog-close-btn"
          aria-label="Close dialog"
          onClick={onClose}
        >
          ✕
        </button>
      </div>
      {children}
    </dialog>
  );
}
