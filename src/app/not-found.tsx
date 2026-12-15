import Link from "next/link";
import { CompassMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <CompassMark className="h-16 w-16 animate-[spin_6s_linear_infinite]" />
      <h1 className="h-display mt-6 text-3xl font-bold text-parch">You took a wrong turn</h1>
      <p className="mt-3 text-parch-2">This passage doesn’t lead anywhere. Probably a dead end behind a patrol.</p>
      <Link href="/" className="btn-primary mt-8">
        Back to the dungeon list
      </Link>
    </div>
  );
}
