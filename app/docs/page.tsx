import Link from "next/link";
import FadeIn from "@/components/shared/fade-in";

export const metadata = {
  title: "About | Arch Post-Install",
  description:
    "Why a one-command Arch ricing tool exists — covering the Linux migration wave, CachyOS, openSUSE, Hyprland, Niri, and the modular boot rice philosophy.",
};

/* ─────────────────────────────────────────────
   Data / copy
─────────────────────────────────────────────── */

const migrationStats = [
  {
    value: "~240 M",
    label: "Windows 10 PCs reaching end-of-life in 2025",
    cite: "https://endof10.org",
    citeLabel: "endof10.org",
  },
  {
    value: "4.5%",
    label: "Steam survey Linux share (up from ~1% in 2020)",
    cite: "https://store.steampowered.com/hwsurvey",
    citeLabel: "Steam Hardware Survey",
  },
  {
    value: "34.6 k",
    label: "GitHub stars for Hyprland — a single Wayland compositor",
    cite: "https://github.com/hyprwm/Hyprland",
    citeLabel: "github.com/hyprwm/Hyprland",
  },
  {
    value: "21.5 k",
    label: "GitHub stars for niri, a scrollable-tiling compositor in Rust",
    cite: "https://github.com/niri-wm/niri",
    citeLabel: "github.com/niri-wm/niri",
  },
];

const distros = [
  {
    name: "CachyOS",
    badge: "Performance-First",
    badgeColor: "bg-blue-50 text-[#1793d1]",
    href: "https://cachyos.org",
    summary:
      "Arch-based, rolling-release distro that rebuilds the entire package stack with x86-64-v3/v4, Zen4 instruction sets, LTO, and PGO optimisations. Ships a custom kernel with scheduler options — BORE, sched-ext, BMQ, and RT — for maximum interactivity. Offers 17+ desktop environments including Hyprland, Niri, COSMIC, Sway, and i3 out of the box.",
    highlights: [
      "CPU-optimised packages: x86-64-v3/v4 + Zen4 + LTO + PGO",
      "Custom linux-cachyos kernel with tuned EEVDF scheduler",
      "17+ DE/WM options including Hyprland and Niri",
      "Graphical Calamares installer or full CLI installer",
      "Sponsored by Framework, CDN77, and Cloudflare",
    ],
    source: "cachyos.org",
  },
  {
    name: "openSUSE",
    badge: "Industry-Backed",
    badgeColor: "bg-green-50 text-green-700",
    href: "https://opensuse.org",
    summary:
      "One of the oldest and most professionally supported Linux distributions, openSUSE serves new users and enterprise administrators alike. It offers Leap (stable) and Tumbleweed (rolling) releases, Btrfs snapshots via Snapper for safe system rollbacks, and an opt-in proprietary driver/codec repo. The openSUSE team even launched endof10.org to help Windows 10 refugees find a new home.",
    highlights: [
      "Leap: stable release, enterprise-grade reliability",
      "Tumbleweed: continuously updated rolling release",
      "Btrfs + Snapper for atomic system snapshots",
      "YaST: one of Linux's most polished graphical configurators",
      "Community-run endof10.org for Windows migrants",
    ],
    source: "opensuse.org",
  },
];

const compositors = [
  {
    name: "Hyprland",
    stars: "34.6 k",
    lang: "C++",
    href: "https://github.com/hyprwm/Hyprland",
    tagline: "Dynamic tiling, every eyecandy feature imaginable.",
    body: "A 100% independent Wayland compositor that never sacrifices looks for performance. Gradient borders, blur, custom Bézier animations, powerful plugin support, a built-in plugin manager, tearing support for gaming, and fully dynamic workspaces. Config reloads instantly. Over 608 contributors and 108 releases as of 2026.",
    features: [
      "Gradient borders with custom shaders",
      "Blur, shadows, fully animated transitions",
      "Built-in plugin manager (hyprpm)",
      "Tearing support for gaming",
      "Socket-based IPC for scripting",
    ],
  },
  {
    name: "Niri",
    stars: "21.5 k",
    lang: "Rust",
    href: "https://github.com/niri-wm/niri",
    tagline: "Scrollable-tiling compositor built in Rust.",
    body: "Windows sit in columns on an infinite horizontal strip — opening a new window never forces existing windows to resize. Every monitor gets its own independent workspace strip. Gradient borders using Oklab/Oklch, touchpad and mouse gestures, tabs, a built-in screenshot UI, and live-reloading config. Daily-driven by many users and works fine on NVIDIA and mixed-DPI setups.",
    features: [
      "Infinite scrollable strip — no resize surprises",
      "Per-monitor independent workspaces",
      "Gradient borders (Oklab/Oklch colour spaces)",
      "Native Xwayland via xwayland-satellite (niri 25.08+)",
      "Works on NVIDIA and mixed-DPI monitors",
    ],
  },
];

