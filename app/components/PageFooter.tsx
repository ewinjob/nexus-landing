import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Platforms", href: "#platforms" },
      { label: "Learning", href: "#route" },
      { label: "Questions", href: "#questions" },
    ],
  },
  {
    title: "ZecPath",
    links: [
      { label: "AI Hiring", href: "https://zecpath.com" },
      { label: "Startup Hub", href: "https://zec-path-ai-startup-hub-frontend.vercel.app/" },
    ],
  },
];

export default function PageFooter() {
  return (
    <footer className="w-full pt-24">
      <div className="relative w-full overflow-hidden border-t border-neutral-800 bg-neutral-900/80">
        {/* thin glowing line on the top edge */}
        <div className="absolute inset-x-16 top-0 h-px bg-linear-to-r from-transparent via-cyan-300 to-transparent" />

        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/icon.jpeg" alt="" width={44} height={44} className="rounded-full" />
              <span className="text-lg font-semibold text-neutral-50">ZecPath NEXUS</span>
            </div>
            <p className="mt-4 max-w-sm leading-7 text-neutral-400">
              One place to learn, get hired, build a startup and sell online.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-semibold text-neutral-50">{column.title}</h2>
              <ul className="mt-3 space-y-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      className="-ml-3 inline-block rounded-full px-3 py-1.5 text-neutral-400 transition hover:translate-x-1 hover:bg-neutral-800 hover:text-cyan-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* large wordmark that lights up on hover */}
        <p aria-hidden="true" className="select-none bg-linear-to-b from-white/25 to-transparent bg-clip-text text-center text-[11vw] font-black leading-none tracking-tighter text-transparent transition duration-500 hover:from-cyan-300 xl:text-9xl">
         N E X U S
        </p>

        <div className="border-t border-neutral-800 px-8 py-5 text-center text-sm text-neutral-500">
          © 2026 Zecser Business LLP
        </div>
      </div>
    </footer>
  );
}