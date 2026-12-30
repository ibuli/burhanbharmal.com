---
title: Introducing BetterGit, a fast Git client for macOS
date: '2026-12-30'
description: 'BetterGit is now live on the Mac App Store—a free, open-source Git client for macOS with a multi-repo sidebar, stacked diffs, inline editing, and a merge conflict resolver.'
topic: Engineering
status: published
cover: /assets/writing/bettergit-overview.webp
---

If you keep more than a handful of repositories open at once, most Git clients start to feel clunky fast. You spend half your time switching windows, clicking into one file at a time just to read a diff, or jumping back to your editor to fix a single line you noticed while reviewing changes.

**BetterGit** is a new macOS Git client built to keep that workflow fast, quiet, and keyboard-friendly—and it is now live for free on the [Mac App Store](https://apps.apple.com/us/app/bettergit-git-client/id6843621305?mt=12).

You can also explore the product page on [Oglinx](https://oglinx.com/bettergit) or browse the open-source code (Apache 2.0) on [GitHub](https://github.com/wrick17/bettergit).

## One sidebar for every repository

Instead of treating each repository as an isolated tab or window, BetterGit starts with the folders where your projects already live. Add any folder and it scans automatically, showing each repository’s current branch, uncommitted change count, and ahead/behind status in a single sidebar.

From there, you can hide repositories you don’t need, reorder the tree, clone from a URL, or run **Fetch All** and **Pull All** across folders without losing track of what’s dirty.

## Stacked diffs and inline editing

Reviewing changes shouldn’t require clicking through every file in a list. BetterGit stacks every changed file’s diff into a single scrolling pane so you can scan an entire set of edits in one pass.

- Switch between **Unified** and **Split** views, adjust context lines, toggle word wrap, and hide whitespace.
- View formatted **Markdown diffs** and side-by-side **image diffs** alongside syntax-highlighted code.
- Stage or discard individual hunks directly as you review.
- Click any unstaged text file to **edit it right inside the diff**—press `Cmd+S` to save or `Esc` to discard.

![An unstaged TypeScript file being edited directly inside BetterGit’s diff view, with inline save and revert controls in the file header.](/assets/writing/bettergit-edit-in-diff.webp)

## Inline merge conflict resolver

Merge conflicts are handled right where you’re already looking—inside the diff view. Each conflict gives you **Accept Current**, **Accept Incoming**, **Accept Both**, or a base-aware **Accept Combination** option. BetterGit writes your resolution safely without auto-staging, so you can verify the result before committing.

![BetterGit’s inline merge conflict resolver showing Accept current, Accept incoming, and Accept both buttons for each conflict hunk with a resolution counter.](/assets/writing/bettergit-conflict-resolver.webp)

## Full commit graph and safe branch workflows

Switching to the History view gives you a commit graph covering local and remote branches, stashes, and tags—with message search, author filters, and branch focus controls.

![BetterGit’s History view displaying a multi-branch commit graph alongside commit details and file diffs.](/assets/writing/bettergit-history-graph.webp)

You can switch or create branches, cherry-pick, revert, amend, tag, compare commits, and manage stashes. For destructive operations like reset, cherry-pick, and revert, BetterGit creates automatic backup refs first so you always have a way back.

## Private, sandboxed, and customizable

BetterGit uses the `git` CLI you already have configured—along with your existing SSH keys and credential helpers—and stores no tokens. On macOS, it runs inside the **App Sandbox**, accessing only the repository folders you explicitly grant via security-scoped bookmarks. There is no analytics, telemetry, or tracking.

It also fits into the rest of your setup with light and dark themes, custom fonts, and support for VS Code color and file-icon themes from Open VSX or `.vsix` files.

## Download BetterGit

BetterGit is free, open source under the Apache 2.0 license, and runs on **macOS 13.0+** (built with Electron, React, TypeScript, and Bun; Mac App Store build targets Apple Silicon).

- **Download:** [BetterGit on the Mac App Store](https://apps.apple.com/us/app/bettergit-git-client/id6843621305?mt=12)
- **Product page:** [oglinx.com/bettergit](https://oglinx.com/bettergit)
- **Source code:** [github.com/wrick17/bettergit](https://github.com/wrick17/bettergit)
- **Privacy policy:** [PRIVACY.md on GitHub](https://github.com/wrick17/bettergit/blob/master/PRIVACY.md)

If you try it out and run into anything or have ideas for improving it, feel free to open an issue or pull request on GitHub.
