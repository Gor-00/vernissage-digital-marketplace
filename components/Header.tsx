import Link from "next/link";
import { useRouter } from "next/router";

const navItems = [
  { href: "/", label: "Artworks" },
  { href: "/auth/login", label: "Login" },
  { href: "/auth/register", label: "Register" },
];

export default function Header() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 md:py-4">
        <Link href="/" className="text-lg font-black tracking-tight text-zinc-900 md:text-xl">
          Vernissage Digital
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white p-1 text-sm shadow-sm">
          {navItems.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 transition ${
                  isActive ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
