import Link from "next/link";
import { SITE } from "@/lib/site";
import { CompassMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-edge/70 bg-night/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-dim sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <CompassMark className="h-6 w-6" />
            <span className="h-display font-semibold text-parch">Dungeon Compass</span>
          </div>
          <p className="mt-3 max-w-md leading-relaxed">
            A free, fan-made guide to every dungeon in World of Warcraft: Forever. Not affiliated with or endorsed by
            Blizzard Entertainment. World of Warcraft and WoW: Forever are trademarks of Blizzard Entertainment, Inc.
          </p>
        </div>
        <div>
          <p className="kicker mb-3">Guide</p>
          <ul className="space-y-2">
            <li><Link className="hover:text-parch" href="/">All dungeons</Link></li>
            <li><Link className="hover:text-parch" href="/basics">Dungeon basics for new players</Link></li>
            <li><Link className="hover:text-parch" href="/legacy">Spelunker (Legacy) tracker</Link></li>
          </ul>
        </div>
        <div>
          <p className="kicker mb-3">Project</p>
          <ul className="space-y-2">
            <li><Link className="hover:text-parch" href="/about">About &amp; sources</Link></li>
            <li><a className="hover:text-parch" href={SITE.repo} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="hover:text-parch" href={`${SITE.repo}/issues/new`} target="_blank" rel="noreferrer">Report a mistake</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
