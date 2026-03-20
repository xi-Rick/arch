# `/public` — Static Asset Hosting

This directory is served verbatim by Next.js at the site root.  
Every file placed here is publicly accessible at:

```
https://post-install-arch.vercel.app/<filename>
```

The post-install script consumes three of these files at runtime.

---

## Files

| File | URL | Consumer |
|------|-----|----------|
| `post-install.sh` | `/post-install.sh` | Entry point — piped directly into bash by the user |
| `arch-glow.zip` | `/arch-glow.zip` | Downloaded by `install_plymouth()` inside the script |
| `startrek-blue.zip` | `/startrek-blue.zip` | Downloaded by `install_grub_theme()` inside the script |
| `logo.png` | `/logo.png` | Next.js navbar (`<Image src="/logo.png" />`) |

---

## How the script fetches assets

The script sets a `BASE_URL` at the top:

```bash
BASE_URL="https://post-install-arch.vercel.app"
```

All asset downloads use that variable:

```bash
# Plymouth theme
curl -fsSL "${BASE_URL}/arch-glow.zip" -o "${temp_dir}/arch-glow.zip"

# GRUB theme
curl -fsSL "${BASE_URL}/startrek-blue.zip" -o "${temp_dir}/startrek-blue.zip"
```

This means you can point the script at a different mirror by creating
`~/.config/arch-post-install.conf` and overriding `BASE_URL`:

```bash
BASE_URL="https://mirror.example.com/arch"
```

---

## How Next.js serves this directory

Next.js copies the entire `public/` tree to the build output and serves it
as static files with no processing. Files here are **not** bundled, imported,
or transformed — they are served byte-for-byte with long-lived cache headers
by Vercel's CDN.

There is no `_next/` prefix, no content hashing, and no cache-busting.  
If you update a file (e.g. a new version of `arch-glow.zip`), redeploy the
site — Vercel will invalidate the CDN edge cache automatically on deploy.

---

## Adding new assets

1. Drop the file into this directory.
2. Reference it in the script as `"${BASE_URL}/your-file.ext"`.
3. Deploy — the file is live immediately after the Vercel build completes.

No imports, no manifest entries, no configuration required.

---

## Theme zip structure

Each zip is expected to extract with the theme files either at the root of
the archive or inside a single subdirectory of the same name:

```
arch-glow.zip
├── arch-glow/          ← subdirectory (handled automatically)
│   ├── arch-glow.plymouth
│   ├── ...
```

```
startrek-blue.zip
├── startrek-blue/      ← subdirectory (handled automatically)
│   ├── theme.txt
│   ├── ...
```

The script detects and flattens the subdirectory automatically, so either
layout works.
