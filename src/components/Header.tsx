import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-zinc-100 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/home" className="text-base font-semibold text-black">Home Game Finder</Link>
        <nav className="hidden items-center gap-4 sm:flex">
          <Link href="/home" className="text-sm text-black hover:underline">Browse</Link>
          <Link href="/create" className="rounded-lg bg-felt px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:opacity-95">Create game</Link>
          <Link href="/login" className="text-sm text-black hover:underline">Log in</Link>
          <Link href="/signup" className="text-sm text-felt font-medium hover:underline">Sign up</Link>
        </nav>
      </div>
    </header>
  );
}