const riceStack = [
  {
    layer: "01",
    name: "GRUB",
    role: "Bootloader",
    blurb:
      "The very first pixel the user sees. A themed GRUB transforms a plain black text prompt into a styled splash with a background, custom font, and a single clean boot entry.",
  },
  {
    layer: "02",
    name: "Plymouth",
    role: "Boot Splash",
    blurb:
      "Bridges the gap between GRUB handing off to the kernel and the login screen appearing. An animated Plymouth theme hides the kernel log and provides a polished loading animation.",
  },
  {
    layer: "03",
    name: "SDDM",
    role: "Login Screen",
    blurb:
      "The first interactive element of the desktop session. A minimal SDDM theme removes visual clutter and establishes the colour palette and typographic identity of the whole system.",
  },
  {
    layer: "04",
    name: "Desktop",
    role: "Shell / DE",
    blurb:
      "The daily-use environment — wallpaper, bar, application launcher, window compositor. Whether you run Hyprland, Niri, or a full DE, the desktop layer ties every other layer together.",
  },
];

/* ─────────────────────────────────────────────
   Page
─────────────────────────────────────────────── */

export default function DocsPage() {
  return (
    <div className="mx-auto w-full max-w-screen-xl px-5 sm:px-8 lg:px-12 xl:px-16">
      {/* Back link */}
      <FadeIn className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-gray-700"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to home
        </Link>
      </FadeIn>

      {/* Hero ──────────────────────────────────────────── */}
      <FadeIn className="mb-20 text-center">
        <div className="mx-auto mb-5 flex max-w-fit items-center justify-center overflow-hidden rounded-full bg-[#1793d1]/10 px-7 py-2">
          <p className="text-sm font-semibold text-[#1793d1]">Why this tool exists</p>
        </div>
        <h1 className="bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-4xl font-bold tracking-[-0.02em] text-transparent [text-wrap:balance] md:text-6xl md:leading-[4.5rem]">
          The case for a one-command Arch rice
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center text-gray-500 [text-wrap:balance] md:text-xl">
          Millions of people are switching to Linux. The tools for making it beautiful
          have never been better — yet setting them up still requires hours of wiki-reading
          and copy-pasting. This script changes that.
        </p>
      </FadeIn>

      {/* Stats row ─────────────────────────────────────── */}
      <div className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4">
        {migrationStats.map((s, i) => (
          <FadeIn
            key={s.value}
            delay={i * 75}
            className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm text-center"
          >
            <span className="font-mono text-3xl font-black text-[#1793d1]">{s.value}</span>
            <p className="mt-2 text-xs leading-snug text-gray-500">{s.label}</p>
            <a
              href={s.cite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-[10px] text-gray-400 underline-offset-2 hover:underline"
            >
              {s.citeLabel}
            </a>
          </FadeIn>
        ))}
      </div>

      {/* Why ricing matters ─────────────────────────── */}
      <FadeIn as="section" className="mb-20">
        <SectionLabel>The ricing argument</SectionLabel>
        <h2 className="mt-3 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent [text-wrap:balance]">
          First impressions matter — even on an OS
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ProseCard>
            <CardHeading>Windows refugees need a warm welcome</CardHeading>
            <p>
              Windows 10 reached end-of-life in October 2025, pushing an estimated{" "}
              <Cite href="https://endof10.org">~240 million machines</Cite> toward
              either a forced hardware upgrade or a new operating system. Linux
              communities saw record registration numbers on Reddit, Discord, and
              Matrix throughout 2025.
            </p>
            <p className="mt-3">
              A new Linux user's first impression is almost always disappointing compared
              to what they left behind: a plain TTY login, a generic GRUB menu, and a
              desktop that looks indistinguishable from 2005. Ricing fixes this — and
              this script automates it end-to-end, from first boot pixel to polished
              desktop.
            </p>
          </ProseCard>
          <ProseCard>
            <CardHeading>The knowledge gap is the real blocker</CardHeading>
            <p>
              Installing a GRUB theme involves editing{" "}
              <code className="rounded bg-gray-100 px-1 font-mono text-xs">/etc/default/grub</code>,
              running <code className="rounded bg-gray-100 px-1 font-mono text-xs">grub-mkconfig</code>,
              understanding UUID detection, handling btrfs subvolumes, and knowing which
              microcode package is correct for your CPU — before you've touched Plymouth
              or SDDM.
            </p>
            <p className="mt-3">
              Automation condenses this into a single, idempotent, interactive command.
              Experienced users get reproducibility across machines. New users get a
              beautiful desktop without needing to be experts first.
            </p>
          </ProseCard>
          <ProseCard>
            <CardHeading>Reproducibility is underrated</CardHeading>
            <p>
              The Arch philosophy prizes understanding your system — but it doesn't
              require manual reinstallation every time. A script that encodes your
              preferred rice means you can restore a fresh machine to your exact
              aesthetic in minutes after a reinstall, hardware failure, or migration to
              new hardware.
            </p>
          </ProseCard>
          <ProseCard>
            <CardHeading>Community-driven defaults lower the floor</CardHeading>
            <p>
              Projects like{" "}
              <Cite href="https://github.com/hyprwm/Hyprland">Hyprland</Cite>,{" "}
              <Cite href="https://github.com/niri-wm/niri">Niri</Cite>, and curated
              dotfile suites have made opinionated defaults socially acceptable in the
              Linux world. This script stands on that precedent — offering curated,
              well-tested defaults while remaining a script you can read, fork, and
              extend.
            </p>
          </ProseCard>
        </div>
      </FadeIn>

      {/* The Linux migration wave ────────────────── */}
      <FadeIn as="section" className="mb-20">
        <SectionLabel>The migration wave</SectionLabel>
        <h2 className="mt-3 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent [text-wrap:balance]">From Windows to Linux — at scale</h2>
        <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">
          <div className="flex flex-col gap-6 p-8 md:flex-row md:items-start">
            <div className="flex-1 max-w-prose space-y-4">
              <p className="text-gray-600 leading-relaxed">
                The Linux gaming and desktop-use landscape changed dramatically between
                2020 and 2026. Valve shipped the{" "}
                <strong className="text-gray-800">Steam Deck</strong> running SteamOS
                (Arch-based), normalising Linux gaming for millions of people who had
                never considered the platform. The Steam Hardware Survey registered a
                Linux share that climbed from roughly 1% to over 4.5% across that
                period.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The <strong className="text-gray-800">end of Windows 10 support</strong>{" "}
                in October 2025 — coinciding with Microsoft's hardware requirements
                for Windows 11 — created the largest single cohort of potential Linux
                adopters since the Vista backlash. Industry observers, including the
                openSUSE project (which launched{" "}
                <Cite href="https://endof10.org">endof10.org</Cite> specifically for
                this audience), described it as a generational opportunity.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The r/linux, r/archlinux, and r/unixporn communities all reported
                significant growth in 2025, with newcomer posts frequently citing
                Windows 11 hardware requirements as the deciding factor. Arch Linux
                and Arch-based distributions — particularly those with a lower
                installation barrier — benefited disproportionately, driven by their
                reputation for cutting-edge packages and the richness of their desktop
                customisation ecosystem.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 md:w-72">
              <div className="rounded-xl bg-gray-900 px-6 py-5 font-mono text-xs">
                <div className="mb-3 text-gray-400 uppercase tracking-widest text-[10px]">
                  Steam OS / Linux survey share
                </div>
                {[
                  { year: "2020", pct: 1.0 },
                  { year: "2021", pct: 1.4 },
                  { year: "2022", pct: 1.8 },
                  { year: "2023", pct: 2.4 },
                  { year: "2024", pct: 3.6 },
                  { year: "2025", pct: 4.5 },
                ].map((row) => (
                  <div key={row.year} className="flex items-center gap-2 py-0.5">
                    <span className="w-8 text-gray-500">{row.year}</span>
                    <div className="flex-1 rounded-sm bg-gray-800 overflow-hidden">
                      <div
                        className="h-2 rounded-sm bg-[#1793d1]"
                        style={{ width: `${(row.pct / 5) * 100}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-[#1793d1]">{row.pct}%</span>
                  </div>
                ))}
                <p className="mt-3 text-gray-500 text-[9px]">
                  Source: Steam Hardware &amp; Software Survey
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Distros ──────────────────────────────────── */}
      <FadeIn as="section" className="mb-20">
        <SectionLabel>Notable distributions</SectionLabel>
        <h2 className="mt-3 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent [text-wrap:balance]">The distros leading the charge</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {distros.map((d, i) => (
            <FadeIn
              key={d.name}
              delay={i * 100}
              className="rounded-xl border border-gray-200 bg-white p-7 shadow-md"
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${d.badgeColor}`}
                >
                  {d.badge}
                </span>
              </div>
              <h3 className="mb-3 font-display text-2xl font-bold text-gray-900">
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1793d1] transition-colors"
                >
                  {d.name}
                </a>
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-gray-600">{d.summary}</p>
              <ul className="space-y-1.5">
                {d.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="mt-0.5 text-[#1793d1]">▸</span>
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[10px] text-gray-400">
                Source:{" "}
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  {d.source}
                </a>
              </p>
            </FadeIn>
          ))}
        </div>
      </FadeIn>

      {/* Compositors ────────────────────────────────── */}
      <FadeIn as="section" className="mb-20">
        <SectionLabel>The compositor renaissance</SectionLabel>
        <h2 className="mt-3 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent [text-wrap:balance]">Hyprland &amp; Niri — beauty as a feature</h2>
        <p className="mt-3 mb-8 text-gray-500 md:text-base [text-wrap:balance]">
          Modern Wayland compositors have proven that Linux desktops can be the most
          visually impressive computing environments on any platform. These two projects
          alone account for over 56,000 GitHub stars.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {compositors.map((c, i) => (
            <FadeIn
              key={c.name}
              delay={i * 100}
              className="rounded-xl border border-gray-200 bg-white p-7 shadow-md"
            >
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-gray-900">
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1793d1] transition-colors"
                  >
                    {c.name}
                  </a>
                </h3>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-mono text-xs text-gray-600">
                    {c.lang}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-yellow-50 px-2.5 py-0.5 text-xs font-semibold text-yellow-700">
                    ★ {c.stars}
                  </span>
                </div>
              </div>
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-[#1793d1]">
                {c.tagline}
              </p>
              <p className="mb-5 text-sm leading-relaxed text-gray-600">{c.body}</p>
              <ul className="space-y-1.5">
                {c.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="mt-0.5 text-[#1793d1]">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[10px] text-gray-400">
                Source:{" "}
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  {c.href.replace("https://", "")}
                </a>
              </p>
            </FadeIn>
          ))}
        </div>
      </FadeIn>

      {/* Boot rice philosophy ───────────────── */}
      <FadeIn as="section" className="mb-20">
        <SectionLabel>The full boot rice</SectionLabel>
        <h2 className="mt-3 bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent [text-wrap:balance]">Every layer, themed — modularly</h2>
        <p className="mt-3 mb-8 text-gray-500 [text-wrap:balance] md:text-base">
          Most ricing guides treat each layer as a separate weekend project.
          This script chains them all together into a single, guided run — so you
          get a themed bootloader, boot splash, login screen, and desktop in one
          command instead of four separate wiki detours.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {riceStack.map((r, i) => (
            <FadeIn
              key={r.layer}
              delay={i * 75}
              className="relative pt-3"
            >
              <div className="absolute left-4 top-0 z-10 inline-flex items-center rounded-full bg-[#1793d1] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow">
                {r.layer}
              </div>
              <div className="h-full rounded-xl border border-gray-200 bg-white p-5 pt-6 shadow-sm">
                <div className="mb-1 font-display text-lg font-bold text-gray-900">{r.name}</div>
                <div className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-[#1793d1]">
                  {r.role}
                </div>
                <p className="text-sm leading-relaxed text-gray-500">{r.blurb}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Current script approach */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#1793d1]/20 bg-[#1793d1]/5 p-7">
          <h3 className="mb-3 font-display text-xl font-bold text-gray-900">
            How the script works today
          </h3>
          <div className="grid gap-5 text-sm leading-relaxed text-gray-600 md:grid-cols-2">
            <div>
              <p>
                The script currently installs all four layers in sequence — GRUB,
                Plymouth, SDDM, and the DMS desktop — in a single run. Before
                anything is touched, eight pre-flight checks verify internet
                connectivity, disk space, system compatibility, that either Niri
                or Hyprland is installed (required by DMS Linux), and that required
                tools are present.
              </p>
            </div>
            <div>
              <p>
                It uses a{" "}
                <a
                  href="https://github.com/charmbracelet/gum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gray-800 underline underline-offset-2"
                >
                  gum
                </a>
                -powered interactive TUI for prompts, installs{" "}
                <code className="rounded bg-white/60 px-1 font-mono text-xs">yay</code>{" "}
                automatically if missing, backs up critical configs to{" "}
                <code className="rounded bg-white/60 px-1 font-mono text-xs">.bak</code>{" "}
                files before modifying them, and skips any component that is already
                installed. Per-layer selection is a planned future improvement.
              </p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-xs">
            {[
              { step: "01", desc: "Pre-flight checks" },
              { step: "02", desc: "GRUB + Plymouth" },
              { step: "03", desc: "SDDM + theme" },
              { step: "04", desc: "DMS desktop" },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-lg bg-white border border-[#1793d1]/20 px-3 py-2 text-center shadow-sm"
              >
                <div className="text-[#1793d1] font-bold">{item.step}</div>
                <div className="mt-0.5 text-[10px] text-gray-500">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* CTA ─────────────────────────────────────────── */}
      <FadeIn as="section" className="mb-20 rounded-xl border border-gray-200 bg-white p-8 shadow-md text-center">
        <h2 className="bg-gradient-to-br from-black to-stone-500 bg-clip-text font-display text-3xl font-bold text-transparent">
          Ready to rice?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-gray-500">
          Run one command, answer a few prompts, and boot into a fully themed Arch
          Linux system — GRUB, Plymouth, SDDM, and desktop included.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="group flex items-center justify-center gap-2 rounded-full border border-black bg-black px-6 py-2 text-sm text-white transition-colors hover:bg-white hover:text-black"
          >
            View the install command
          </Link>
          <a
            href="https://github.com/xi-Rick/arch"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-2 text-sm text-gray-600 shadow-md transition-colors hover:border-gray-800"
          >
            Browse the source
          </a>
        </div>
      </FadeIn>

      {/* References ────────────────────────────────── */}
      <FadeIn as="section" className="mb-16">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
          References
        </h3>
        <ul className="space-y-1 text-xs text-gray-400">
          {[
            { label: "CachyOS — cachyos.org", href: "https://cachyos.org" },
            { label: "openSUSE — opensuse.org", href: "https://opensuse.org" },
            { label: "End of Windows 10 — endof10.org", href: "https://endof10.org" },
            { label: "Hyprland — github.com/hyprwm/Hyprland", href: "https://github.com/hyprwm/Hyprland" },
            { label: "Niri — github.com/niri-wm/niri", href: "https://github.com/niri-wm/niri" },
            { label: "Steam Hardware Survey — store.steampowered.com/hwsurvey", href: "https://store.steampowered.com/hwsurvey" },
            { label: "DistroWatch — CachyOS page", href: "https://distrowatch.com/table.php?distribution=cachyos" },
            { label: "Charmbracelet gum — github.com/charmbracelet/gum", href: "https://github.com/charmbracelet/gum" },
          ].map((ref) => (
            <li key={ref.href}>
              <a
                href={ref.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:underline hover:text-gray-600 transition-colors"
              >
                {ref.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Small layout helpers
─────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-[#1793d1]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1793d1]">
      {children}
    </span>
  );
}

function ProseCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm text-sm leading-relaxed text-gray-600">
      {children}
    </div>
  );
}

function CardHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 font-display text-lg font-bold text-gray-900">{children}</h3>
  );
}

function Cite({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-gray-800 underline underline-offset-2 decoration-gray-400 hover:decoration-gray-800 transition-colors"
    >
      {children}
    </a>
  );
}


