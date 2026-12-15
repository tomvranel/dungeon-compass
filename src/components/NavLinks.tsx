"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "/", label: "Dungeons", short: "Dungeons" },
  { href: "/basics", label: "Dungeon basics", short: "Basics" },
  { href: "/legacy", label: "Spelunker tracker", short: "Spelunker" },
  { href: "/about", label: "About", short: "About" },
];

export function NavLinks({ className }: { className?: string }) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className={cn("items-center gap-1", className)}>
      {LINKS.map((l) => {
        const active = l.href === "/" ? path === "/" || path.startsWith("/dungeons") : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active ? "text-gold-2" : "text-parch-2 hover:text-parch",
            )}
            aria-current={active ? "page" : undefined}
          >
            <span className="xl:hidden">{l.short}</span>
            <span className="hidden xl:inline">{l.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
