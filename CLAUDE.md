# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A single-page static link-in-bio site written in plain HTML, CSS, and JavaScript. It has no framework, no build step, no dependencies, no linter, and no tests. The page content, the code comments, and the commit messages are all in Indonesian (`lang="id"`).

## Commands

- **Local preview:** run `python -m http.server 8000` from the repo root, then open http://localhost:8000. Opening `index.html` directly from disk also works.
- **Deploy:** run `git push` to `main`. GitHub Pages serves the repo root of `main` at https://restuanuggerah.github.io/link-in-bio/ and rebuilds automatically after a push (about 1–2 min). Build status: `gh api repos/restuanuggerah/link-in-bio/pages --jq .status`.

## Things that aren't obvious from a single file

- **Use relative asset paths only.** Pages serves the site under the `/link-in-bio/` subpath, so a root-absolute path such as `/style.css` works locally but breaks in production.
- **The repo is public.** Every committed file is visible to anyone, and `.claude/` is gitignored for that reason.
- **The theme system is split across three places:**
  - An inline script in the `<head>` of `index.html` sets `data-theme` on `<html>` before the first paint, using `localStorage.theme` or, if that is empty, `prefers-color-scheme`. This prevents a flash of the wrong theme, so keep it inline and don't move it into `script.js`.
  - `script.js` handles the toggle button: it saves the user's choice to `localStorage`, keeps the button's `aria-label` in sync, and follows changes to the OS theme only while the user hasn't chosen one.
  - `style.css` defines all colors as custom properties on `:root` (light) and `[data-theme="dark"]`. Change colors there rather than in individual rules. The palette is dark green: `--accent` is `#166534` in light mode and the brighter `#4ade80` in dark mode, for contrast. CSS alone decides whether the sun or the moon icon is shown, based on `data-theme`.
- **Link buttons** each contain an inline SVG icon that is stroked with `currentColor`, positioned absolutely on the left. Parts of an icon that must be filled use the `.fill` class. The buttons appear one after another through per-button `animation-delay` rules (`.link:nth-child(n)`), and because they start at `opacity: 0`, any new link needs its own delay rule.
- **The avatar** is `images/profile.jpg`, a 150×150 copy of the Instagram profile photo stored in the repo because Instagram CDN URLs expire. Don't hotlink it.
- **The Email button** still points to the placeholder address `mailto:email@example.com`.
