---
title: Arkive
---

## The problem

Useful links, articles, and ideas are easy to save and difficult to return to. A bookmark manager, notes app, and feed reader can each solve part of the problem while leaving the overall workflow fragmented.

I built Arkive around a single place to collect, organize, and revisit that material.

## My role

Arkive is an independent product. I work on its product experience and implementation, using React, TypeScript, and Cloudflare. The original screenshots on this page show the home screen, note-taking experience, and feed reader.

## What I built

- A bookmark workflow for saving and organizing links.
- Notes for capturing and developing ideas.
- An RSS reader for following sources in the same space.
- Search and organization across the product’s everyday workflows.

## Walkthrough: save a link and find it again

![Arkive’s new-tab workspace with entry points for RSS, Notes, and Bookmarks](/assets/projects/arkive-workspace-walkthrough.webp)

1. Save the page you’re reading with the Arkive browser extension. You can also capture a highlight or a quick note while the context is fresh.
2. Open a new tab and go to Bookmarks, the workspace for links you’ve saved.
3. Search your bookmarks when you need the link again. If the idea has grown into a draft, pick it up in Notes from the same workspace.

## Product and engineering considerations

### One product, several ways of working

Arkive keeps capture close to the browser and gives bookmarks, notes, and feeds separate views. A single combined inbox would reduce the number of places to look, but it would also mix unread feed items with links people had deliberately saved. Separate views make those jobs clearer at the cost of choosing a destination when you return.

### Local-first ownership

A local-first product puts the user’s own data at the center of the experience. It also makes synchronization, recovery, and consistency important engineering concerns. Those are useful questions to settle early in any product with local data and multiple devices.

### Iteration around actual use

The product includes a roadmap for feature requests and a route for general feedback. That creates a way to develop the product around what people need from it.

## Delivered outcome

Arkive brings bookmarks, notes, and feeds into a working product.

[Explore Arkive](https://arkive.me)

## What this demonstrates

Taking an independent product from a recurring problem to a coherent interface, with several connected workflows. It is relevant to teams building a new product or bringing more consistency to an existing one.

## Original launch notes

The following is the original project introduction, preserved as a record of the launch. It may describe plans or product details from that point in time.

We save a lot of things online. Articles. Tweets. Ideas. Links. And then… we never come back to them. So I started building Arkive. A simple, fast, local-first way to save what actually matters — without clutter, distractions, or complexity.

Arkive offers a serene, organized space to manage your digital life. This tool is designed to help you save bookmarks, notes, and RSS feeds quickly and efficiently, ensuring that you can find anything you need with ease. Arkive serves as a comprehensive hub for all your online activities, keeping everything in one place. With its intuitive interface, you can categorize and access your saved content effortlessly. Whether you're a professional needing to organize research or a casual user wanting to keep track of interesting articles, Arkive provides the perfect solution. Key features include fast saving and powerful search. Embrace a clutter-free digital environment with Arkive, where productivity meets simplicity.

Early access is open (Chrome extension coming soon). If you like collecting ideas but hate losing them, give it a try.

If you like collecting ideas but hate losing them, give it a try. And more importantly, tell me what feels missing. Building this in the open. Your feedback will shape where this goes.

PS: You can submit feature requests directly from the roadmap page, and share any general feedback from global settings — I’m actively reviewing everything.

✨ Upcoming: Arkive Pulse — a gentle recap of what you saved, resurfacing ideas when they matter so nothing valuable gets lost.
