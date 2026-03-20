"use client";

import Link from "next/link";
import Image from "next/image";
import useScroll from "@/lib/hooks/use-scroll";

export default function NavBar() {
  const scrolled = useScroll(50);

  return (
    <>
      <div
        className={`fixed top-0 flex w-full justify-center ${
          scrolled
            ? "border-b border-gray-200 bg-white/50 backdrop-blur-xl"
            : "bg-white/0"
        } z-30 transition-all`}
      >
        <div className="mx-5 flex h-16 w-full max-w-screen-xl items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 font-display text-2xl">
            <Image
              src="/logo.png"
              alt="Arch Linux logo"
              width={28}
              height={28}
              className="h-7 w-7"
            />
            <p>Arch</p>
          </Link>
          <a
            href="https://github.com/xi-Rick/arch"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black bg-black px-4 py-1.5 text-sm text-white transition-colors hover:bg-white hover:text-black"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </>
  );
}
