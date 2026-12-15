import { wowhead } from "@/lib/wowhead";
import { cn } from "@/lib/cn";

/** Link to a Wowhead (Forever) quest/npc/spell page with hover tooltip; plain text when no id. */
export function WhLink({
  kind,
  id,
  children,
  className,
}: {
  kind: "quest" | "npc" | "spell";
  id?: number;
  children: React.ReactNode;
  className?: string;
}) {
  if (!id) return <span className={className}>{children}</span>;
  return (
    <a
      href={wowhead[kind](id)}
      target="_blank"
      rel="noreferrer"
      className={cn("decoration-dotted underline-offset-2 hover:underline", className)}
    >
      {children}
    </a>
  );
}
