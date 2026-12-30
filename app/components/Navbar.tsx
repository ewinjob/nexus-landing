// "use client"; // needed in Next.js because this component uses state and effects

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useRef, useState, type KeyboardEvent } from "react";

// const links = [
//   { label: "Platforms", href: "#platforms" },
//   { label: "Learning", href: "#route" },
//   { label: "FAQ's", href: "#questions" },
// ];

// const linkStyle =
//   "block rounded-xl px-3 py-2.5 font-medium text-neutral-300 hover:bg-neutral-800 hover:text-cyan-300 md:rounded-full md:py-1.5 md:text-sm";
// const iconButton =
//   "size-10 cursor-pointer items-center justify-center rounded-full text-xl text-neutral-50 hover:bg-neutral-800";

// function Brand() {
//   return (
//     <Link href="/" className="flex shrink-0 items-center gap-2">
//       <Image src="/icon.jpeg" alt="" width={32} height={32} className="rounded-full" />
//       <span className="text-[15px] font-semibold text-neutral-50">ZecPath NEXUS</span>
//     </Link>
//   );
// }

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const menuRef = useRef<HTMLDivElement>(null);
//   const toggleRef = useRef<HTMLButtonElement>(null);
//   const closeRef = useRef<HTMLButtonElement>(null);
//   const wasOpened = useRef(false);


//   useEffect(() => {
//     if (!open) {
//       if (wasOpened.current) toggleRef.current?.focus();
//       return;
//     }
//     wasOpened.current = true;
//     closeRef.current?.focus();
//     document.documentElement.classList.add("overflow-hidden");

   
//     const wide = window.matchMedia("(min-width: 48rem)");
//     const onWide = () => wide.matches && setOpen(false);
//     wide.addEventListener("change", onWide);

//     return () => {
//       wide.removeEventListener("change", onWide);
//       document.documentElement.classList.remove("overflow-hidden");
//     };
//   }, [open]);

  
//   const onKeyDown = (event: KeyboardEvent) => {
//     if (!open || !menuRef.current) return;
//     if (event.key === "Escape") setOpen(false);
//     if (event.key !== "Tab") return;

//     const items = menuRef.current.querySelectorAll<HTMLElement>("a[href], button");
//     const first = items[0];
//     const last = items[items.length - 1];
//     if (event.shiftKey && document.activeElement === first) {
//       event.preventDefault();
//       last.focus();
//     } else if (!event.shiftKey && document.activeElement === last) {
//       event.preventDefault();
//       first.focus();
//     }
//   };

//   return (
//     <header className="sticky top-0 z-30 px-4 pt-4 md:px-8">
//       <nav aria-label="Main" onKeyDown={onKeyDown} className="mx-auto max-w-4xl">
//         <div className="relative flex h-14 items-center gap-2 pl-4 pr-2">
//           <span className="absolute inset-0 -z-10 rounded-full bg-neutral-900/80 ring-1 ring-neutral-800 backdrop-blur-md" />
//           <Brand />

          
//           <div
//             ref={menuRef}
//             id="nav-menu"
//             role={open ? "dialog" : undefined}
//             aria-modal={open || undefined}
//             aria-label={open ? "Menu" : undefined}
//             className={`${open ? "max-md:flex" : "max-md:hidden"} max-md:fixed max-md:inset-y-2 max-md:right-2 max-md:z-50 max-md:w-[calc(100vw-1rem)] max-md:max-w-sm max-md:flex-col max-md:overflow-y-auto max-md:rounded-3xl max-md:bg-neutral-900 max-md:ring-1 max-md:ring-neutral-800 md:mx-auto`}
//           >
//             <div className="flex h-16 shrink-0 items-center justify-between px-5 md:hidden">
//               <Brand />
//               <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className={`${iconButton} inline-flex`}>
//                 ✕
//               </button>
//             </div>
//             <ul className="flex flex-col gap-1 px-3 pb-3 md:flex-row md:p-0">
//               {links.map((link) => (
//                 <li key={link.href}>
//                   <Link href={link.href} onClick={() => setOpen(false)} className={linkStyle}>
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <Link href="#platforms" className="whitespace-nowrap rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:scale-105 hover:bg-white max-md:ml-auto">
//             Get started
//           </Link>
//           <button ref={toggleRef} type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="nav-menu" className={`${iconButton} inline-flex md:hidden`}>
//             ☰
//           </button>
//         </div>
//         <div hidden={!open} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-neutral-950/60 md:hidden" />
//       </nav>
//     </header>
//   );
// }




"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Platforms", href: "#platforms" },
  { label: "Learning", href: "#route" },
  { label: "FAQs", href: "#questions" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-30 px-4 pt-4 md:px-8"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <nav aria-label="Main" className="relative mx-auto max-w-4xl">
        <div className="flex h-14 items-center justify-between gap-2 rounded-full bg-neutral-900/80 pl-4 pr-2 ring-1 ring-neutral-800 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/icon.jpeg" alt="" width={32} height={32} className="rounded-full" />
            <span className="text-[15px] font-semibold text-neutral-50">ZecPath NEXUS</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-menu"
            className="order-last size-10 cursor-pointer rounded-full text-xl text-neutral-50 hover:bg-neutral-800 md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>

          {/* Mobile: drops down below the navbar. Desktop: a normal row */}
          <ul
            id="nav-menu"
            className={`flex gap-1 transition-all duration-300 max-md:absolute max-md:inset-x-0 max-md:top-16 max-md:flex-col max-md:rounded-3xl max-md:bg-neutral-900 max-md:p-3 max-md:ring-1 max-md:ring-neutral-800 ${
              open ? "" : "max-md:invisible max-md:-translate-y-4 max-md:opacity-0"
            }`}
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-3 py-2 font-medium text-neutral-300 hover:bg-neutral-800 hover:text-cyan-300 md:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="#platforms"
            className="whitespace-nowrap rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:scale-105 hover:bg-white max-md:ml-auto"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}