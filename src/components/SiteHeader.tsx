import Link from "next/link";
import { CompassMark } from "./Logo";
import { FactionToggle } from "./FactionToggle";
import { SearchDialog } from "./SearchDialog";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge/70 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Dungeon Compass home">
          <CompassMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-45" />
          <span className="h-display hidden text-lg font-bold text-parch sm:block">
            Dungeon <span className="text-gold">Compass</span>
          </span>
        </Link>
        <NavLinks className="ml-4 hidden lg:flex" />
        <div className="ml-auto flex items-center gap-2">
          <SearchDialog />
          <FactionToggle />
        </div>
      </div>
      <NavLinks className="no-scrollbar flex overflow-x-auto border-t border-edge/50 px-3 lg:hidden" />
    </header>
  );
}
