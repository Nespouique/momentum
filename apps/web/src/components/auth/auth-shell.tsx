"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  title: string;
  description?: string;
  activeTab?: "login" | "register";
  children: React.ReactNode;
}

export function AuthShell({ title, description, activeTab, children }: AuthShellProps) {
  return (
    <div className="w-full max-w-md">
      {/* Brand header */}
      <div className="flex flex-col items-center mb-8 sm:mb-7">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-zinc-100 to-zinc-400 shadow-lg shadow-black/40 ring-1 ring-white/15">
          <svg viewBox="0 0 512 512" className="h-12 w-12" aria-hidden="true">
            <path
              d="M170 336V176H211L256 287L301 176H342V336H310V231L268 336H244L202 231V336Z"
              fill="#0a0a0a"
            />
          </svg>
        </div>
        <span className="text-xs font-semibold tracking-[0.26em] text-zinc-400 uppercase">
          MOMENTUM
        </span>
      </div>

      {/* Surface container (borderless on mobile, elevated card on desktop) */}
      <div className="w-full sm:rounded-2xl sm:border sm:border-zinc-800/80 sm:bg-zinc-900/50 sm:p-8 sm:backdrop-blur-md sm:shadow-2xl sm:shadow-black/40">
        {activeTab && (
          <div className="grid grid-cols-2 rounded-xl border border-zinc-800/80 bg-zinc-900/80 p-1 mb-6">
            <Link
              href="/login"
              className={cn(
                "flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                activeTab === "login"
                  ? "bg-zinc-800 text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Connexion
            </Link>
            <Link
              href="/register"
              className={cn(
                "flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                activeTab === "register"
                  ? "bg-zinc-800 text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Inscription
            </Link>
          </div>
        )}

        <div className="mb-6 text-center sm:text-left">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
          {description && (
            <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}
