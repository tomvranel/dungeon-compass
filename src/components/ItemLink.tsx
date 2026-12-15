/* eslint-disable @next/next/no-img-element */
import type { ItemMeta } from "@/lib/types";
import { QUALITY_BORDER, QUALITY_TEXT } from "@/lib/items";
import { iconUrl, wowhead } from "@/lib/wowhead";
import { cn } from "@/lib/cn";

/** An item with icon, quality colour and a Wowhead tooltip on hover. Pure: safe in server and client components. */
export function ItemLink({
  id,
  name,
  meta,
  size = "md",
  className,
}: {
  id?: number;
  name: string;
  meta?: ItemMeta;
  size?: "sm" | "md";
  className?: string;
}) {
  const q = meta?.quality ?? 2;
  const icon = meta?.icon;
  const box = size === "sm" ? "h-5 w-5" : "h-8 w-8";
  const inner = (
    <>
      <span className={cn("relative shrink-0 overflow-hidden rounded border bg-night", box, QUALITY_BORDER[q] ?? "border-edge")}>
        {icon ? (
          <img src={iconUrl(icon, size === "sm" ? "small" : "medium")} alt="" loading="lazy" className="h-full w-full" />
        ) : (
          <span className="block h-full w-full bg-stone-3" />
        )}
      </span>
      <span className={cn("font-semibold leading-tight", QUALITY_TEXT[q] ?? "text-parch")}>{meta?.name ?? name}</span>
    </>
  );
  if (!id) return <span className={cn("inline-flex items-center gap-2", className)}>{inner}</span>;
  return (
    <a
      href={wowhead.item(id)}
      target="_blank"
      rel="noreferrer"
      className={cn("inline-flex items-center gap-2 hover:underline", className)}
    >
      {inner}
    </a>
  );
}
