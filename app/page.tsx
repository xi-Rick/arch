import Card from "@/components/home/card";
import Image from "next/image";
import CopyButton from "@/components/shared/copy-button";
import FadeIn from "@/components/shared/fade-in";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="z-10 w-full max-w-xl px-5 xl:px-0">
        <FadeIn className="mx-auto mb-5 flex max-w-fit items-center justify-center overflow-hidden rounded-full bg-[#1793d1]/10 px-7 py-2">
          <p className="text-sm font-semibold text-[#1793d1]">
            🐧 Arch Linux Post-Install Script
          </p>
        </FadeIn>
        <FadeIn delay={150}>
          <h1 className="bg-gradient-to-br from-black to-stone-500 bg-clip-text text-center font-display text-4xl font-bold tracking-[-0.02em] text-transparent drop-shadow-sm [text-wrap:balance] md:text-7xl md:leading-[5rem]">
            Set up Arch Linux in one command
          </h1>
        </FadeIn>
        <FadeIn delay={250}>
          <p className="mt-6 text-center text-gray-500 [text-wrap:balance] md:text-xl">
            An opinionated, interactive post-install configurator. Bootloader
            themes, display manager, and AUR packages — fully automated.
          </p>
        </FadeIn>
        <FadeIn delay={300}>
        <div
          className="mx-auto mt-6 flex items-center justify-center space-x-5"
        >
          <a
            className="group flex max-w-fit items-center justify-center space-x-2 rounded-full border border-black bg-black px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-black"
            href="https://github.com/xi-Rick/arch"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <p>View on GitHub</p>
          </a>
          <a
            className="flex max-w-fit items-center justify-center space-x-2 rounded-full border border-gray-300 bg-white px-5 py-2 text-sm text-gray-600 shadow-md transition-colors hover:border-gray-800"
            href="/docs"
          >
            <p>Read the Docs</p>
          </a>
        </div>
        </FadeIn>
      </div>

      {/* Terminal one-liner */}
      <FadeIn className="my-10 w-full max-w-screen-xl px-5 xl:px-0">
        <div className="w-full rounded-xl border border-gray-200 bg-white shadow-md">
          <div className="flex flex-col items-center justify-center gap-6 p-6 md:flex-row">
            <div className="w-full max-w-md shrink-0 rounded-xl bg-gray-900 p-5 font-mono shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex space-x-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <CopyButton text="bash <(curl -fsSL post-install-arch.vercel.app/post-install.sh)" />
              </div>
              <p className="text-xs text-gray-300">
                <span className="text-green-400">❯</span>{" "}
                <span className="text-cyan-300">bash</span>{" "}
                <span className="text-white">{"<("}</span>
                <span className="text-yellow-300">curl</span>
                <span className="text-gray-400"> -fsSL \</span>
              </p>
              <p className="mt-0.5 pl-5 text-xs text-[#1793d1]">
                post-install-arch.vercel.app/post-install.sh
              </p>
              <p className="text-xs text-white">{")"}</p>
            </div>
            <div className="text-center md:text-left">
              <h2 className="bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-2xl font-bold text-transparent">
                One-command install
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Launches an interactive{" "}
                <a
                  href="https://github.com/charmbracelet/gum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gray-800 underline"
                >
                  gum
                </a>{" "}
                TUI. Pre-flight checks verify internet, disk space, and system
                compatibility before anything is touched.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Boot Rice Stack */}
      <FadeIn className="w-full max-w-screen-xl px-5 pb-16 xl:px-0">

        {/* Section header */}
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-[#1793d1]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1793d1]">
            Full Boot Rice Stack
          </span>
          <h2 className="mt-3 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent [text-wrap:balance]">
            Every layer of the boot sequence, themed.
          </h2>
          <p className="mt-2 text-sm text-gray-500 [text-wrap:balance] md:text-base">
            From first pixel to desktop — a complete end-to-end rice of the Arch boot chain.
          </p>
        </div>

        {/* Pipeline flow visualization */}
        <div className="mb-10 flex flex-wrap items-start justify-center gap-x-1 gap-y-4">
          {pipelineStages.map((stage, i) => (
            <div key={stage.step} className="flex items-center gap-x-1">
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1.5 rounded-lg border border-[#1793d1]/30 bg-[#1793d1]/5 px-3.5 py-2 shadow-sm">
                  <span className="font-mono text-[10px] font-semibold text-[#1793d1]/50">
                    {stage.step}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#1793d1]">
                    {stage.label}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wide text-gray-400">
                  {stage.sublabel}
                </span>
              </div>
              {i < pipelineStages.length - 1 && (
                <svg
                  className="mb-4 h-4 w-4 shrink-0 text-[#1793d1]/30"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Ordered stage cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {bootStages.map(({ step, title, description, demo }) => (
            <div key={title} className="relative pt-3 h-full">
              <div className="absolute left-4 top-0 z-10 inline-flex items-center rounded-full bg-[#1793d1] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow">
                {step}
              </div>
              <Card title={title} description={description} demo={demo} />
            </div>
          ))}
        </div>

        {/* Pre-flight checks — full width */}
        <div className="mt-5">
          <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">
            <div className="flex flex-col items-center gap-6 p-6 md:flex-row">
              <div className="flex w-full max-w-xs shrink-0 flex-col items-start justify-center space-y-1.5 rounded-xl bg-gray-900 px-8 py-6 font-mono text-xs">
                {[
                  "Not running as root",
                  "Required commands present",
                  "Internet connectivity",
                  "Disk space >= 5 GB free",
                  "Arch-based system detected",
                  "Niri or Hyprland present",
                  "gum & fzf available",
                  "yay (AUR helper) ready",
                ].map((label) => (
                  <div key={label} className="flex items-center space-x-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-gray-300">{label}</span>
                  </div>
                ))}
              </div>
              <div className="text-center md:text-left">
                <span className="inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-green-600">
                  Pre-flight
                </span>
                <h3 className="mt-2 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-2xl font-bold text-transparent">
                  Safe &amp; idempotent
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Eight pre-flight checks run before a single package is touched. Every
                  step is skipped if already installed. Critical configs are backed up
                  to <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-xs text-gray-700">.bak</code> before
                  modification. The script refuses to run as root — and requires Niri or Hyprland, since DMS only supports those compositors.
                </p>
              </div>
            </div>
          </div>
        </div>

      </FadeIn>
    </>
  );
}

const pipelineStages = [
  { step: "01", label: "GRUB", sublabel: "Bootloader" },
  { step: "02", label: "Plymouth", sublabel: "Boot Splash" },
  { step: "03", label: "SDDM", sublabel: "Login Screen" },
  { step: "04", label: "Desktop", sublabel: "Shell / DE" },
];

const bootStages = [
  {
    step: "01",
    title: "GRUB Star Trek Theme",
    description:
      "Installs **startrek-blue** with a single clean boot entry. Auto-detects your root UUID, btrfs subvolume, microcode image, and installed kernel.",
    demo: (
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src="https://images.pling.com/img/00/00/83/71/16/2318849/preview.png"
          alt="Star Trek GRUB theme preview"
          fill
          unoptimized
          className="object-cover object-center"
        />
      </div>
    ),
  },
  {
    step: "02",
    title: "Plymouth Boot Splash",
    description:
      "Installs the **arch-glow** animated splash screen and automatically injects the `plymouth` hook into `mkinitcpio` in the correct position.",
    demo: (
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src="https://raw.githubusercontent.com/Skrepysh/arch-glow-plymouth/main/preview.gif"
          alt="arch-glow Plymouth boot animation"
          fill
          unoptimized
          className="object-cover object-center"
        />
      </div>
    ),
  },
  {
    step: "03",
    title: "SDDM Display Manager",
    description:
      "Installs [SDDM](https://github.com/sddm/sddm) and applies the minimal [SilentSDDM](https://github.com/uiriansan/SilentSDDM) lockscreen theme. Falls back gracefully if the theme clone fails.",
    demo: (
      <div className="relative h-52 w-full overflow-hidden">
        <video
          src="https://github.com/user-attachments/assets/3a03e859-c6b9-4c4b-bf7f-ab610b94eb28"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center"
        />
      </div>
    ),
  },
  {
    step: "04",
    title: "DMS — Dank Material Shell",
    description:
      "Installs [DMS Linux](https://danklinux.com) — a curated dotfile and configuration suite for a polished Material Shell desktop. Fetched from the official installer.",
    demo: (
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src="https://danklinux.com/img/desktop.png"
          alt="DankLinux DankMaterialShell Desktop"
          fill
          unoptimized
          className="object-cover object-center"
        />
      </div>
    ),
  },
];
