import Link from "next/link";
import { Sparkles } from "lucide-react";

const footerLinks = {
  Learn: [
    { href: "/courses", label: "Courses" },
    { href: "/learn", label: "Learn" },
    { href: "/resources", label: "Resources" },
  ],
  Connect: [
    { href: "/blog", label: "Blog" },
    { href: "/community", label: "Community" },
    { href: "#about", label: "About Steven" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--muted)]/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-bold">SL AI Academy</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-[var(--muted-foreground)]">
              Empowering beginners and intermediate learners to master artificial
              intelligence—with clarity, compassion, and hands-on practice.
            </p>
            <p className="mt-2 text-xs text-[var(--muted-foreground)]">
              Founded and taught by Steven Lelham
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-[var(--border)] pt-6 text-center text-sm text-[var(--muted-foreground)]">
          © 2026 SL AI Academy by Steven Lelham. All rights reserved.
        </div>
      </div>
    </footer>
  );
}