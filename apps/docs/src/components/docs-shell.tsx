"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { Badge, Button, cn } from "@risewise/pine-ui";
import { getPrevNext, NAV_GROUPS } from "../lib/nav";

export interface TocItem {
  id: string;
  label: string;
}

export interface DocsShellProps {
  children: React.ReactNode;
  toc?: TocItem[];
}

export function DocsShell({ children, toc = [] }: DocsShellProps) {
  const pathname = usePathname();
  const [isDark, setIsDark] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const { prev, next } = getPrevNext(pathname);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-14 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Toggle navigation"
              className="lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
            <Link
              href="/overview/quick-start"
              className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-5 items-center justify-center rounded-sm bg-primary font-mono text-xs font-semibold text-primary-foreground"
              >
                P
              </span>
              <span>Piné UI</span>
            </Link>
            <Badge variant="neutral">v0.1.0</Badge>
          </div>

          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/overview/quick-start"
              className={cn(
                "hidden rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors sm:inline-flex",
                pathname.startsWith("/overview")
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Overview
            </Link>
            <Link
              href="/components/button"
              className={cn(
                "hidden rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors sm:inline-flex",
                pathname.startsWith("/components")
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Components
            </Link>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setIsDark((v) => !v)}
            >
              {isDark ? <Sun /> : <Moon />}
            </Button>
          </nav>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {mobileOpen ? (
        <div className="border-b border-border bg-surface px-4 py-4 lg:hidden">
          <SidebarNav pathname={pathname} />
        </div>
      ) : null}

      {/* Main Three-Column Docs Shell */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[224px_minmax(0,1fr)] xl:grid-cols-[224px_minmax(0,1fr)_200px]">
        {/* Left Sidebar */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] overflow-y-auto border-r border-border px-4 py-8 lg:block">
          <SidebarNav pathname={pathname} />
        </aside>

        {/* Main Content */}
        <main className="min-w-0 px-6 py-10 sm:px-10 lg:px-12">
          <article className="mx-auto max-w-2xl space-y-10">
            {children}

            {/* Previous / Next Footer */}
            {prev || next ? (
              <div className="mt-12 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
                {prev ? (
                  <Link
                    href={prev.href}
                    className="group flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      <ArrowLeft className="size-3" />
                      Previous
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
                {next ? (
                  <Link
                    href={next.href}
                    className="group flex flex-col items-end gap-1 rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-border-strong"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Next
                      <ArrowRight className="size-3" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {next.title}
                    </span>
                  </Link>
                ) : null}
              </div>
            ) : null}
          </article>
        </main>

        {/* Right TOC */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] overflow-y-auto px-4 py-10 xl:block">
          {toc.length > 0 ? (
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              <ul className="space-y-2 border-l border-border pl-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function SidebarNav({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Documentation" className="space-y-6">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="space-y-2">
          <p className="px-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {group.label}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-md px-2 py-1.5 text-xs transition-colors",
                      active
                        ? "bg-secondary font-medium text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
