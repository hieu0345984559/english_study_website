"use client";
import React from "react";
import clsx from "clsx";

/** Các khối giao diện nhỏ dùng chung cho mục Nhập vai, theo màu và bo góc của Adaptive English. */
export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={clsx("rounded-md border border-line bg-surface p-5 shadow-sm sm:p-6", className)}>{children}</section>;
}

export function PrimaryButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props}
      className={clsx("inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-bold text-white shadow-tactile transition hover:bg-[#2F6DE0] active:translate-y-[3px] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none", className)}>
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props}
      className={clsx("inline-flex items-center justify-center gap-2 rounded-sm border-2 border-line bg-white px-4 py-3 text-sm font-bold text-ink transition hover:border-primary hover:text-primary disabled:opacity-50", className)}>
      {children}
    </button>
  );
}

export function Notice({ children, tone = "error" }: { children: React.ReactNode; tone?: "error" | "success" | "info" }) {
  return (
    <div role={tone === "error" ? "alert" : "status"}
      className={clsx("rounded-sm px-4 py-3 text-sm", tone === "error" ? "bg-error-soft text-error" : tone === "success" ? "bg-success-soft text-success" : "bg-primary-light text-primary-dark")}>
      {children}
    </div>
  );
}

export const roleLetter = (r: number) => (r === 0 ? "A" : "B");

export function formatDuration(s: number | null) {
  if (!s) return "0 giây";
  return s < 60 ? `${s} giây` : `${Math.floor(s / 60)} phút ${s % 60} giây`;
}
